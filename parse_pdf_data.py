import pypdf
import re
import json
import os

def clean_text(text):
    if not text:
        return ""
    # Strip arrows, bullet characters, leading colons
    text = re.sub(r'^[\=>:\.\-\s]+', '', text)
    text = re.sub(r'[\=>]+', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def classify_topic(text):
    text_lower = text.lower()
    
    # Web & HTML/CSS/Wordpress
    web_keywords = ['css', 'html', 'tag', 'thẻ', 'wordpress', 'web', 'p{', 'style', 'input', 'select', 'table', 'align', 'external style', 'inline', 'php', 'dấu chấm phẩy', 'url', 'href', 'src', 'browser']
    if any(k in text_lower for k in web_keywords):
        return 'web', '🌐 Thiết kế Web & HTML/CSS'
        
    # Photoshop CS6 & Graphic Design
    ps_keywords = ['photoshop', 'ps6', 'layer', 'phím tắt', 'lasso', 'ruler', 'cửa sổ history', 'chế độ màu', 'rgb', 'cmyk', 'vùng chọn', 'tolerance', 'negative space', 'william morris', 'glitch', 'thiết kế đồ họa', 'in ấn', 'hiển thị trên các thiết bị', 'tổ hợp phím']
    if any(k in text_lower for k in ps_keywords):
        return 'photoshop', '🎨 Thiết kế Đồ họa (Photoshop)'
        
    # GIS & Spatial Data
    gis_keywords = ['gis', 'vùng ô nhiễm', 'thửa đất', 'mô hình dữ liệu', 'vector', 'raster', 'dem', 'chồng xếp', 'tỉ lệ bản đồ', 'bán kính', 'đường đi ngắn nhất', 'tuyến đường', 'bản đồ', 'truy vấn', 'polyline', 'địa lý', 'không gian', 'lớp đối tượng']
    if any(k in text_lower for k in gis_keywords):
        return 'gis', '🗺️ Hệ thống Thông tin Địa lý (GIS)'
        
    # ICT in Agriculture
    ict_keywords = ['nông nghiệp', 'nông thôn', 'cacbon', 'đất', 'phân bón', 'thuốc trừ sâu', 'nitơ', 'cảm biến', 'wsn', 'vercon', 'rủi ro', 'bảo hiểm nông nghiệp', 'tư vấn', 'trồng trọt', 'nghiên cứu', 'vệ tinh', 'gps', 'world bank']
    if any(k in text_lower for k in ict_keywords):
        return 'ict_agri', '🌾 ICT trong Nông nghiệp'
        
    return 'web', '🌐 Thiết kế Web & HTML/CSS'

def generate_explanation_and_hook(q_text, a_text, category):
    q_lower = q_text.lower()
    a_lower = a_text.lower()
    
    if 'history' in q_lower:
        return ("Cửa sổ History trong Photoshop CS6 lưu giữ tối đa 20 thao tác gần nhất mặc định để người dùng có thể Undo/Back lại khi cần.", 
                "💡 Mẹo nhớ: History = Lịch sử PS6 mặc định lưu 20 bước gần nhất.")
    elif 'cmyk' in q_lower or ('in ấn' in q_lower and 'màu' in q_lower):
        return ("CMYK (Cyan, Magenta, Yellow, Key/Black) là hệ màu trừ chuyên dành cho in ấn vật lý (báo, tạp chí, bao bì).",
                "💡 Mẹo nhớ: In ấn dùng CMYK (K là màu Đen - Black). Màn hình dùng RGB.")
    elif 'rgb' in q_lower or ('hiển thị' in q_lower and 'thiết bị' in q_lower):
        return ("RGB (Red, Green, Blue) là hệ màu cộng dùng cho màn hình điện tử (điện thoại, máy tính, TV).",
                "💡 Mẹo nhớ: Thiết bị điện tử / Màn hình = RGB (Đỏ, Xanh lá, Xanh dương).")
    elif 'ctrl+shift+i' in q_lower or 'nghịch đảo' in q_lower:
        return ("Tổ hợp phím Ctrl + Shift + I trong Photoshop dùng để nghịch đảo vùng chọn (Invert Selection).",
                "💡 Mẹo nhớ: Shift + I = Invert = Nghịch đảo vùng chọn.")
    elif 'lasso' in q_lower:
        return ("Lasso Tool (phím L) là công cụ tạo vùng chọn tự do bằng cách vẽ nét quanh đối tượng.",
                "💡 Mẹo nhớ: Lasso = Quăng thòng lọng vẽ vùng chọn tự do (Phím L).")
    elif 'display' in q_lower or 'không được hiển thị' in q_lower:
        return ("Trong CSS, `display: none` ẩn hoàn toàn phần tử khỏi giao diện web. (`display: block` biến phần tử thành khối).",
                "💡 Mẹo nhớ: display: none = Ẩn hẳn. display: block = Hiện dạng khối.")
    elif 'font-weigh' in q_lower or 'in đậm' in q_lower:
        return ("Thuộc tính CSS `font-weight: bold` làm chữ in đậm.",
                "💡 Mẹo nhớ: weight = độ dày/nặng của chữ -> bold = in đậm.")
    elif 'text-transform' in q_lower or 'viết hoa' in q_lower:
        return ("`text-transform: uppercase` viết hoa toàn bộ, `capitalize` viết hoa chữ cái đầu mỗi từ.",
                "💡 Mẹo nhớ: transform = biến đổi chữ (uppercase/capitalize/lowercase).")
    elif 'vector' in q_lower and 'raster' in q_lower:
        return ("Mô hình Vector biểu diễn đối tượng bằng Điểm, Đường, Vùng. Raster biểu diễn bằng Ma trận Ô lưới (Pixel/Grid).",
                "💡 Mẹo nhớ: Vector = Nối điểm/đường nét sắc mịn. Raster = Ma trận ô lưới (tốn dung lượng).")
    elif 'dem' in q_lower:
        return ("DEM (Digital Elevation Model) là mô hình cao độ số biểu diễn dạng Raster trong đó mỗi ô chứa giá trị độ cao.",
                "💡 Mẹo nhớ: DEM = Độ cao địa hình biểu diễn dạng Raster ô lưới.")
    elif 'nitơ' in q_lower or 'nito' in q_lower:
        return ("Cảm biến Nitơ đo độ hấp thụ ánh sáng của lá cây để xác định nhu cầu phân bón, tránh thừa hoặc thiếu phân.",
                "💡 Mẹo nhớ: Cảm biến Nitơ = Quản lý phân bón chuẩn xác cho cây.")
    elif 'wsn' in q_lower:
        return ("WSN (Wireless Sensor Network) là mạng gồm các thiết bị cảm biến nhỏ thu thập dữ liệu môi trường (nhiệt độ, độ ẩm).",
                "💡 Mẹo nhớ: WSN = Mạng cảm biến không dây thu thập dữ liệu nông nghiệp.")
    elif 'chồng xếp' in q_lower or 'overlay' in q_lower:
        return ("Kỹ thuật chồng xếp (Overlay) trong GIS kết hợp nhiều lớp bản đồ (như ô nhiễm + thửa đất) để phân tích đối tượng giao nhau.",
                "💡 Mẹo nhớ: Chồng xếp (Overlay) = Đặt đè các lớp bản đồ lên nhau để lọc dữ liệu thỏa mãn điều kiện.")
    elif 'tỉ lệ bản đồ' in q_lower or '1:1000' in q_lower:
        return ("Tỉ lệ bản đồ thể hiện mức độ thu nhỏ giữa bản đồ và thực địa. Mẫu số càng lớn thì bản đồ hiển thị vùng rộng hơn nhưng chi tiết nhỏ lại.",
                "💡 Mẹo nhớ: Tỉ lệ 1:100.000 thu nhỏ hơn tỉ lệ 1:1.000.")
    elif 'wordpress' in q_lower:
        return ("WordPress là mã nguồn mở quản trị nội dung (CMS) phổ biến nhất thế giới, được lập trình bằng ngôn ngữ PHP.",
                "💡 Mẹo nhớ: WordPress = Ngôn ngữ PHP + Cơ sở dữ liệu MySQL.")
    else:
        return (f"Đáp án chuẩn: {a_text}. Đây là kiến thức trọng tâm cần ghi nhớ.",
                f"💡 Mẹo nhớ: Nhớ từ khóa chính: '{a_text[:35]}...'")

def build_distractors(answer, all_answers, category):
    distractors = []
    same_cat_answers = [a for a in all_answers if a != answer and len(a) > 2]
    
    category_defaults = {
        'web': ["display: inline", "font-style: italic", "<div align='center'>", "text-decoration: underline"],
        'photoshop': ["Ctrl + Alt + Z", "RGB 16-bit", "Lasso tool (Polygonal)", "Tối đa 50 thao tác"],
        'gis': ["Mô hình mạng lưới Nodal", "Phân tích Buffer 5km", "Phương pháp nội suy Spline", "Truy vấn thuộc tính SQL"],
        'ict_agri': ["Hệ thống tưới tự động rãnh", "Công nghệ RFID định vị trâu bò", "Dịch vụ tư vấn cố định", "Rủi ro công nghệ"]
    }
    
    import random
    random.seed(len(answer) + ord(answer[0]) if answer else 42)
    
    pool = [a for a in same_cat_answers if a.lower() != answer.lower()]
    random.shuffle(pool)
    
    for p in pool:
        if p not in distractors and len(distractors) < 3:
            distractors.append(p)
            
    defaults = category_defaults.get(category, ["Phương án A", "Phương án B", "Phương án C"])
    for d in defaults:
        if d != answer and d not in distractors and len(distractors) < 3:
            distractors.append(d)
            
    options = [answer] + distractors[:3]
    random.shuffle(options)
    return options

def parse_all():
    r1 = pypdf.PdfReader('Tin đầu ra (trắc nghiệm tóm tắt 5 đề có đáp án).pdf')
    r2 = pypdf.PdfReader('tin đầu ra (trắc nghiệm tổng hợp).pdf')

    t1 = '\n'.join([p.extract_text() for p in r1.pages])
    t2 = '\n'.join([p.extract_text() for p in r2.pages])

    raw_items = []

    # Parse T1 items
    lines1 = t1.split('\n')
    i = 0
    while i < len(lines1):
        line = lines1[i].strip()
        q_match = re.match(r'^(câu\s*\d+[\:\.]?\s*)(.+)', line, re.IGNORECASE)
        if q_match:
            q_text = q_match.group(2).strip()
            a_text = ""
            j = i + 1
            while j < len(lines1) and j < i + 4:
                nxt = lines1[j].strip()
                if '' in nxt or '' in nxt or '=>' in nxt or nxt.startswith('C :') or nxt.startswith('D:'):
                    a_text = re.sub(r'^[\=>C\s\:\D]+', '', nxt).strip()
                    if not a_text:
                        a_text = nxt
                    break
                elif re.match(r'^(câu\s*\d+)', nxt, re.IGNORECASE):
                    break
                j += 1
            if q_text and a_text:
                raw_items.append((clean_text(q_text), clean_text(a_text)))
            i = j
        else:
            i += 1

    # Parse T2 items
    lines2 = t2.split('\n')
    for line in lines2:
        line = line.strip()
        m = re.match(r'^\d+[\.\:]\s*(.+)', line)
        if m:
            content = m.group(1).strip()
            if ':' in content:
                parts = content.split(':', 1)
                q_text = parts[0].strip()
                a_text = parts[1].strip()
                if len(q_text) > 10 and len(a_text) > 1:
                    raw_items.append((clean_text(q_text), clean_text(a_text)))

    seen_q = set()
    cleaned_items = []
    for q, a in raw_items:
        norm_q = re.sub(r'\s+', ' ', q.lower()).strip()
        if norm_q not in seen_q and len(q) >= 8 and len(a) >= 1:
            seen_q.add(norm_q)
            cleaned_items.append((q, a))

    print(f'Extracted {len(cleaned_items)} unique questions!')

    all_answers = [a for _, a in cleaned_items]

    dataset = []
    topic_counts = {}

    for idx, (q, a) in enumerate(cleaned_items, 1):
        cat_code, cat_title = classify_topic(q + " " + a)
        exp, hook = generate_explanation_and_hook(q, a, cat_code)
        opts = build_distractors(a, all_answers, cat_code)
        
        topic_counts[cat_title] = topic_counts.get(cat_title, 0) + 1
        
        dataset.append({
            "id": idx,
            "question": q,
            "answer": a,
            "options": opts,
            "category": cat_code,
            "category_title": cat_title,
            "explanation": exp,
            "memory_hook": hook
        })

    print("Topic breakdown:")
    for k, v in topic_counts.items():
        print(f"  - {k}: {v} câu")

    with open('data.json', 'w', encoding='utf-8') as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)

    with open('data.js', 'w', encoding='utf-8') as f:
        f.write("const KNOWLEDGE_DATA = " + json.dumps(dataset, ensure_ascii=False, indent=2) + ";\n")

    print("Successfully saved cleaned data.json and data.js!")

if __name__ == '__main__':
    parse_all()
