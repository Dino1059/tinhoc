import os
import re
import json
import glob
import datetime
from concurrent.futures import ThreadPoolExecutor, as_completed
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
client = OpenAI(api_key=OPENAI_API_KEY) if (OPENAI_API_KEY and OPENAI_API_KEY.startswith("sk-")) else None

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
DATA_JSON_PATH = os.path.join(BASE_DIR, "data.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "data.js")
MD_SUMMARY_PATH = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md")
TXT_SUMMARY_PATH = os.path.join(BASE_DIR, "Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.txt")

def normalize_key(text):
    if not text:
        return ""
    s = re.sub(r'[^\w\s]', '', str(text).lower())
    return re.sub(r'\s+', ' ', s).strip()

def enforce_25_pct_length(options):
    lengths = [len(opt) for opt in options]
    min_len = min(lengths)
    max_len = max(lengths)
    if min_len > 0 and (max_len - min_len) / min_len > 0.25:
        target_len = int(min_len * 1.25)
        fixed_opts = []
        for opt in options:
            if len(opt) > target_len:
                opt = opt[:target_len].rstrip() + "…"
            fixed_opts.append(opt)
        return fixed_opts
    return options

def generate_4_options_with_llm(question, answer):
    if not client:
        return [f"A. {answer}", "B. Phương án B", "C. Phương án C", "D. Phương án D"]
    
    prompt = f"""Bạn là chuyên gia biên soạn đề thi Tin học đầu ra. 
Cho câu hỏi: "{question}"
Đáp án đúng chính xác là: "{answer}"

Hãy sinh 4 lựa chọn A, B, C, D cho câu hỏi này. 
QUY TẮC BẮT BUỘC:
1. 1 trong 4 lựa chọn PHẢI LÀ đáp án đúng chính xác: "{answer}".
2. 3 lựa chọn còn lại là nhiễu hợp lý chuyên môn Tin học.
3. Độ dài số ký tự của cả 4 lựa chọn A, B, C, D KHÔNG ĐƯỢC LỆCH NHAU QUÁ 25% (Độ dài xấp xỉ ngang nhau).

Trả về JSON duy nhất format:
{{
  "options": [
    "A. Nội dung",
    "B. Nội dung",
    "C. Nội dung",
    "D. Nội dung"
  ]
}}
"""
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},
            temperature=0.3
        )
        data = json.loads(response.choices[0].message.content)
        raw_opts = data.get("options", [])
        clean_opts = [re.sub(r'^[A-D][\.\)]\s*', '', opt).strip() for opt in raw_opts]
        balanced = enforce_25_pct_length(clean_opts)
        return [f"{chr(65+i)}. {opt}" for i, opt in enumerate(balanced)]
    except Exception as e:
        return [f"A. {answer}", "B. Lựa chọn B", "C. Lựa chọn C", "D. Lựa chọn D"]

def classify_category(q_line):
    q_lower = q_line.lower()
    if any(w in q_lower for w in ['html', 'css', 'web', 'wordpress', 'url', 'font', 'align', 'border', 'select', 'input']):
        return "web"
    elif any(w in q_lower for w in ['photoshop', 'cmyk', 'rgb', 'layer', 'lasso', 'tool', 'marquee', 'dodge', 'burn', 'gradient', 'stroke', 'inner shadow']):
        return "photoshop"
    elif any(w in q_lower for w in ['gis', 'raster', 'vector', 'dem', 'vĩ tuyến', 'kinh tuyến', 'múi', 'bản đồ', 'overlay', 'buffer', 'arcview']):
        return "gis"
    elif any(w in q_lower for w in ['nông nghiệp', 'nitơ', 'wsn', 'cacbon', 'cây trồng', 'vercon', 'tư vấn nông thôn']):
        return "ict_agri"
    return "web"

def parse_md_file(md_path):
    filename = os.path.basename(md_path)
    with open(md_path, "r", encoding="utf-8") as f:
        text = f.read()

    # Filter out watermarks / comments
    text = re.sub(r'PHOTO MẠNH HÀO[^\n]*', '', text)
    text = re.sub(r'\#+\s*PHOTO[^\n]*', '', text)

    questions_to_llm = []
    questions_ready = []

    # Split by Question headers (Câu \d+ or \d+.)
    blocks = re.split(r'(?:\n|\r\n)(?=(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+))', text, flags=re.IGNORECASE)
    
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }

    for block in blocks:
        block = block.strip()
        # Rule 1: Skip if doesn't match question structure or too short
        if not re.match(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', block, re.IGNORECASE):
            continue
        if len(block) < 10:
            continue

        lines = [l.strip() for l in block.split('\n') if l.strip()]
        if not lines:
            continue

        q_line = lines[0]
        q_line = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line, flags=re.IGNORECASE).strip()
        if len(q_line) < 5:
            continue

        # Extract options A/B/C/D if present
        opts = []
        ans = ""
        
        # Check for inline bold answer e.g. "**Đáp án**"
        bold_match = re.search(r'\*\*(.*?)\*\*', block)
        if bold_match:
            ans = bold_match.group(1).strip()
            # Remove bold answer from question line if it was part of it
            q_line = re.sub(r'\*\*(.*?)\*\*', '', q_line).strip()

        for line in lines[1:]:
            if line.startswith('- '):
                line = line[2:].strip()
            if re.match(r'^([A-D][\.\)]|[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7])', line, re.IGNORECASE):
                cleaned_opt = re.sub(r'^[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7]\s*', '', line).strip()
                opts.append(cleaned_opt)
            if re.search(r'(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line, flags=re.IGNORECASE):
                m = re.search(r'(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line, flags=re.IGNORECASE)
                if not ans:
                    ans = m.group(2).strip()

        cat = classify_category(q_line)

        # Rule 2: Question + Answer only (No 4 options) -> Send to LLM to generate 4 options A/B/C/D
        if len(opts) < 2 and ans:
            questions_to_llm.append({
                "question": q_line,
                "answer": ans,
                "category": cat,
                "category_title": cat_titles.get(cat, "KIẾN THỨC MỚI")
            })

        # Rule 3: Question + 4 Options -> Deploy directly as multiple choice question
        elif len(opts) >= 2:
            questions_ready.append({
                "question": q_line,
                "answer": ans if ans else opts[0],
                "options": opts[:4],
                "type": "multiple_choice",
                "category": cat,
                "category_title": cat_titles.get(cat, "KIẾN THỨC MỚI"),
                "explanation": f"Bản chất kỹ thuật của câu hỏi: {q_line}",
                "memory_hook": f"💡 Ghi nhớ từ khóa: {q_line[:30]}..."
            })

    return questions_to_llm, questions_ready

def main():
    print("🔄 Bắt đầu nạp và xử lý toàn bộ các file Markdown trong data/*.md...")
    
    md_files = glob.glob(os.path.join(DATA_DIR, "*.md"))
    # Exclude generated summary file if present
    md_files = [f for f in md_files if not os.path.basename(f).startswith("Ly_Thuyet")]

    all_to_llm = []
    all_ready = []

    for md_path in md_files:
        fname = os.path.basename(md_path)
        to_llm, ready = parse_md_file(md_path)
        print(f"📖 {fname}: {len(ready)} câu trắc nghiệm có sẵn, {len(to_llm)} câu cần sinh 4 đáp án")
        all_to_llm.extend(to_llm)
        all_ready.extend(ready)

    print(f"\n⚡ Đang sinh 4 lựa chọn A/B/C/D (Khống chế độ dài lệch ≤25%) cho {len(all_to_llm)} câu thiếu đáp án...")

    def process_llm_item(item):
        opts = generate_4_options_with_llm(item["question"], item["answer"])
        return {
            "question": item["question"],
            "answer": item["answer"],
            "options": opts,
            "type": "multiple_choice",
            "category": item["category"],
            "category_title": item["category_title"],
            "explanation": f"Bản chất kỹ thuật của câu hỏi: {item['question']}",
            "memory_hook": f"💡 Ghi nhớ từ khóa: {item['question'][:30]}..."
        }

    generated_from_llm = []
    if all_to_llm:
        with ThreadPoolExecutor(max_workers=10) as executor:
            futures = [executor.submit(process_llm_item, item) for item in all_to_llm]
            for future in as_completed(futures):
                res = future.result()
                generated_from_llm.append(res)
                print(f"  ✓ Sinh xong 4 đáp án cho: {res['question'][:35]}...")

    # Combine ready questions + LLM generated questions
    all_questions = all_ready + generated_from_llm
    
    # Deduplicate by normalized question text
    seen_keys = set()
    final_data = []
    
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }

    for item in all_questions:
        q_text = item.get("question", "").strip()
        if not q_text:
            continue
        key = normalize_key(q_text)
        if key in seen_keys:
            continue
        seen_keys.add(key)
        
        cat = item.get("category", "web")
        final_data.append({
            "id": len(final_data) + 1,
            "category": cat,
            "category_title": cat_titles.get(cat, "KIẾN THỨC MỚI"),
            "question": q_text,
            "answer": item.get("answer", "Đang cập nhật"),
            "options": item.get("options", []),
            "type": "multiple_choice",
            "explanation": item.get("explanation", f"Bản chất kỹ thuật của {q_text[:30]}..."),
            "memory_hook": item.get("memory_hook", f"💡 Mẹo nhớ: {q_text[:30]}...")
        })

    print(f"\n✅ ĐÃ HOÀN THÀNH CHUẨN HÓA TOÀN BỘ: {len(final_data)} CÂU TRẮC NGHIỆM TẠO THÀNH HỆ THỐNG!")

    # Save to data.json and data.js
    with open(DATA_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(final_data, f, ensure_ascii=False, indent=2)

    with open(DATA_JS_PATH, 'w', encoding='utf-8') as f:
        f.write("const KNOWLEDGE_DATA = " + json.dumps(final_data, ensure_ascii=False, indent=2) + ";")

    # Generate Summary Markdown and TXT files
    md_summary = "# TÀI LIỆU LÝ THUYẾT TỔNG HỢP ÔN THI TIN HỌC ĐẦU RA\n"
    md_summary += f"*Ngày cập nhật: {datetime.datetime.now().strftime('%d/%m/%Y')} | Tổng số câu: {len(final_data)}*\n\n---\n\n"
    
    for cat_key, cat_title in cat_titles.items():
        cat_qs = [q for q in final_data if q.get("category") == cat_key]
        if not cat_qs:
            continue
        md_summary += f"## CHỦ ĐỀ: {cat_title}\n\n"
        for q in cat_qs:
            md_summary += f"### Câu {q['id']}: {q['question']}\n"
            md_summary += f"- **Đáp án chuẩn**: `{q['answer']}`\n"
            if q['options']:
                md_summary += f"- **Các lựa chọn**: {', '.join(q['options'])}\n"
            md_summary += f"- **Giải thích bản chất**: {q.get('explanation', '')}\n"
            md_summary += f"- **Mẹo nhớ**: {q.get('memory_hook', '')}\n\n"
        md_summary += "---\n\n"

    with open(MD_SUMMARY_PATH, 'w', encoding='utf-8') as f:
        f.write(md_summary)

    with open(TXT_SUMMARY_PATH, 'w', encoding='utf-8') as f:
        f.write(md_summary)

    print("🎉 Đã lưu thành công dữ liệu mới vào data.json, data.js và các file tóm tắt!")

if __name__ == "__main__":
    main()
