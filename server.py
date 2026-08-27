import os
import json
import uuid
import datetime
import socket
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException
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
    version="1.2.0"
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

# Load questions dataset
def load_questions_data() -> List[Dict]:
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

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

# In-memory Quiz & User Storage
QUIZ_SESSIONS: Dict[str, Dict] = {}
WRONG_BANK: List[int] = []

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
        "timestamp": datetime.datetime.now().isoformat()
    }

@app.get("/api/v1/categories")
def get_categories():
    categories = [
        {"id": "web", "title": "🌐 Thiết kế Web & HTML/CSS", "count": 157},
        {"id": "photoshop", "title": "🎨 Thiết kế Đồ họa (Photoshop)", "count": 40},
        {"id": "gis", "title": "🗺️ Hệ thống Thông tin Địa lý (GIS)", "count": 48},
        {"id": "ict_agri", "title": "🌾 ICT trong Nông nghiệp", "count": 41}
    ]
    return {"categories": categories}

@app.get("/api/v1/questions")
def get_questions(category: Optional[str] = None, search: Optional[str] = None, limit: int = 300):
    res = QUESTIONS_DB
    if category and category != "all":
        res = [q for q in res if q.get("category") == category]
    if search:
        s = search.lower()
        res = [q for q in res if s in q.get("question", "").lower() or s in q.get("answer", "").lower() or s in q.get("explanation", "").lower()]
    return {"total": len(res), "data": res[:limit]}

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

    return {
        "reply": reply,
        "session_id": target_session["id"],
        "session_title": target_session["title"],
        "history_count": len(target_session["messages"])
    }

def generate_smart_local_reply(query: str) -> str:
    q_lower = query.lower()
    matches = []
    for item in QUESTIONS_DB:
        if any(kw in item["question"].lower() or kw in item["answer"].lower() or kw in item["explanation"].lower() for kw in q_lower.split()):
            matches.append(item)
            if len(matches) >= 2:
                break
    
    if matches:
        res = "### 💡 Tra Cứu Kiến Thức Trọng Tâm:\n\n"
        for m in matches:
            res += f"- **Câu hỏi**: {m['question']}\n  - **Đáp án**: `{m['answer']}`\n  - **Giải thích**: {m['explanation']}\n  - **Mẹo nhớ**: {m['memory_hook']}\n\n"
        res += "*Ghi chú: Để kích hoạt mô hình OpenAI gpt-4o-mini trực tiếp, hãy thêm `OPENAI_API_KEY=sk-...` vào tệp `.env`!*"
        return res
    
    return f"Mình đã tiếp nhận câu hỏi của bạn: **\"{query}\"**.\n\n*Hệ thống đang chạy ở Chế độ Offline Demo. Hãy nhập OpenAI API Key vào file `.env` để kích hoạt AI trả lời trực tiếp nhé!*"

@app.post("/api/v1/ai/generate-questions")
@app.post("/api/generate-questions")
def ai_generate_questions(req: QuestionGenRequest):
    if not client:
        import random
        pool = [q for q in QUESTIONS_DB if q.get("category") == req.category]
        sample = random.sample(pool, min(req.count, len(pool)))
        return {
            "topic": req.topic,
            "category": req.category,
            "questions": sample,
            "note": "Chế độ Demo (Chưa bật OpenAI Key). Đã trích xuất ngẫu nhiên từ bộ ngân hàng 286 câu."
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
"""
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},
            temperature=0.8
        )
        data = json.loads(response.choices[0].message.content)
        questions = data.get("questions", data.get("data", []))
        return {"topic": req.topic, "questions": questions}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Lỗi sinh câu hỏi LLM: {str(e)}")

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
