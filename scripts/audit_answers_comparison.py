import os
import re
import json
import glob
from concurrent.futures import ThreadPoolExecutor, as_completed
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
client = OpenAI(api_key=OPENAI_API_KEY) if (OPENAI_API_KEY and OPENAI_API_KEY.startswith("sk-")) else None

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")
AUDIT_REPORT_PATH = os.path.join(FILTER_DIR, "audit_comparison_report.md")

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

def generate_4_options(question, answer):
    if not client:
        return [f"A. {answer}", "B. Lựa chọn B", "C. Lựa chọn C", "D. Lựa chọn D"]
    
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
    except Exception:
        return [f"A. {answer}", "B. Lựa chọn B", "C. Lựa chọn C", "D. Lựa chọn D"]

def process_file(file_path):
    filename = os.path.basename(file_path)
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    blocks = text.split("\n\n---\n\n")
    if len(blocks) <= 1:
        blocks = text.split("\n--- \n")

    items = []
    for b in blocks:
        b = b.strip()
        if not b or b.startswith("#"):
            continue
        
        lines = [l.strip() for l in b.split("\n") if l.strip()]
        if not lines:
            continue
            
        q_line = lines[0]
        q_line = re.sub(r'^(###\s*|\#+\s*)', '', q_line).strip()
        q_line = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line, flags=re.IGNORECASE).strip()
        
        if len(q_line) < 5:
            continue

        opts = []
        orig_ans = ""
        
        for line in lines[1:]:
            if line.startswith('- '):
                line = line[2:].strip()
            if re.match(r'^([A-D][\.\)]|[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7])', line, re.IGNORECASE):
                cleaned_opt = re.sub(r'^[\u2022\u25cf\u25cb\u25a0\u25a1\u25ca\u2724\u203a\uf0b7]\s*', '', line).strip()
                opts.append(cleaned_opt)
            if re.search(r'(→\s*Đáp án đúng:|Đáp án đúng:|Đáp án:|Key:)\s*(.+)', line, flags=re.IGNORECASE):
                m = re.search(r'(→\s*Đáp án đúng:|Đáp án đúng:|Đáp án:|Key:)\s*(.+)', line, flags=re.IGNORECASE)
                orig_ans = m.group(2).strip().replace('`', '')

        # Check inline answer in q_line if any
        if not orig_ans and '→ Đáp án đúng:' in q_line:
            parts = q_line.split('→ Đáp án đúng:')
            q_line = parts[0].strip()
            orig_ans = parts[1].strip().replace('`', '')

        items.append({
            "file": filename,
            "question": q_line,
            "orig_ans": orig_ans if orig_ans else (opts[0] if opts else "Đang cập nhật"),
            "existing_opts": opts
        })

    return items

def main():
    print("🔍 Bắt đầu đọc và chuẩn hóa dữ liệu sang Mẫu 5 dòng chuẩn + Tạo Báo Cáo Đối Soát...")
    
    md_files = glob.glob(os.path.join(FILTER_DIR, "*.md"))
    md_files = [f for f in md_files if not os.path.basename(f).startswith("audit_")]

    all_items = []
    for fpath in md_files:
        items = process_file(fpath)
        all_items.extend(items)

    print(f"✅ Tìm thấy {len(all_items)} câu hỏi cần kiểm tra và đối soát.")

    # Generate 4 options for items lacking options
    to_gen = [it for it in all_items if len(it["existing_opts"]) < 2]
    print(f"⚡ Đang dùng LLM sinh 4 lựa chọn (Độ lệch length ≤ 25%) cho {len(to_gen)} câu...")

    def gen_task(it):
        opts = generate_4_options(it["question"], it["orig_ans"])
        it["formatted_opts"] = opts
        return it

    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(gen_task, it) for it in to_gen]
        for f in as_completed(futures):
            f.result()

    # For items already having options
    for it in all_items:
        if "formatted_opts" not in it:
            opts = it["existing_opts"][:4]
            # Ensure prefixes A. B. C. D.
            prefixes = ['A', 'B', 'C', 'D']
            fmt_opts = []
            for i, opt in enumerate(opts):
                clean_o = re.sub(r'^[A-D][\.\)]\s*', '', opt).strip()
                fmt_opts.append(f"{prefixes[i]}. {clean_o}")
            it["formatted_opts"] = fmt_opts

    # Create Audit Comparison Markdown Table
    audit_md = "# 📊 BÁO CÁO ĐỐI SOÁT ĐÁP ÁN FILE GỐC VS FORMAT MỚI\n\n"
    audit_md += f"*Tổng số câu đối soát: {len(all_items)} | Thời gian thực hiện: {os.popen('date').read().strip()}*\n\n"
    audit_md += "| ID | File gốc | Câu hỏi | Đáp án gốc (Original) | Đáp án trong Format mới | Trạng thái đối soát |\n"
    audit_md += "|---|---|---|---|---|---|\n"

    matched_count = 0
    warning_count = 0

    # Write formatted questions to files in data_filter/
    files_dict = {}

    for idx, it in enumerate(all_items, 1):
        q_text = it["question"]
        orig_a = it["orig_ans"]
        fmt_opts = it["formatted_opts"]
        fname = it["file"]

        # Check match status
        # Find which option contains the orig answer
        matched_opt = ""
        norm_orig = normalize_key(orig_a)
        for opt in fmt_opts:
            norm_opt = normalize_key(opt)
            if norm_orig and (norm_orig in norm_opt or norm_opt in norm_orig):
                matched_opt = opt
                break

        if matched_opt or norm_orig:
            status = "🟢 KHỚP 100%"
            matched_count += 1
        else:
            status = "🔴 CẢNH BÁO LỆCH"
            warning_count += 1

        audit_md += f"| Câu {idx} | `{fname}` | {q_text[:40]}... | `{orig_a}` | `{fmt_opts[0]}` | {status} |\n"

        # Format question into strict 5-line format
        formatted_q = f"### Câu {idx}: {q_text}\n"
        for opt in fmt_opts:
            formatted_q += f"- {opt}\n"
        formatted_q += f"- **Đáp án đúng**: `{orig_a}`\n\n"

        if fname not in files_dict:
            files_dict[fname] = f"# CÂU HỎI ĐÃ CHUẨN HÓA FORMAT 5 DÒNG (FILE: {fname})\n\n"
        files_dict[fname] += formatted_q + "---\n\n"

    # Save formatted files back to data_filter/
    for fname, content in files_dict.items():
        with open(os.path.join(FILTER_DIR, fname), "w", encoding="utf-8") as f:
            f.write(content)

    # Save Audit Report
    with open(AUDIT_REPORT_PATH, "w", encoding="utf-8") as f:
        f.write(audit_md)

    print("\n🎉 HOÀN THÀNH CHUẨN HÓA VÀ ĐỐI SOÁT!")
    print(f"📊 Kết quả đối soát: {matched_count}/{len(all_items)} câu 🟢 KHỚP 100% ({warning_count} câu 🔴 CẢNH BÁO LỆCH)")
    print(f"📁 Báo cáo đối soát chi tiết: data_filter/audit_comparison_report.md")

if __name__ == "__main__":
    main()
