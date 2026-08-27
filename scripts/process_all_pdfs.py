import os
import io
import re
import json
import glob
import datetime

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

def extract_pdf_to_md(pdf_path):
    md_content = ""
    try:
        import pypdf
        reader = pypdf.PdfReader(pdf_path)
        filename = os.path.basename(pdf_path)
        md_content += f"# TÀI LIỆU TRÍCH XUẤT TỪ FILE: {filename}\n\n"
        
        for i, page in enumerate(reader.pages):
            text = page.extract_text() or ""
            md_content += f"<!-- PAGE {i+1} -->\n"
            lines = text.split('\n')
            for line in lines:
                l = line.strip()
                if not l:
                    continue
                if re.match(r'^(?i)(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', l):
                    md_content += f"\n### {l}\n"
                elif re.match(r'^([A-D][\.\)]|[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7])', l):
                    md_content += f"- {l}\n"
                else:
                    md_content += f"{l}\n"
            md_content += "\n"
    except Exception as e:
        print(f"Error reading {pdf_path}: {e}")
    return md_content

def parse_md_into_questions(md_text, default_cat="web"):
    questions = []
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }

    blocks = re.split(r'(?i)(?=###\s*Câu\s*\d+[:.]|###\s*\d+[\.\)]\s+)', md_text)
    for block in blocks:
        block = block.strip()
        if len(block) < 15:
            continue
        
        lines = [l.strip() for l in block.split('\n') if l.strip()]
        if not lines:
            continue
        
        q_line = lines[0]
        q_line = re.sub(r'^(###\s*|\#+\s*)', '', q_line).strip()
        q_line = re.sub(r'^(?i)(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line).strip()
        
        if len(q_line) < 5:
            continue

        opts = []
        ans = "Đang cập nhật"
        for line in lines[1:]:
            if line.startswith('- '):
                line = line[2:].strip()
            if re.match(r'^([A-D][\.\)]|[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7])', line, re.I):
                cleaned_opt = re.sub(r'^[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7]\s*', '', line).strip()
                opts.append(cleaned_opt)
            if re.search(r'(?i)(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line):
                m = re.search(r'(?i)(Đáp án|Đáp án đúng|Key|Đúng)[:.]?\s*([A-D]|.+)', line)
                ans = m.group(2).strip()

        # Classify topic automatically based on keywords
        q_lower = q_line.lower()
        cat = default_cat
        if any(w in q_lower for w in ['html', 'css', 'web', 'wordpress', 'url', 'font', 'align', 'border', 'select', 'input']):
            cat = "web"
        elif any(w in q_lower for w in ['photoshop', 'cmyk', 'rgb', 'layer', 'lasso', 'tool', 'marquee', 'dodge', 'burn', 'gradient', 'stroke', 'inner shadow']):
            cat = "photoshop"
        elif any(w in q_lower for w in ['gis', 'raster', 'vector', 'dem', 'vĩ tuyến', 'kinh tuyến', 'múi', 'bản đồ', 'overlay', 'buffer', 'arcview']):
            cat = "gis"
        elif any(w in q_lower for w in ['nông nghiệp', 'nitơ', 'wsn', 'cacbon', 'cây trồng', 'vercon', 'tư vấn nông thôn']):
            cat = "ict_agri"

        q_type = "multiple_choice" if len(opts) >= 2 else "short_answer"

        questions.append({
            "category": cat,
            "category_title": cat_titles.get(cat, "KIẾN THỨC MỚI"),
            "question": q_line,
            "answer": ans if ans != "Đang cập nhật" else (opts[0] if opts else "Đang cập nhật"),
            "options": opts[:4] if q_type == "multiple_choice" else [],
            "type": q_type,
            "explanation": f"Bản chất kỹ thuật của câu hỏi: {q_line}",
            "memory_hook": f"💡 Ghi nhớ từ khóa: {q_line[:30]}..."
        })

    return questions

def main():
    print("🔄 Bắt đầu tiến trình làm sạch và chuyển đổi dữ liệu...")
    
    # 1. Read existing data.json
    existing_data = []
    if os.path.exists(DATA_JSON_PATH):
        try:
            with open(DATA_JSON_PATH, 'r', encoding='utf-8') as f:
                existing_data = json.load(f)
        except Exception:
            existing_data = []

    # 2. Extract PDF files in data/ directory
    pdf_files = glob.glob(os.path.join(DATA_DIR, "*.pdf"))
    new_extracted_qs = []
    
    for pdf_path in pdf_files:
        filename = os.path.basename(pdf_path)
        md_name = os.path.splitext(filename)[0] + ".md"
        md_path = os.path.join(DATA_DIR, md_name)
        
        print(f"📖 Đang xử lý file: {filename}...")
        md_text = extract_pdf_to_md(pdf_path)
        
        with open(md_path, 'w', encoding='utf-8') as f:
            f.write(md_text)
        print(f"  ➜ Đã xuất file Markdown: data/{md_name}")
        
        parsed = parse_md_into_questions(md_text)
        new_extracted_qs.extend(parsed)

    # 3. Deduplicate and merge
    all_raw = existing_data + new_extracted_qs
    seen_keys = set()
    cleaned_data = []
    
    cat_titles = {
        "web": "🌐 Thiết kế Web & HTML/CSS",
        "photoshop": "🎨 Thiết kế Đồ họa (Photoshop)",
        "gis": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
        "ict_agri": "🌾 ICT trong Nông nghiệp"
    }

    for item in all_raw:
        q_text = item.get("question", "").strip()
        if not q_text:
            continue
        
        key = normalize_key(q_text)
        if key in seen_keys:
            continue
        seen_keys.add(key)
        
        cat = item.get("category", "web")
        opts = item.get("options", [])
        q_type = item.get("type", "multiple_choice" if len(opts) >= 2 else "short_answer")
        
        cleaned_data.append({
            "id": len(cleaned_data) + 1,
            "category": cat,
            "category_title": item.get("category_title", cat_titles.get(cat, "KIẾN THỨC MỚI")),
            "question": q_text,
            "answer": item.get("answer", "Đang cập nhật"),
            "options": opts if q_type == "multiple_choice" else [],
            "type": q_type,
            "explanation": item.get("explanation", f"Bản chất kỹ thuật của {q_text[:30]}..."),
            "memory_hook": item.get("memory_hook", f"💡 Mẹo nhớ: {q_text[:30]}...")
        })

    print(f"✅ Đã làm sạch & lọc trùng thành công: {len(cleaned_data)} câu hỏi chuẩn hóa!")

    # 4. Save to files
    with open(DATA_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=2)

    with open(DATA_JS_PATH, 'w', encoding='utf-8') as f:
        f.write("const KNOWLEDGE_DATA = " + json.dumps(cleaned_data, ensure_ascii=False, indent=2) + ";")

    # Generate Markdown Summary File
    md_summary = "# TÀI LIỆU LÝ THUYẾT TỔNG HỢP ÔN THI TIN HỌC ĐẦU RA\n"
    md_summary += f"*Ngày cập nhật: {datetime.datetime.now().strftime('%d/%m/%Y')} | Tổng số câu: {len(cleaned_data)}*\n\n---\n\n"
    
    for cat_key, cat_title in cat_titles.items():
        cat_qs = [q for q in cleaned_data if q.get("category") == cat_key]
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

    print("🎉 Hoàn tất tự động làm sạch và đồng bộ toàn bộ file dữ liệu!")

if __name__ == "__main__":
    main()
