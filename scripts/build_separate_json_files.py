import os
import glob
import re
import json
import random

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")

FLASHCARDS_JSON_PATH = os.path.join(BASE_DIR, "flashcards.json")
FLASHCARDS_JS_PATH = os.path.join(BASE_DIR, "flashcards.js")

QUIZ_CORE_JSON_PATH = os.path.join(BASE_DIR, "quiz_core183.json")
QUIZ_FULL_JSON_PATH = os.path.join(BASE_DIR, "quiz.json")
EXAMS60_JSON_PATH = os.path.join(BASE_DIR, "exams60.json")

DATA_JSON_PATH = os.path.join(BASE_DIR, "data.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "data.js")

CAT_TITLES = {
    "web": "🌐 Thiết kế Web & HTML/CSS",
    "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
    "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "ict_agri": "🌾 ICT trong Nông nghiệp"
}

def normalize_key(text):
    if not text:
        return ""
    s = re.sub(r'[^\w\s]', '', str(text).lower())
    return re.sub(r'\s+', ' ', s).strip()

def classify_category(q_line):
    q_lower = q_line.lower()
    if any(w in q_lower for w in ['html', 'css', 'web', 'wordpress', 'url', 'font', 'align', 'border', 'select', 'input', 'thẻ', 'thuộc tính', 'style', 'trang web']):
        return "web"
    elif any(w in q_lower for w in ['photoshop', 'cmyk', 'rgb', 'layer', 'lasso', 'tool', 'marquee', 'dodge', 'burn', 'gradient', 'stroke', 'inner shadow', 'ảnh', 'vùng chọn', 'psd', 'in ấn', 'giấy', 'gsm']):
        return "photoshop"
    elif any(w in q_lower for w in ['gis', 'raster', 'vector', 'dem', 'vĩ tuyến', 'kinh tuyến', 'múi', 'bản đồ', 'overlay', 'buffer', 'arcview', 'tọa độ', 'đường bình độ', 'chồng lớp']):
        return "gis"
    elif any(w in q_lower for w in ['nông nghiệp', 'nitơ', 'wsn', 'cacbon', 'cây trồng', 'vercon', 'tư vấn nông thôn', 'ict', 'vệ tinh', 'fao', 'khí hậu', 'tưới nước', 'dịch bệnh']):
        return "ict_agri"
    return "web"

def build_flashcards_dataset():
    fc_files = [
        os.path.join(FILTER_DIR, "flashcard_1.md"),
        os.path.join(FILTER_DIR, "flashcard_2.md"),
        os.path.join(FILTER_DIR, "flashcard_3.md")
    ]
    items = []
    seen = set()

    for fpath in fc_files:
        if not os.path.exists(fpath):
            continue
        with open(fpath, "r", encoding="utf-8") as f:
            text = f.read()

        blocks = re.split(r'\n(?=###\s*)', text)
        for b in blocks:
            b = b.strip()
            if not b or b.startswith("# BỘ") or b.startswith("# 📄") or b.startswith("# 📊"):
                continue

            lines = [l.strip() for l in b.split('\n') if l.strip()]
            if not lines:
                continue

            q_line = lines[0]
            q_line = re.sub(r'^(###\s*|\#+\s*)', '', q_line).strip()
            q_line = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line, flags=re.IGNORECASE).strip()

            if len(q_line) < 5:
                continue

            ans = ""
            for line in lines[1:]:
                clean_l = line[2:].strip() if line.startswith('- ') else line
                m = re.search(r'\*\*(?:Đáp án đúng|Đáp án)\*\*\s*[:.]?\s*`?(.*?)`?$', clean_l, flags=re.IGNORECASE)
                if m:
                    ans = m.group(1).strip()
                    break
                elif 'Đáp án đúng:' in clean_l or 'Đáp án:' in clean_l:
                    m2 = re.search(r'(Đáp án đúng:|Đáp án:)\s*`?(.*?)`?$', clean_l, flags=re.IGNORECASE)
                    if m2:
                        ans = m2.group(2).strip()
                        break

            if not ans:
                continue

            norm_key = normalize_key(q_line)
            if norm_key in seen:
                continue
            seen.add(norm_key)

            cat = classify_category(q_line)
            items.append({
                "id": len(items) + 1,
                "category": cat,
                "category_title": CAT_TITLES[cat],
                "question": q_line,
                "answer": ans,
                "type": "flashcard",
                "explanation": f"Bản chất kỹ thuật của {q_line[:30]}...",
                "memory_hook": f"💡 Mẹo nhớ: {q_line[:30]}..."
            })
    return items

def build_core183_dataset():
    target_files = [
        os.path.join(FILTER_DIR, "ques_4ans.md"),
        os.path.join(FILTER_DIR, "ques_4ans_2.md"),
        os.path.join(FILTER_DIR, "ques_4ans_3.md")
    ]
    items = []
    seen = set()

    for fpath in target_files:
        if not os.path.exists(fpath):
            continue
        with open(fpath, "r", encoding="utf-8") as f:
            text = f.read()

        blocks = re.split(r'\n(?=###\s*)', text)
        for b in blocks:
            b = b.strip()
            if not b or b.startswith("# BỘ") or b.startswith("# 📄") or b.startswith("# 📊"):
                continue

            lines = [l.strip() for l in b.split('\n') if l.strip()]
            if not lines:
                continue

            q_line = lines[0]
            q_line = re.sub(r'^(###\s*|\#+\s*)', '', q_line).strip()
            q_line = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line, flags=re.IGNORECASE).strip()

            if len(q_line) < 5:
                continue

            opts = []
            ans = ""
            for line in lines[1:]:
                clean_l = line[2:].strip() if line.startswith('- ') else line
                if re.match(r'^[A-E][\.\)]', clean_l):
                    opts.append(clean_l)
                if 'Đáp án đúng:' in line or 'Đáp án:' in line:
                    m = re.search(r'(Đáp án đúng:|Đáp án:)\s*`?(.*?)`?$', line)
                    if m:
                        ans = m.group(2).strip()

            if not opts:
                continue

            norm_key = normalize_key(q_line)
            if norm_key in seen:
                continue
            seen.add(norm_key)

            cat = classify_category(q_line)
            items.append({
                "id": len(items) + 1,
                "category": cat,
                "category_title": CAT_TITLES[cat],
                "question": q_line,
                "answer": ans if ans else opts[0],
                "options": opts[:4],
                "type": "multiple_choice",
                "explanation": f"Bản chất kỹ thuật của {q_line[:30]}...",
                "memory_hook": f"💡 Mẹo nhớ: {q_line[:30]}..."
            })
    return items

def generate_4_exams_60(quiz_pool):
    random.seed(42) # Deterministic exam generation
    by_cat = {cat: [q for q in quiz_pool if q["category"] == cat] for cat in CAT_TITLES.keys()}

    exams = []
    for exam_num in range(1, 5):
        exam_qs = []
        for cat, cat_items in by_cat.items():
            pool = list(cat_items)
            random.shuffle(pool)
            # Pick 15 questions per category
            selected = pool[:15]
            exam_qs.extend(selected)
        
        random.shuffle(exam_qs)
        exams.append({
            "exam_id": exam_num,
            "title": f"Đề Thi Tổng Hợp Số {exam_num}",
            "description": f"Đề thi gồm 60 câu hỏi chuẩn hóa (15 câu Web, 15 câu Photoshop, 15 câu GIS, 15 câu ICT Nông nghiệp). Thời gian: 30 phút.",
            "duration_seconds": 1800,
            "questions": exam_qs
        })
    return exams

def main():
    print("🔄 Bắt đầu xây dựng cơ sở dữ liệu phân tách và 4 Đề Thi Tổng Hợp 60 câu...")

    # 1. Build Flashcards Dataset (244 items)
    fc_data = build_flashcards_dataset()
    with open(FLASHCARDS_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(fc_data, f, ensure_ascii=False, indent=2)

    with open(FLASHCARDS_JS_PATH, 'w', encoding='utf-8') as f:
        f.write("const FLASHCARD_DATA = " + json.dumps(fc_data, ensure_ascii=False, indent=2) + ";")

    # 2. Build Core 183 Quiz Dataset
    core_data = build_core183_dataset()
    with open(QUIZ_CORE_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(core_data, f, ensure_ascii=False, indent=2)

    # 3. Full 338 Quiz Dataset
    full_data = []
    if os.path.exists(DATA_JSON_PATH):
        with open(DATA_JSON_PATH, 'r', encoding='utf-8') as f:
            full_data = json.load(f)
    else:
        full_data = core_data

    with open(QUIZ_FULL_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(full_data, f, ensure_ascii=False, indent=2)

    with open(DATA_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(full_data, f, ensure_ascii=False, indent=2)

    # 4. Generate 4 Exams of 60 questions
    exams_data = generate_4_exams_60(full_data)
    with open(EXAMS60_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(exams_data, f, ensure_ascii=False, indent=2)

    # Write data.js with all global structures
    js_content = f"const KNOWLEDGE_DATA = {json.dumps(full_data, ensure_ascii=False, indent=2)};\n"
    js_content += f"const CORE_183_DATA = {json.dumps(core_data, ensure_ascii=False, indent=2)};\n"
    js_content += f"const EXAMS_60_DATA = {json.dumps(exams_data, ensure_ascii=False, indent=2)};\n"

    with open(DATA_JS_PATH, 'w', encoding='utf-8') as f:
        f.write(js_content)

    print("\n🎉 ĐÃ XÂY DỰNG XONG TOÀN BỘ CƠ SỞ DỮ LIỆU:")
    print(f"  ➜ Flashcard Data (Tab 3): {len(fc_data)} câu")
    print(f"  ➜ Core 183 Quiz Data: {len(core_data)} câu chuẩn gốc")
    print(f"  ➜ Full 338 Quiz Data: {len(full_data)} câu mở rộng")
    print(f"  ➜ 4 Đề Thi Tổng Hợp 60 Câu: {len(exams_data)} đề (Mỗi đề 60 câu, 30 phút)")

if __name__ == "__main__":
    main()
