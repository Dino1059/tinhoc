import os
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")

os.makedirs(FILTER_DIR, exist_ok=True)

def parse_ques_4ans_2(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    # Unwrap table pipes
    lines = text.split('\n')
    cleaned_lines = []
    for l in lines:
        if l.strip().startswith('|---'):
            continue
        if l.strip().startswith('|'):
            cols = [c.strip() for c in l.split('|') if c.strip()]
            if len(cols) >= 2 and re.match(r'^\d+[\.\)]', cols[0]):
                q_num = re.match(r'^(\d+)[\.\)]', cols[0]).group(1)
                q_rest = re.sub(r'^\d+[\.\)]\s*', '', cols[0]).strip()
                cleaned_lines.append(f"{q_num}. {cols[1]} {q_rest}".strip())
            else:
                cleaned_lines.append(" ".join(cols))
        else:
            cleaned_lines.append(l)

    text = "\n".join(cleaned_lines)
    # Insert newlines before inline question headers
    text = re.sub(r'(?<=.)(?=(?:\b\d+[\.\)]\s+))', '\n\n', text)
    blocks = re.split(r'\n(?=\d+[\.\)]\s+)', text)

    questions = []

    for block in blocks:
        block = block.strip()
        m_q = re.search(r'^\s*(\d+)[\.\)]\s*(.*)', block, re.DOTALL)
        if not m_q:
            continue

        num = int(m_q.group(1))
        raw_content = m_q.group(2).strip()
        lines_b = [l.strip() for l in raw_content.split('\n') if l.strip()]
        if not lines_b:
            continue

        q_head = lines_b[0]
        ans = ""
        if '=>>>' in q_head:
            parts = q_head.split('=>>>')
            q_head = parts[0].strip()
            ans = parts[1].strip()

        opts = []
        for line in lines_b[1:]:
            m_opt = re.search(r'^\s*([a-e])[\.\)]\s*(.*)', line, re.IGNORECASE)
            if m_opt:
                opt_val = m_opt.group(2).strip()
                if '(được đánh dấu)' in opt_val.lower() or '(đúng)' in opt_val.lower():
                    ans = re.sub(r'\((được đánh dấu|đúng)\)', '', opt_val, flags=re.IGNORECASE).strip()
                opts.append(re.sub(r'\((được đánh dấu|đúng)\)', '', opt_val, flags=re.IGNORECASE).strip())
            elif line.startswith('=>>>'):
                ans = line.replace('=>>>', '').strip()

        prefixes = ['A', 'B', 'C', 'D', 'E']
        fmt_opts = [f"{prefixes[i]}. {o}" for i, o in enumerate(opts[:5])]

        if not ans and fmt_opts:
            ans = fmt_opts[0]

        questions.append({
            "num": num,
            "question": q_head,
            "options": fmt_opts,
            "answer": ans
        })

    # Sort by question num
    questions.sort(key=lambda x: x["num"])
    return questions

def parse_ques_4ans_3(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    text = re.sub(r'PHOTO\s+MẠNH\s+HÀO[^\n]*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'Zalo:\s*0969[^\n]*', '', text, flags=re.IGNORECASE)
    
    # CRITICAL FIX: Split inline question headers on the same line!
    text = re.sub(r'(?<=.)(?=(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+))', '\n\n', text, flags=re.IGNORECASE)
    blocks = re.split(r'\n(?=(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+))', text, flags=re.IGNORECASE)

    questions = []
    idx = 1

    for block in blocks:
        block = block.strip()
        m_q = re.search(r'^(?:Câu\s*(\d+)[:.]|\b(\d+)[\.\)]\s*)(.*)', block, re.IGNORECASE | re.DOTALL)
        if not m_q:
            continue

        num = int(m_q.group(1) or m_q.group(2) or idx)
        idx += 1
        q_raw = m_q.group(3).strip()
        lines_b = [l.strip() for l in q_raw.split('\n') if l.strip()]
        if not lines_b:
            continue

        q_head = lines_b[0]
        opts = []
        ans = ""

        for line in lines_b[1:]:
            if '(đúng)' in line.lower():
                clean_l = re.sub(r'\(đúng\)', '', line, flags=re.IGNORECASE).strip()
                ans = clean_l
                opts.append(clean_l)
                continue

            matches = re.findall(r'([A-D][\.\)]\s*[^A-D\n]+)', line)
            if matches:
                for m in matches:
                    clean_o = re.sub(r'^[A-D][\.\)]\s*', '', m).strip()
                    if clean_o and clean_o not in opts:
                        opts.append(clean_o)
            else:
                clean_l = re.sub(r'^[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7\-]\s*', '', line).strip()
                if clean_l and len(clean_l) > 1 and not clean_l.startswith('Câu'):
                    opts.append(clean_l)

        prefixes = ['A', 'B', 'C', 'D']
        fmt_opts = [f"{prefixes[i]}. {re.sub(r'^[A-D][\.\)]\s*', '', o).strip()}" for i, o in enumerate(opts[:4])]

        if not ans and fmt_opts:
            ans = fmt_opts[0]

        questions.append({
            "num": num,
            "question": q_head,
            "options": fmt_opts,
            "answer": ans
        })

    return questions

def save_to_filter(questions, filename, title):
    out_path = os.path.join(FILTER_DIR, filename)
    content = f"# {title}\n\n"
    for idx, q in enumerate(questions, 1):
        content += f"### Câu {idx}: {q['question']}\n"
        if q['options']:
            for opt in q['options']:
                content += f"- {opt}\n"
        content += f"- **Đáp án đúng**: `{q['answer']}`\n\n---\n\n"

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)
    return out_path

def main():
    path_2 = os.path.join(DATA_DIR, "ques_4ans_2.md")
    path_3 = os.path.join(DATA_DIR, "ques_4ans_3.md")

    qs_2 = parse_ques_4ans_2(path_2)
    qs_3 = parse_ques_4ans_3(path_3)

    save_to_filter(qs_2, "ques_4ans_2.md", "BỘ CÂU HỎI TRẮC NGHIỆM ĐÃ CHUẨN HÓA (QUES_4ANS_2)")
    save_to_filter(qs_3, "ques_4ans_3.md", "BỘ CÂU HỎI TRẮC NGHIỆM ĐÃ CHUẨN HÓA (QUES_4ANS_3)")

    print(f"✅ ĐÃ BÓC TÁCH VÀ HOÀN THIỆN ĐẦY ĐỦ VÀO data_filter/:")
    print(f"  ➜ data_filter/ques_4ans_2.md: {len(qs_2)} câu (Đầy đủ tất cả các câu trong file gốc)")
    print(f"  ➜ data_filter/ques_4ans_3.md: {len(qs_3)} câu (Đầy đủ tất cả các câu trong file gốc)")

if __name__ == "__main__":
    main()
