import os
import glob
import re
import json

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")

FLASHCARDS_JSON_PATH = os.path.join(BASE_DIR, "flashcards.json")
FLASHCARDS_JS_PATH = os.path.join(BASE_DIR, "flashcards.js")
QUIZ_JSON_PATH = os.path.join(BASE_DIR, "quiz.json")
DATA_JSON_PATH = os.path.join(BASE_DIR, "data.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "data.js")

CAT_TITLES = {
    "web": "🌐 Thiết kế Web & HTML/CSS",
    "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
    "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "ict_agri": "🌾 ICT trong Nông nghiệp"
}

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

            norm_key = re.sub(r'[^\w\s]', '', q_line.lower()).strip()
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

def main():
    print("🔄 Bắt đầu phân tách dữ liệu Flashcard và dữ liệu Thi trắc nghiệm thành 2 file JSON riêng biệt...")

    # 1. Build Flashcards Dataset
    flashcards_data = build_flashcards_dataset()
    print(f"✅ [1/2] Đã trích xuất xong dữ liệu Flashcard riêng biệt: {len(flashcards_data)} câu")

    with open(FLASHCARDS_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(flashcards_data, f, ensure_ascii=False, indent=2)

    with open(FLASHCARDS_JS_PATH, 'w', encoding='utf-8') as f:
        f.write("const FLASHCARD_DATA = " + json.dumps(flashcards_data, ensure_ascii=False, indent=2) + ";")

    # 2. Build Quiz Dataset (Read from existing data.json or generate from data_filter/*.md)
    quiz_data = []
    if os.path.exists(DATA_JSON_PATH):
        with open(DATA_JSON_PATH, 'r', encoding='utf-8') as f:
            quiz_data = json.load(f)

    print(f"✅ [2/2] Đã trích xuất xong dữ liệu Trắc nghiệm riêng biệt: {len(quiz_data)} câu")

    with open(QUIZ_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(quiz_data, f, ensure_ascii=False, indent=2)

    print("\n📁 KẾT QUẢ PHÂN TÁCH DỮ LIỆU THÀNH TỆP JSON RIÊNG BIỆT:")
    print(f"  ➜ Flashcard (Dành riêng cho Tab 3): flashcards.json & flashcards.js ({len(flashcards_data)} câu)")
    print(f"  ➜ Trắc nghiệm (Dành riêng cho Tab 4 & Tab 1): quiz.json & data.json / data.js ({len(quiz_data)} câu)")

if __name__ == "__main__":
    main()
