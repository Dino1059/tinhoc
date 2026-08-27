import os
import io
import re
import json
import uuid
import datetime
import socket
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Tin Học Đầu Ra Backend & Web App",
    description="Hệ thống Rèn luyện Kiến thức Tin học Đầu ra & Trợ lý OpenAI LLM",
    version="1.3.0"
)

# Enable CORS for Frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# File paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data.json")
CHAT_FILE = os.path.join(BASE_DIR, "chat_history.json")
MD_SUMMARY_FILE = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md")
TXT_SUMMARY_FILE = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.txt")

# Load questions dataset
def load_questions_data() -> List[Dict]:
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []

# Save questions dataset & auto-regenerate summary files
def save_questions_data(data: List[Dict]):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    # Auto regenerate summary files for NotebookLM
    regenerate_summary_files(data)

def regenerate_summary_files(data: List[Dict]):
    try:
        categories = {
            "web": "🌐 THIẾT KẾ WEB VÀ HTML/CSS/WORDPRESS",
            "photoshop": "🎨 THIẾT KẾ ĐỒ HỌA VÀ PHOTOSHOP CS6",
            "gis": "🗺️ HỆ THỐNG THÔNG TIN ĐỊA LÝ (GIS) VÀ DỮ LIỆU KHÔNG GIAN",
            "ict_agri": "🌾 CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG (ICT) TRONG NÔNG NGHIỆP"
        }
        
        md_text = "# TÀI LIỆU LÝ THUYẾT TỔNG HỢP ÔN THI TIN HỌC ĐẦU RA\n"
        md_text += f"*Ngày cập nhật: {datetime.datetime.now().strftime('%d/%m/%Y')} | Tổng số câu: {len(data)}*\n\n---\n\n"
        
        for cat_key, cat_title in categories.items():
            cat_qs = [q for q in data if q.get("category") == cat_key]
            if not cat_qs:
                continue
            md_text += f"## CHỦ ĐỀ: {cat_title}\n\n"
            for q in cat_qs:
                md_text += f"### Câu {q['id']}: {q['question']}\n"
                md_text += f"- **Đáp án chuẩn**: `{q['answer']}`\n"
                md_text += f"- **Giải thích bản chất**: {q.get('explanation', '')}\n"
                md_text += f"- **Mẹo nhớ**: {q.get('memory_hook', '')}\n\n"
            md_text += "---\n\n"
            
        with open(MD_SUMMARY_FILE, "w", encoding="utf-8") as f:
            f.write(md_text)
            
        with open(TXT_SUMMARY_FILE, "w", encoding="utf-8") as f:
            f.write(md_text)
    except Exception as e:
        print(f"Summary Gen Warning: {e}")

# Load/Save Chat Sessions
def load_chat_sessions() -> List[Dict]:
    if os.path.exists(CHAT_FILE):
        try:
            with open(CHAT_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []

def save_chat_sessions(sessions: List[Dict]):
    with open(CHAT_FILE, "w", encoding="utf-8") as f:
        json.dump(sessions, f, ensure_ascii=False, indent=2)

QUESTIONS_DB = load_questions_data()
CHAT_SESSIONS_DB = load_chat_sessions()

# OpenAI Client Setup
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
def is_valid_key(key: str) -> bool:
    return bool(key and key.startswith("sk-") and len(key) > 20)

client = None
if is_valid_key(OPENAI_API_KEY):
    try:
        from openai import OpenAI
        client = OpenAI(api_key=OPENAI_API_KEY)
    except Exception as e:
        print(f"OpenAI Init Warning: {e}")

# Pydantic Schemas
class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    message: str
    history: Optional[List[ChatMessage]] = []

class QuestionGenRequest(BaseModel):
    topic: str
    category: Optional[str] = "web"
    count: Optional[int] = 3

class FlashcardRateRequest(BaseModel):
    question_id: int
    rating: str

class QuizStartRequest(BaseModel):
    mode: str
    category: Optional[str] = "web"

class QuizSubmitRequest(BaseModel):
    session_id: str
    answers: Dict[int, str]

class EvalQuestionRequest(BaseModel):
    questions: List[Dict]              # list of generated question dicts to evaluate
    auto_fix: Optional[bool] = True   # auto-fix answer length imbalance

class EvalChatRequest(BaseModel):
    user_message: str
    ai_reply: str
    expected_keywords: Optional[List[str]] = []

# In-memory Quiz & User Storage
QUIZ_SESSIONS: Dict[str, Dict] = {}
WRONG_BANK: List[int] = []
EVAL_LOG: List[Dict] = []             # running eval history log


# ==========================================
# EVAL HELPER FUNCTIONS (định nghĩa trước endpoints)
# ==========================================

def run_eval_on_questions(questions: List[Dict], auto_fix: bool = True) -> Dict:
    """Chấm điểm và tự động sửa bộ câu hỏi từ LLM. Quy tắc cứng: độ dài đáp án ≤30%."""
    report: Dict = {"total": len(questions), "passed": 0, "fixed": 0, "issues": []}
    fixed_questions = []
    answer_letters: List[str] = []

    for i, q in enumerate(questions):
        q_issues: List[str] = []
        q = dict(q)
        options = q.get("options", [])

        # 1. Completeness
        for field in ["question", "answer", "explanation"]:
            if not q.get(field):
                q_issues.append(f"Thiếu trường '{field}'")
        if len(options) < 4:
            q_issues.append(f"Chỉ có {len(options)}/4 lựa chọn")

        # 2. Answer length imbalance ≤30% rule
        if len(options) >= 2:
            lengths = [len(str(o)) for o in options]
            max_len, min_len = max(lengths), min(lengths)
            if min_len > 0 and (max_len - min_len) / min_len > 0.30:
                q_issues.append(
                    f"Độ dài đáp án lệch {round((max_len-min_len)/min_len*100)}% (vượt 30%) "
                    f"— max:{max_len}c min:{min_len}c"
                )
                if auto_fix:
                    target_max = int(min_len * 1.30)
                    q["options"] = [
                        (str(o)[:target_max].rstrip() + "…") if len(str(o)) > target_max else str(o)
                        for o in options
                    ]
                    q_issues.append("→ Đã tự động cắt ngắn (auto_fix=True)")
                    report["fixed"] += 1

        # 3. Clarity
        question_text = str(q.get("question", ""))
        if question_text and not ("?" in question_text or any(
            v in question_text.lower() for v in ["là", "nào", "gì", "được", "có", "khi", "dùng"]
        )):
            q_issues.append("Câu hỏi thiếu dấu '?' hoặc từ khóa rõ ràng")

        # 4. Distribution tracking
        av = str(q.get("answer", "")).strip().upper()
        if av in ["A", "B", "C", "D"]:
            answer_letters.append(av)

        if not q_issues:
            report["passed"] += 1
        else:
            report["issues"].append({
                "index": i + 1,
                "question_preview": question_text[:60],
                "details": q_issues
            })
        fixed_questions.append(q)

    # 5. Distribution check
    if answer_letters:
        from collections import Counter
        dist = Counter(answer_letters)
        report["answer_distribution"] = dict(dist)
        for letter, count in dist.items():
            if count / len(answer_letters) > 0.60:
                report["issues"].append({
                    "index": "batch",
                    "question_preview": "Phân phối đáp án",
                    "details": [f"Đáp án '{letter}' chiếm {round(count/len(answer_letters)*100)}% (> 60%)"]
                })

    report["pass_rate"] = f"{round(report['passed'] / max(report['total'], 1) * 100)}%"
    EVAL_LOG.append({
        "timestamp": datetime.datetime.now().isoformat(),
        "type": "question_eval",
        "total": report["total"], "passed": report["passed"],
        "fixed": report["fixed"], "pass_rate": report["pass_rate"],
        "issue_count": len(report["issues"])
    })
    return {"questions": fixed_questions, "report": report}


def run_eval_on_chat(user_message: str, ai_reply: str, expected_keywords: List[str] = []) -> Dict:
    """Đánh giá chất lượng câu trả lời AI theo 5 tiêu chí."""
    report: Dict = {"passed": [], "warnings": [], "score": 0}
    reply_lower = ai_reply.lower()
    score = 0

    # 1. Keyword coverage
    if expected_keywords:
        found = [kw for kw in expected_keywords if kw.lower() in reply_lower]
        cov = len(found) / len(expected_keywords)
        if cov >= 0.7:
            report["passed"].append(f"✅ Keyword coverage {round(cov*100)}%")
            score += 25
        else:
            missing = [kw for kw in expected_keywords if kw.lower() not in reply_lower]
            report["warnings"].append(f"⚠️ Coverage thấp {round(cov*100)}% — thiếu: {missing[:5]}")
    else:
        score += 25

    # 2. Hallucination signals
    hall_patterns = [
        (r"\b100%\b", "Tuyên bố '100%' tuyệt đối"),
        (r"luôn luôn|không bao giờ", "Ngôn ngữ tuyệt đối"),
        (r"theo tôi biết|tôi không chắc", "Biểu hiện không tự tin"),
    ]
    hall_found = [label for pat, label in hall_patterns if re.search(pat, reply_lower)]
    if hall_found:
        report["warnings"].append(f"⚠️ Tín hiệu hallucination: {'; '.join(hall_found)}")
    else:
        report["passed"].append("✅ Không phát hiện hallucination")
        score += 25

    # 3. Length
    rlen = len(ai_reply)
    if rlen < 50:
        report["warnings"].append(f"⚠️ Quá ngắn ({rlen}c)")
    elif rlen > 1500:
        report["warnings"].append(f"⚠️ Quá dài ({rlen}c)")
    else:
        report["passed"].append(f"✅ Độ dài phù hợp ({rlen}c)")
        score += 25

    # 4. Markdown structure
    if any(m in ai_reply for m in ["##", "- ", "* ", "1.", "```"]):
        report["passed"].append("✅ Có cấu trúc Markdown")
        score += 15
    else:
        report["warnings"].append("⚠️ Thiếu cấu trúc Markdown")

    # 5. Memory hook
    if "💡" in ai_reply or "mẹo" in reply_lower:
        report["passed"].append("✅ Có mẹo nhớ 💡")
        score += 10
    else:
        report["warnings"].append("⚠️ Thiếu mẹo nhớ 💡")

    report["score"] = min(score, 100)
    report["grade"] = "EXCELLENT" if score >= 80 else ("GOOD" if score >= 60 else "NEEDS_IMPROVEMENT")
    EVAL_LOG.append({
        "timestamp": datetime.datetime.now().isoformat(),
        "type": "chat_eval",
        "score": report["score"], "grade": report["grade"],
        "user_message_preview": user_message[:60],
        "warning_count": len(report["warnings"])
    })
    return report


# ==========================================
# STATIC FILES & HOMEPAGE (ALL-IN-ONE HOSTING)
# ==========================================
@app.get("/")
def read_index():
    index_path = os.path.join(BASE_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"status": "online", "service": "Tin Học Đầu Ra Backend"}

@app.get("/styles.css")
def get_styles():
    return FileResponse(os.path.join(BASE_DIR, "styles.css"))

@app.get("/app.js")
def get_app_js():
    return FileResponse(os.path.join(BASE_DIR, "app.js"))

@app.get("/data.js")
def get_data_js():
    return FileResponse(os.path.join(BASE_DIR, "data.js"))

@app.get("/NotebookLM Mind Map-3.png")
def get_mindmap_img():
    return FileResponse(os.path.join(BASE_DIR, "NotebookLM Mind Map-3.png"))

@app.get("/Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.txt")
def get_theory_txt():
    txt_path = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.txt")
    return FileResponse(txt_path, media_type="text/plain", filename="Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.txt")

@app.get("/Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md")
def get_theory_md():
    md_path = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md")
    return FileResponse(md_path, media_type="text/markdown", filename="Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md")

# ==========================================
# REST API ENDPOINTS
# ==========================================
@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "openai_key_configured": is_valid_key(OPENAI_API_KEY),
        "model": "gpt-4o-mini" if client else "local-mock",
        "questions_count": len(QUESTIONS_DB),
        "timestamp": datetime.datetime.now().isoformat()
    }

@app.get("/api/v1/categories")
def get_categories():
    categories = [
        {"id": "web", "title": "🌐 Thiết kế Web & HTML/CSS", "count": len([q for q in QUESTIONS_DB if q.get("category") == "web"])},
        {"id": "photoshop", "title": "🎨 Thiết kế Đồ họa (Photoshop)", "count": len([q for q in QUESTIONS_DB if q.get("category") == "photoshop"])},
        {"id": "gis", "title": "🗺️ Hệ thống Thông tin Địa lý (GIS)", "count": len([q for q in QUESTIONS_DB if q.get("category") == "gis"])},
        {"id": "ict_agri", "title": "🌾 ICT trong Nông nghiệp", "count": len([q for q in QUESTIONS_DB if q.get("category") == "ict_agri"])}
    ]
    return {"categories": categories}

@app.get("/api/v1/questions")
def get_questions(category: Optional[str] = None, search: Optional[str] = None, limit: int = 500):
    res = QUESTIONS_DB
    if category and category != "all":
        res = [q for q in res if q.get("category") == category]
    if search:
        s = search.lower()
        res = [q for q in res if s in q.get("question", "").lower() or s in q.get("answer", "").lower() or s in q.get("explanation", "").lower()]
    return {"total": len(res), "data": res[:limit]}

# ==========================================
# UPLOAD PDF & AUTO-SYNTHESIZE NEW FILE
# ==========================================
@app.post("/api/v1/upload-pdf")
async def upload_pdf_file(file: UploadFile = File(...), category: Optional[str] = Form("web")):
    filename = file.filename.lower()
    if not filename.endswith(('.pdf', '.txt', '.json')):
        raise HTTPException(status_code=400, detail="Chỉ chấp nhận file định dạng .pdf, .txt hoặc .json!")

    content_bytes = await file.read()
    extracted_text = ""

    if filename.endswith('.pdf'):
        try:
            import pypdf
            reader = pypdf.PdfReader(io.BytesIO(content_bytes))
            for page in reader.pages:
                extracted_text += (page.extract_text() or "") + "\n"
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Lỗi đọc file PDF: {str(e)}")
    elif filename.endswith('.txt'):
        extracted_text = content_bytes.decode('utf-8', errors='ignore')
    elif filename.endswith('.json'):
        try:
            json_data = json.loads(content_bytes.decode('utf-8'))
            if isinstance(json_data, list):
                added = append_parsed_questions(json_data, category)
                return {"status": "success", "added_count": added, "total_questions": len(QUESTIONS_DB)}
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Lỗi đọc file JSON: {str(e)}")

    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="File tải lên không có văn bản hoặc là file ảnh scan!")

    # Extract questions from extracted text using LLM or Regex Parser
    new_questions = parse_text_into_questions(extracted_text, category)
    if not new_questions:
        raise HTTPException(status_code=400, detail="Chưa tìm thấy câu hỏi phù hợp trong file. Vui lòng kiểm tra lại cấu trúc file!")

    added_count = append_parsed_questions(new_questions, category)

    return {
        "status": "success",
        "filename": file.filename,
        "added_count": added_count,
        "total_questions": len(QUESTIONS_DB),
        "message": f"Đã bóc tách & tích hợp thành công {added_count} câu hỏi mới vào toàn bộ hệ thống web!"
    }

def normalize_question_key(text: str) -> str:
    if not text:
        return ""
    # Strip punctuation, accents/special chars, extra spaces, and lowercase
    s = re.sub(r'[^\w\s]', '', str(text).lower())
    return re.sub(r'\s+', ' ', s).strip()

def parse_text_into_questions(text: str, default_cat: str) -> List[Dict]:
    parsed = []
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }
    
    # 1. If OpenAI is available, process in 3,500-char chunks to cover full long PDFs
    if client:
        chunk_size = 3500
        overlap = 300
        total_len = len(text)
        start = 0
        chunks = []
        
        while start < total_len:
            end = min(start + chunk_size, total_len)
            chunks.append(text[start:end])
            if end == total_len:
                break
            start += (chunk_size - overlap)
            
        print(f"📄 Processing long document in {len(chunks)} chunks...")
        
        for i, chunk in enumerate(chunks):
            try:
                prompt = f"""Hãy đọc kỹ đoạn văn bản sau (Phần {i+1}/{len(chunks)} trích từ tài liệu/đề thi) và bóc tách thành TẤT CẢ các câu hỏi.
Mảng kiến thức: {default_cat}.
Trả về định dạng JSON thuần túy (Array of Objects), mỗi Object gồm:
- question: Nội dung câu hỏi
- answer: Đáp án đúng chính xác
- options: Mảng các lựa chọn [A, B, C, D] (Nếu là câu tự luận/điền đáp án không có A/B/C/D thì để mảng rỗng [])
- type: "multiple_choice" nếu có đủ A/B/C/D, hoặc "short_answer" nếu chỉ có đáp án đúng
- category: "{default_cat}"
- category_title: "{cat_titles.get(default_cat, 'KIẾN THỨC MỚI')}"
- explanation: Giải thích bản chất ngắn gọn
- memory_hook: Mẹo nhớ nhanh (bắt đầu bằng 💡)

Văn bản:
{chunk}
"""
                response = client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[{"role": "user", "content": prompt}],
                    response_format={"type": "json_object"},
                    temperature=0.3
                )
                res_json = json.loads(response.choices[0].message.content)
                chunk_qs = res_json.get("questions", res_json.get("data", []))
                if chunk_qs:
                    parsed.extend(chunk_qs)
            except Exception as e:
                print(f"LLM Chunk {i+1} Parsing Warning: {e}")
                
        if parsed:
            return parsed

    # 2. Fallback Smart Regex Extractor for Full Text
    blocks = re.split(r'(?i)(?=Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', text)
    for block in blocks:
        block = block.strip()
        if len(block) < 15:
            continue
        
        lines = [l.strip() for l in block.split('\n') if l.strip()]
        if not lines:
            continue
        
        q_text = lines[0]
        q_text = re.sub(r'^(?i)(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_text).strip()
        
        if len(q_text) < 5:
            continue

        opts = []
        ans = "Đang cập nhật"
        for line in lines[1:]:
            # Check for options
            if re.match(r'^([A-D][\.\)]|[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7])', line, re.I):
                cleaned_line = re.sub(r'^[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7]\s*', '', line).strip()
                opts.append(cleaned_line)
            if re.search(r'(?i)(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line):
                m = re.search(r'(?i)(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line)
                ans = m.group(2).strip()

        # Deduce type: short_answer if no options found or fewer than 2
        q_type = "multiple_choice"
        if len(opts) < 2:
            q_type = "short_answer"
            opts = []
            if ans == "Đang cập nhật" and len(lines) > 1:
                ans = lines[1]  # Take second line as answer if present

        parsed.append({
            "question": q_text,
            "answer": ans if ans != "Đang cập nhật" else (opts[0] if opts else "Đang cập nhật"),
            "options": opts[:4] if q_type == "multiple_choice" else [],
            "type": q_type,
            "category": default_cat,
            "category_title": cat_titles.get(default_cat, "KIẾN THỨC MỚI"),
            "explanation": f"Kiến thức bóc tách từ tài liệu mới: {q_text}",
            "memory_hook": f"💡 Ghi nhớ từ khóa: {q_text[:30]}..."
        })

    return parsed

def append_parsed_questions(new_qs: List[Dict], default_cat: str) -> int:
    global QUESTIONS_DB
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }

    # Build existing questions set for deduplication
    existing_keys = {normalize_question_key(q.get("question", "")) for q in QUESTIONS_DB}

    start_id = len(QUESTIONS_DB) + 1
    count = 0
    
    for item in new_qs:
        q_str = item.get("question", "").strip()
        if not q_str:
            continue
        
        q_key = normalize_question_key(q_str)
        # Skip if question is duplicate
        if q_key in existing_keys:
            continue

        existing_keys.add(q_key)

        opts = item.get("options", [])
        q_type = item.get("type", "multiple_choice" if len(opts) >= 2 else "short_answer")

        q_obj = {
            "id": start_id + count,
            "category": item.get("category", default_cat),
            "category_title": item.get("category_title", cat_titles.get(default_cat, "KIẾN THỨC MỚI")),
            "question": q_str,
            "answer": item.get("answer", "Đang cập nhật"),
            "options": opts if q_type == "multiple_choice" else [],
            "type": q_type,
            "explanation": item.get("explanation", f"Bản chất kỹ thuật của {q_str[:30]}..."),
            "memory_hook": item.get("memory_hook", f"💡 Mẹo nhớ: {q_str[:30]}...")
        }
        QUESTIONS_DB.append(q_obj)
        count += 1

    save_questions_data(QUESTIONS_DB)
    return count


@app.get("/api/v1/mindmap")
def get_mindmap(category: Optional[str] = "all"):
    return {
        "title": "Sơ Đồ Tư Duy Tin Học Đầu Ra",
        "image_url": "NotebookLM Mind Map-3.png",
        "note": "File sơ đồ tư duy dạng ảnh chuẩn duy nhất tích hợp Zoom & Pan."
    }

@app.get("/api/v1/flashcards")
def get_flashcards(category: Optional[str] = "all"):
    res = QUESTIONS_DB
    if category and category != "all":
        res = [q for q in res if q.get("category") == category]
    
    cards = []
    for q in res:
        cards.append({
            "id": q["id"],
            "front": {"tag": q.get("category_title", "CHỦ ĐỀ"), "question": q["question"]},
            "back": {"answer": q["answer"], "explanation": q.get("explanation", ""), "memory_hook": q.get("memory_hook", "")}
        })
    return {"total": len(cards), "cards": cards}

@app.post("/api/v1/flashcards/rate")
def rate_flashcard(req: FlashcardRateRequest):
    global WRONG_BANK
    if req.rating == "hard" and req.question_id not in WRONG_BANK:
        WRONG_BANK.append(req.question_id)
    elif req.rating == "easy" and req.question_id in WRONG_BANK:
        WRONG_BANK.remove(req.question_id)
    return {"status": "success", "question_id": req.question_id, "rating": req.rating, "wrong_bank_total": len(WRONG_BANK)}

@app.post("/api/v1/quiz/start")
def start_quiz(req: QuizStartRequest):
    import random
    session_id = str(uuid.uuid4())
    pool = QUESTIONS_DB
    if req.mode == "topic" and req.category:
        pool = [q for q in pool if q.get("category") == req.category]
    
    count = 15 if req.mode == "topic" else 50
    selected = random.sample(pool, min(count, len(pool)))
    
    QUIZ_SESSIONS[session_id] = {
        "mode": req.mode,
        "questions": selected,
        "created_at": datetime.datetime.now().isoformat()
    }
    
    return {
        "session_id": session_id,
        "mode": req.mode,
        "total": len(selected),
        "duration_seconds": 15 * 60 if req.mode == "topic" else 25 * 60,
        "questions": selected
    }

@app.post("/api/v1/quiz/submit")
def submit_quiz(req: QuizSubmitRequest):
    session = QUIZ_SESSIONS.get(req.session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Không tìm thấy phiên thi!")
    
    score = 0
    questions = session["questions"]
    wrong_questions = []
    
    for q in questions:
        q_id = q["id"]
        user_ans = req.answers.get(q_id)
        if user_ans and user_ans == q["answer"]:
            score += 1
        else:
            wrong_questions.append(q)
            if q_id not in WRONG_BANK:
                WRONG_BANK.append(q_id)
                
    percentage = round((score / len(questions)) * 100)
    grade = "EXCELLENT" if percentage >= 80 else ("GOOD" if percentage >= 60 else "NEEDS_PRACTICE")
    
    return {
        "score": score,
        "total": len(questions),
        "percentage": percentage,
        "grade": grade,
        "wrong_count": len(wrong_questions)
    }

@app.get("/api/v1/user/wrong-bank")
def get_wrong_bank():
    wrong_q = [q for q in QUESTIONS_DB if q["id"] in WRONG_BANK]
    return {"total": len(wrong_q), "questions": wrong_q}

@app.delete("/api/v1/user/wrong-bank")
def clear_wrong_bank(question_id: Optional[int] = None):
    global WRONG_BANK
    if question_id:
        if question_id in WRONG_BANK:
            WRONG_BANK.remove(question_id)
    else:
        WRONG_BANK = []
    return {"status": "success", "remaining": len(WRONG_BANK)}

# ==========================================
# CHAT SESSIONS PERSISTENCE API
# ==========================================
@app.get("/api/v1/ai/sessions")
def get_chat_sessions():
    sorted_sessions = sorted(CHAT_SESSIONS_DB, key=lambda s: s.get("updated_at", ""), reverse=True)
    return {"total": len(sorted_sessions), "sessions": sorted_sessions}

@app.get("/api/v1/ai/sessions/{session_id}")
def get_chat_session(session_id: str):
    for s in CHAT_SESSIONS_DB:
        if s["id"] == session_id:
            return s
    raise HTTPException(status_code=404, detail="Không tìm thấy phiên trò chuyện!")

@app.post("/api/v1/ai/sessions/new")
def create_new_chat_session(title: Optional[str] = "Cuộc trò chuyện mới"):
    now_str = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    new_sess = {
        "id": f"sess-{uuid.uuid4().hex[:8]}",
        "title": title,
        "created_at": now_str,
        "updated_at": datetime.datetime.now().isoformat(),
        "messages": [
            {
                "role": "assistant",
                "content": "Xin chào! Mình là **Trợ lý AI Trợ giảng**. Đã bắt đầu cuộc trò chuyện mới! Bạn muốn hỏi về chủ đề gì hôm nay?"
            }
        ]
    }
    CHAT_SESSIONS_DB.insert(0, new_sess)
    save_chat_sessions(CHAT_SESSIONS_DB)
    return new_sess

@app.delete("/api/v1/ai/sessions/{session_id}")
def delete_chat_session(session_id: str):
    global CHAT_SESSIONS_DB
    CHAT_SESSIONS_DB = [s for s in CHAT_SESSIONS_DB if s["id"] != session_id]
    save_chat_sessions(CHAT_SESSIONS_DB)
    return {"status": "success", "deleted_id": session_id}

# ==========================================
# AI CHATBOT & QUESTION GENERATOR
# ==========================================
@app.post("/api/v1/ai/chat")
@app.post("/api/chat")
def ai_chat(req: ChatRequest):
    user_msg = req.message.strip()
    session_id = req.session_id

    target_session = None
    if session_id:
        for s in CHAT_SESSIONS_DB:
            if s["id"] == session_id:
                target_session = s
                break

    if not target_session:
        now_str = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
        title_summary = user_msg[:35] + ("..." if len(user_msg) > 35 else "")
        target_session = {
            "id": session_id or f"sess-{uuid.uuid4().hex[:8]}",
            "title": title_summary or "Trò chuyện AI",
            "created_at": now_str,
            "updated_at": datetime.datetime.now().isoformat(),
            "messages": []
        }
        CHAT_SESSIONS_DB.insert(0, target_session)

    target_session["messages"].append({"role": "user", "content": user_msg})
    if target_session["title"] == "Cuộc trò chuyện mới" or target_session["title"] == "Trò chuyện AI":
        target_session["title"] = user_msg[:35] + ("..." if len(user_msg) > 35 else "")
    target_session["updated_at"] = datetime.datetime.now().isoformat()

    reply = ""
    if client:
        try:
            system_prompt = (
                "Bạn là Trợ lý AI Trợ giảng thông minh, thân thiện dành cho sinh viên ôn thi môn Tin Học Đầu Ra. "
                "Kiến thức gồm 4 phần: 1. Thiết kế Web (HTML/CSS/WordPress), 2. Thiết kế Đồ họa (Photoshop CS6 phím tắt, CMYK/RGB), "
                "3. GIS & Dữ liệu không gian (Vector/Raster, DEM, Overlay, Buffer), 4. ICT Nông nghiệp (Nitơ, WSN, Cacbon, VERCON). "
                "Hãy trả lời ngắn gọn, súc tích bằng Tiếng Việt, dùng Markdown, giải thích theo nguyên lý kỹ thuật và kèm mẹo nhớ."
            )
            messages = [{"role": "system", "content": system_prompt}]
            
            for m in target_session["messages"][-8:]:
                messages.append({"role": m["role"], "content": m["content"]})
            
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.7,
                max_tokens=800
            )
            reply = response.choices[0].message.content
        except Exception as e:
            reply = f"⚠️ Lỗi OpenAI API: {str(e)}"
    else:
        reply = generate_smart_local_reply(user_msg)

    target_session["messages"].append({"role": "assistant", "content": reply})
    save_chat_sessions(CHAT_SESSIONS_DB)

    # Auto-eval mỗi lượt trả lời AI (ghi vào EVAL_LOG)
    eval_report = run_eval_on_chat(user_msg, reply)

    return {
        "reply": reply,
        "session_id": target_session["id"],
        "session_title": target_session["title"],
        "history_count": len(target_session["messages"]),
        "eval": {
            "score": eval_report["score"],
            "grade": eval_report["grade"],
            "warnings": eval_report["warnings"]
        }
    }

def generate_smart_local_reply(query: str) -> str:
    q_lower = query.lower()
    matches = []
    for item in QUESTIONS_DB:
        if any(kw in item["question"].lower() or kw in item["answer"].lower() or kw in item.get("explanation", "").lower() for kw in q_lower.split()):
            matches.append(item)
            if len(matches) >= 2:
                break
    
    if matches:
        res = "### 💡 Tra Cứu Kiến Thức Trọng Tâm:\n\n"
        for m in matches:
            res += f"- **Câu hỏi**: {m['question']}\n  - **Đáp án**: `{m['answer']}`\n  - **Giải thích**: {m.get('explanation', '')}\n  - **Mẹo nhớ**: {m.get('memory_hook', '')}\n\n"
        res += "*Ghi chú: Để kích hoạt mô hình OpenAI gpt-4o-mini trực tiếp, hãy nhập OPENAI_API_KEY trên Render!*"
        return res
    
    return f"Mình đã tiếp nhận câu hỏi của bạn: **\"{query}\"**.\n\n*Hệ thống đang chạy ở Chế độ Offline Demo. Hãy nhập OpenAI API Key để kích hoạt AI trả lời trực tiếp nhé!*"

@app.post("/api/v1/ai/generate-questions")
@app.post("/api/generate-questions")
def ai_generate_questions(req: QuestionGenRequest):
    if not client:
        import random
        pool = [q for q in QUESTIONS_DB if q.get("category") == req.category]
        sample = random.sample(pool, min(req.count, len(pool)))
        # Run eval on sampled questions before returning
        eval_result = run_eval_on_questions(sample, auto_fix=True)
        return {
            "topic": req.topic,
            "category": req.category,
            "questions": eval_result["questions"],
            "eval_report": eval_result["report"],
            "note": "Chế độ Demo (Chưa nhập OpenAI Key). Đã trích xuất ngẫu nhiên từ bộ ngân hàng 286 câu."
        }

    try:
        prompt = f"""Hãy biên soạn chính xác {req.count} câu hỏi trắc nghiệm ôn thi Tin học đầu ra về chủ đề: "{req.topic}".
Mảng kiến thức: {req.category}.
Trả về định dạng JSON thuần túy (Array of Objects), mỗi Object gồm:
- question: Câu hỏi trắc nghiệm
- answer: Đáp án đúng
- options: Mảng 4 lựa chọn [A, B, C, D] chứa cả đáp án đúng
- category: "{req.category}"
- category_title: Tiêu đề mảng
- explanation: Giải thích bản chất ngắn gọn
- memory_hook: Mẹo nhớ nhanh (bắt đầu bằng 💡)
YÊU CẦU QUAN TRỌNG: Độ dài các lựa chọn A/B/C/D KHÔNG được lệch nhau quá 30%.
"""
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},
            temperature=0.8
        )
        data = json.loads(response.choices[0].message.content)
        questions = data.get("questions", data.get("data", []))
        # Auto-eval & auto-fix after LLM generation
        eval_result = run_eval_on_questions(questions, auto_fix=True)
        return {
            "topic": req.topic,
            "questions": eval_result["questions"],
            "eval_report": eval_result["report"]
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Lỗi sinh câu hỏi LLM: {str(e)}")


# ==========================================
# EVAL ENGINE — ĐÁNH GIÁ CHẤT LƯỢNG ĐẦU RA LLM
# ==========================================

def run_eval_on_questions(questions: List[Dict], auto_fix: bool = True) -> Dict:
    """
    Chấm điểm và tự động sửa bộ câu hỏi trắc nghiệm sinh ra từ LLM.
    Tiêu chí:
      1. Độ dài đáp án A/B/C/D không lệch nhau quá 30% (ràng buộc cứng)
      2. Tính đầy đủ: question, answer, options (≥4), explanation
      3. Tính rõ ràng: câu hỏi phải có dấu ? hoặc từ khóa câu hỏi
      4. Phân phối đáp án: không có 1 letter chiếm >60% trong batch
    """
    report = {"total": len(questions), "passed": 0, "fixed": 0, "issues": []}
    fixed_questions = []
    answer_letters = []

    for i, q in enumerate(questions):
        q_issues = []
        q = dict(q)

        # 1. Completeness
        if not q.get("question"):
            q_issues.append("Thiếu trường 'question'")
        if not q.get("answer"):
            q_issues.append("Thiếu trường 'answer'")
        options = q.get("options", [])
        if len(options) < 4:
            q_issues.append(f"Chỉ có {len(options)}/4 lựa chọn")
        if not q.get("explanation"):
            q_issues.append("Thiếu trường 'explanation'")

        # 2. Answer length imbalance (≤30% rule)
        if len(options) >= 2:
            lengths = [len(str(opt)) for opt in options]
            max_len, min_len = max(lengths), min(lengths)
            if min_len > 0:
                imbalance = (max_len - min_len) / min_len
                if imbalance > 0.30:
                    q_issues.append(
                        f"Độ dài đáp án lệch {round(imbalance*100)}% (vượt 30%) — max:{max_len}c min:{min_len}c"
                    )
                    if auto_fix:
                        target_max = int(min_len * 1.30)
                        fixed_opts = []
                        for opt in options:
                            s = str(opt)
                            if len(s) > target_max:
                                s = s[:target_max].rstrip() + "…"
                            fixed_opts.append(s)
                        q["options"] = fixed_opts
                        q_issues.append("→ Đã tự động cắt ngắn (auto_fix=True)")
                        report["fixed"] += 1

        # 3. Clarity
        question_text = str(q.get("question", ""))
        if question_text and not ("?" in question_text or any(
            v in question_text.lower() for v in ["là", "nào", "gì", "được", "có", "khi", "dùng"]
        )):
            q_issues.append("Câu hỏi thiếu dấu '?' hoặc từ khóa rõ ràng")

        # 4. Track answer distribution
        answer_val = str(q.get("answer", "")).strip().upper()
        if answer_val in ["A", "B", "C", "D"]:
            answer_letters.append(answer_val)

        if not q_issues:
            report["passed"] += 1
        else:
            report["issues"].append({
                "index": i + 1,
                "question_preview": question_text[:60],
                "details": q_issues
            })

        fixed_questions.append(q)

    # 5. Answer distribution check (batch-level)
    if answer_letters:
        from collections import Counter
        dist = Counter(answer_letters)
        for letter, count in dist.items():
            pct = count / len(answer_letters)
            if pct > 0.60:
                report["issues"].append({
                    "index": "batch",
                    "question_preview": "Phân phối đáp án",
                    "details": [f"Đáp án '{letter}' chiếm {round(pct*100)}% (> 60%) — khả năng bị lệch!"]
                })
        report["answer_distribution"] = dict(dist)

    report["pass_rate"] = f"{round(report['passed'] / max(report['total'], 1) * 100)}%"

    EVAL_LOG.append({
        "timestamp": datetime.datetime.now().isoformat(),
        "type": "question_eval",
        "total": report["total"],
        "passed": report["passed"],
        "fixed": report["fixed"],
        "pass_rate": report["pass_rate"],
        "issue_count": len(report["issues"])
    })
    return {"questions": fixed_questions, "report": report}


def run_eval_on_chat(user_message: str, ai_reply: str, expected_keywords: List[str] = []) -> Dict:
    """
    Đánh giá chất lượng câu trả lời AI Chatbot.
    Tiêu chí:
      1. Keyword coverage — bao phủ từ khóa kỳ vọng
      2. Hallucination signals — phát hiện dấu hiệu bịa đặt
      3. Độ dài phù hợp (50–1500 ký tự)
      4. Cấu trúc Markdown
      5. Có mẹo nhớ (💡)
    """
    report: Dict = {"passed": [], "warnings": [], "score": 0}
    reply_lower = ai_reply.lower()
    score = 0

    # 1. Keyword coverage
    if expected_keywords:
        found = [kw for kw in expected_keywords if kw.lower() in reply_lower]
        coverage = len(found) / len(expected_keywords)
        if coverage >= 0.7:
            report["passed"].append(f"✅ Keyword coverage: {round(coverage*100)}% ({len(found)}/{len(expected_keywords)} từ khóa)")
            score += 25
        else:
            missing = [kw for kw in expected_keywords if kw.lower() not in reply_lower]
            report["warnings"].append(f"⚠️ Coverage thấp {round(coverage*100)}% — thiếu: {missing[:5]}")
    else:
        score += 25  # no keywords expected → pass by default

    # 2. Hallucination signals
    hall_patterns = [
        (r"\b100%\b", "Tuyên bố '100%' tuyệt đối"),
        (r"luôn luôn|không bao giờ", "Ngôn ngữ tuyệt đối"),
        (r"theo tôi biết|tôi không chắc", "Biểu hiện không tự tin của mô hình"),
    ]
    hall_found = [label for pattern, label in hall_patterns if re.search(pattern, reply_lower)]
    if hall_found:
        report["warnings"].append(f"⚠️ Tín hiệu hallucination: {'; '.join(hall_found)}")
    else:
        report["passed"].append("✅ Không phát hiện hallucination rõ ràng")
        score += 25

    # 3. Length adequacy
    reply_len = len(ai_reply)
    if reply_len < 50:
        report["warnings"].append(f"⚠️ Câu trả lời quá ngắn ({reply_len} ký tự)")
    elif reply_len > 1500:
        report["warnings"].append(f"⚠️ Câu trả lời quá dài ({reply_len} ký tự)")
    else:
        report["passed"].append(f"✅ Độ dài phù hợp ({reply_len} ký tự)")
        score += 25

    # 4. Markdown structure
    if any(m in ai_reply for m in ["##", "###", "- ", "* ", "1.", "```"]):
        report["passed"].append("✅ Có cấu trúc Markdown")
        score += 15
    else:
        report["warnings"].append("⚠️ Thiếu cấu trúc Markdown")

    # 5. Memory hook
    if "💡" in ai_reply or "mẹo" in reply_lower:
        report["passed"].append("✅ Có mẹo nhớ 💡")
        score += 10
    else:
        report["warnings"].append("⚠️ Thiếu mẹo nhớ (💡)")

    report["score"] = min(score, 100)
    report["grade"] = "EXCELLENT" if score >= 80 else ("GOOD" if score >= 60 else "NEEDS_IMPROVEMENT")

    EVAL_LOG.append({
        "timestamp": datetime.datetime.now().isoformat(),
        "type": "chat_eval",
        "score": report["score"],
        "grade": report["grade"],
        "user_message_preview": user_message[:60],
        "warning_count": len(report["warnings"])
    })
    return report


@app.post("/api/v1/eval/questions")
def eval_questions_endpoint(req: EvalQuestionRequest):
    """Đánh giá & tự động sửa bộ câu hỏi sinh từ LLM."""
    result = run_eval_on_questions(req.questions, auto_fix=req.auto_fix)
    return {"status": "evaluated", "questions": result["questions"], "report": result["report"]}


@app.post("/api/v1/eval/chat")
def eval_chat_endpoint(req: EvalChatRequest):
    """Đánh giá chất lượng câu trả lời AI Chatbot."""
    report = run_eval_on_chat(req.user_message, req.ai_reply, req.expected_keywords)
    return {"status": "evaluated", "report": report}


@app.get("/api/v1/eval/log")
def get_eval_log(limit: int = 50):
    """Lịch sử eval gần nhất (mới nhất trước)."""
    return {"total": len(EVAL_LOG), "entries": EVAL_LOG[-limit:][::-1]}



def find_available_port(start_port=8000):
    for p in range(start_port, start_port + 10):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("0.0.0.0", p))
                return p
            except OSError:
                continue
    return start_port

if __name__ == "__main__":
    import uvicorn
    chosen_port = find_available_port(8000)
    print(f"🚀 Khởi chạy Tin Học Đầu Ra Backend tại http://0.0.0.0:{chosen_port}")
    uvicorn.run("server:app", host="0.0.0.0", port=chosen_port, reload=True)
