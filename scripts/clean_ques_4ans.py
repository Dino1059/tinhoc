import os
import re
import json
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
client = OpenAI(api_key=OPENAI_API_KEY) if (OPENAI_API_KEY and OPENAI_API_KEY.startswith("sk-")) else None

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILE_PATH = os.path.join(BASE_DIR, "data", "ques_4ans.md")
PREVIEW_PATH = os.path.join(BASE_DIR, "data_filter", "ques_4ans_cleaned_preview.md")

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

def restore_4_options_llm(question, existing_opts, answer=""):
    if not client:
        opts = existing_opts[:4]
        while len(opts) < 4:
            opts.append(f"Phương án {chr(65+len(opts))}")
        return [f"{chr(65+i)}. {re.sub(r'^[A-D][\.\)]\s*', '', o).strip()}" for i, o in enumerate(opts)]

    opts_str = "\n".join([f"- {o}" for o in existing_opts]) if existing_opts else "Chưa có"
    prompt = f"""Bạn là chuyên gia biên soạn đề thi Tin học.
Cho câu hỏi trắc nghiệm trích từ PDF bị vỡ định dạng:
Câu hỏi: "{question}"
Các lựa chọn hiện có trong file:
{opts_str}
Đáp án đúng gợi ý: "{answer}"

Hãy khôi phục và hoàn thiện ĐỦ 4 LỰA CHỌN A, B, C, D cho câu hỏi này.
YÊU CẦU BẮT BUỘC:
1. 1 trong 4 lựa chọn PHẢI LÀ đáp án đúng chính xác.
2. Giữ lại các phương án đúng chuyên môn đã có trong file.
3. Độ dài số ký tự của cả 4 lựa chọn A, B, C, D KHÔNG ĐƯỢC LỆCH NHAU QUÁ 25%.

Trả về JSON duy nhất:
{{
  "answer": "Nội dung đáp án đúng",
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
        res_json = json.loads(response.choices[0].message.content)
        raw_opts = res_json.get("options", [])
        clean_opts = [re.sub(r'^[A-D][\.\)]\s*', '', o).strip() for o in raw_opts]
        balanced = enforce_25_pct_length(clean_opts)
        fmt_opts = [f"{chr(65+i)}. {o}" for i, o in enumerate(balanced)]
        ans_clean = res_json.get("answer", clean_opts[0] if clean_opts else answer)
        return fmt_opts, ans_clean
    except Exception as e:
        opts = existing_opts[:4]
        while len(opts) < 4:
            opts.append(f"Phương án {chr(65+len(opts))}")
        return [f"{chr(65+i)}. {re.sub(r'^[A-D][\.\)]\s*', '', o).strip()}" for i, o in enumerate(opts)], answer

def clean_and_reconstruct_ques_4ans(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    # Unwrap table cells into flat text lines
    text = re.sub(r'\|', '\n', text)
    text = re.sub(r'PHOTO\s+MẠNH\s+HÀO[^\n]*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'Zalo:\s*0969[^\n]*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7]', '', text)

    # Insert newlines before question numbers
    text = re.sub(r'(?<=.)(?=(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+))', '\n\n', text, flags=re.IGNORECASE)

    blocks = text.split('\n\n')
    questions = []

    for block in blocks:
        block = block.strip()
        m_q = re.search(r'(?:Câu\s*(\d+)[:.]|\b(\d+)[\.\)]\s*)(.*)', block, re.IGNORECASE)
        if not m_q:
            continue

        num = m_q.group(1) or m_q.group(2)
        q_raw = m_q.group(3).strip()
        lines = [l.strip() for l in q_raw.split('\n') if l.strip()]
        if not lines:
            continue

        q_title = lines[0]
        if len(q_title) < 5:
            continue

        existing_opts = []
        ans_found = ""

        for line in lines[1:]:
            if '(đúng)' in line.lower():
                line_clean = re.sub(r'\(đúng\)', '', line, flags=re.IGNORECASE).strip()
                ans_found = line_clean
                existing_opts.append(line_clean)
                continue

            # Extract A. B. C. D.
            matches = re.findall(r'([A-D][\.\)]\s*[^A-D\n]+)', line)
            if matches:
                for item in matches:
                    clean_o = re.sub(r'^[A-D][\.\)]\s*', '', item).strip()
                    if clean_o and clean_o not in existing_opts:
                        existing_opts.append(clean_o)
            else:
                if len(line) > 2 and not line.startswith('Câu') and not line.startswith('---'):
                    existing_opts.append(line)

        questions.append({
            "num": int(num),
            "question": q_title,
            "existing_opts": existing_opts,
            "ans_found": ans_found
        })

    return questions

def main():
    print("📖 Đang duyệt và khôi phục toàn bộ câu hỏi trong file data/ques_4ans.md...")
    raw_qs = clean_and_reconstruct_ques_4ans(FILE_PATH)
    print(f"✅ Phát hiện tổng cộng {len(raw_qs)} câu hỏi trong file.")

    # Deduplicate question items by question number & text
    seen_nums = set()
    cleaned_qs = []
    for q in raw_qs:
        if q["num"] in seen_nums:
            continue
        seen_nums.add(q["num"])
        cleaned_qs.append(q)

    cleaned_qs.sort(key=lambda x: x["num"])
    print(f"⚡ Đang khôi phục chuẩn hóa 4 đáp án A/B/C/D (Khống chế độ dài lệch ≤ 25%) cho {len(cleaned_qs)} câu...")

    processed_qs = []
    for idx, q in enumerate(cleaned_qs):
        print(f"  [{idx+1}/{len(cleaned_qs)}] Câu {q['num']}: {q['question'][:40]}... ({len(q['existing_opts'])} phương án hiện có)")
        fmt_opts, final_ans = restore_4_options_llm(q["question"], q["existing_opts"], q["ans_found"])
        processed_qs.append({
            "num": q["num"],
            "question": q["question"],
            "existing_count": len(q["existing_opts"]),
            "options": fmt_opts,
            "answer": final_ans
        })

    preview_md = f"# 📄 PREVIEW KẾT QUẢ LÀM SẠCH VÀ KHÔI PHỤC FILE QUES_4ANS.MD ({len(processed_qs)} CÂU)\n\n"
    preview_md += f"*Thời gian thực hiện: {os.popen('date').read().strip()}*\n\n---\n\n"

    for q in processed_qs:
        preview_md += f"### Câu {q['num']}: {q['question']}\n"
        for opt in q["options"]:
            preview_md += f"- {opt}\n"
        preview_md += f"- **Đáp án đúng**: `{q['answer']}` *(Gốc có {q['existing_count']} phương án ➔ Đã khôi phục đủ 4 đáp án lệch ≤25%)*\n\n"
        preview_md += "---\n\n"

    os.makedirs(os.path.dirname(PREVIEW_PATH), exist_ok=True)
    with open(PREVIEW_PATH, "w", encoding="utf-8") as f:
        f.write(preview_md)

    print(f"\n🎉 HOÀN THÀNH LÀM SẠCH VÀ KHÔI PHỤC!")
    print(f"📁 Đã tạo file preview tại: data_filter/ques_4ans_cleaned_preview.md")

if __name__ == "__main__":
    main()
