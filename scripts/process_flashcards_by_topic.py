import os
import glob
import re
import json

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")
OUT_CLASSIFIED_PATH = os.path.join(FILTER_DIR, "flashcards_classified.md")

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

def main():
    fc_files = [
        os.path.join(FILTER_DIR, "flashcard_1.md"),
        os.path.join(FILTER_DIR, "flashcard_2.md"),
        os.path.join(FILTER_DIR, "flashcard_3.md")
    ]

    all_items = []
    seen = set()

    for fpath in fc_files:
        if not os.path.exists(fpath):
            continue
        fname = os.path.basename(fpath)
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
            all_items.append({
                "question": q_line,
                "answer": ans,
                "category": cat,
                "category_title": CAT_TITLES[cat],
                "source_file": fname
            })

    print(f"✅ Đã trích xuất & khử trùng lặp {len(all_items)} câu từ 3 file Flashcard.")

    grouped = {cat: [] for cat in CAT_TITLES.keys()}
    for item in all_items:
        grouped[item["category"]].append(item)

    content = "# 📚 BỘ FLASHCARD ĐÃ TỔNG HỢP VÀ PHÂN LOẠI THEO CHỦ ĐỀ\n\n"
    content += f"*Tổng số thẻ ghi nhớ đã làm sạch và phân loại: {len(all_items)} câu*\n\n---\n\n"

    for cat, title in CAT_TITLES.items():
        cat_items = grouped[cat]
        content += f"## {title} ({len(cat_items)} câu)\n\n"
        for idx, item in enumerate(cat_items, 1):
            content += f"### Câu {idx}: {item['question']}\n"
            content += f"- **Chủ đề**: `{item['category_title']}`\n"
            content += f"- **Đáp án đúng**: `{item['answer']}`\n\n---\n\n"

    with open(OUT_CLASSIFIED_PATH, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"📁 Đã tạo tệp phân loại chi tiết tại: data_filter/flashcards_classified.md")
    for cat, title in CAT_TITLES.items():
        print(f"  ➜ {title}: {len(grouped[cat])} câu")

if __name__ == "__main__":
    main()
