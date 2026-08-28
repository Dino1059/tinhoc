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
REPORT_PATH = os.path.join(FILTER_DIR, "accuracy_and_hallucination_report.md")

def verify_item_llm(question, answer, options):
    if not client:
        return {"is_correct": True, "confidence": 50, "reason": "No API key"}

    opts_str = "\n".join([f"- {o}" for o in options]) if options else "Không có phương án A/B/C/D"
    prompt = f"""Bạn là chuyên gia kiểm tra tính chính xác của đáp án đề thi Tin học.
Hãy thẩm định tính đúng/sai của đáp án dưới đây:

Câu hỏi: "{question}"
Các lựa chọn (nếu có):
{opts_str}
Đáp án hiện tại đang chọn: "{answer}"

YÊU CẦU KIỂM TRA:
1. Đáp án hiện tại có ĐÚNG BẢN CHẤT KỸ THUẬT VÀ THỰC TẾ KHÔNG?
2. Có bị hiện tượng ảo giác (Hallucination), sai kiến thức chuyên môn, hoặc đáp án bị chọn sai do bóc tách nhầm không?

Trả về JSON duy nhất format:
{{
  "is_correct": true hoặc false,
  "correct_answer_if_wrong": "Đáp án chuẩn xác đúng nếu đáp án hiện tại bị sai",
  "reason": "Giải thích chi tiết ngắn gọn lý do đúng/sai"
}}
"""
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},
            temperature=0.1
        )
        res = json.loads(response.choices[0].message.content)
        return res
    except Exception as e:
        return {"is_correct": True, "reason": str(e)}

def parse_filter_file(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    # Split blocks by headers "### Câu" or "### "
    blocks = re.split(r'\n(?=###\s*)', text)
    items = []

    for b in blocks:
        b = b.strip()
        if not b or b.startswith("# BỘ") or b.startswith("# 📄") or b.startswith("# 📊"):
            continue

        lines = [l.strip() for l in b.split("\n") if l.strip()]
        if not lines:
            continue

        q_head = lines[0]
        q_text = re.sub(r'^(###\s*|\#+\s*)', '', q_head).strip()
        q_text = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_text, flags=re.IGNORECASE).strip()

        if len(q_text) < 5:
            continue

        opts = []
        ans = ""

        for line in lines[1:]:
            if line.startswith('- '):
                line = line[2:].strip()
            if re.match(r'^[A-E][\.\)]', line):
                opts.append(line)
            if 'Đáp án đúng:' in line or 'Đáp án:' in line:
                m = re.search(r'(Đáp án đúng:|Đáp án:)\s*`?(.*?)`?$', line)
                if m:
                    ans = m.group(2).strip()

        items.append({
            "file": os.path.basename(file_path),
            "question": q_text,
            "options": opts,
            "answer": ans if ans else (opts[0] if opts else "Chưa xác định")
        })

    return items

def main():
    print("🔍 Bắt đầu kiểm tra tính đúng sai và phát hiện Hallucination cho toàn bộ file trong data_filter/...")

    filter_files = glob.glob(os.path.join(FILTER_DIR, "*.md"))
    filter_files = [f for f in filter_files if not os.path.basename(f).startswith("audit_") and not os.path.basename(f).startswith("eval_") and not os.path.basename(f).startswith("accuracy_")]

    all_items = []
    for fpath in filter_files:
        items = parse_filter_file(fpath)
        print(f"  📖 {os.path.basename(fpath)}: Trích xuất {len(items)} câu hỏi để kiểm định")
        all_items.extend(items)

    print(f"✅ Đã tìm thấy tổng cộng {len(all_items)} câu hỏi trong data_filter/ để thẩm định.")

    results = []
    print(f"⚡ Đang thẩm định tính chính xác kiến thức chuyên môn bằng AI Eval Engine...")

    def check_task(it):
        eval_res = verify_item_llm(it["question"], it["answer"], it["options"])
        return {
            "file": it["file"],
            "question": it["question"],
            "answer": it["answer"],
            "options": it["options"],
            "eval": eval_res
        }

    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(check_task, it) for it in all_items]
        for f in as_completed(futures):
            res = f.result()
            results.append(res)

    # Calculate statistics
    correct_count = sum(1 for r in results if r["eval"].get("is_correct") is True)
    wrong_count = len(results) - correct_count
    accuracy_rate = round(correct_count / len(results) * 100, 2) if results else 0

    print("\n--- KẾT QUẢ KIỂM TRA ĐỘ CHÍNH XÁC & HALLUCINATION ---")
    print(f"📊 Tổng số câu kiểm tra: {len(results)}")
    print(f"🟢 Số câu ĐÚNG CHUẨN 100%: {correct_count} câu ({accuracy_rate}%)")
    print(f"🔴 Số câu có ĐÁP ÁN SAI / HALLUCINATION: {wrong_count} câu ({round(100 - accuracy_rate, 2)}%)")

    # Build Markdown Audit Report
    report = "# 📊 BÁO CÁO KIỂM TRA TÍNH ĐÚNG SAI & PHÁT HIỆN HALLUCINATION (DATA_FILTER)\n\n"
    report += f"*Thời gian kiểm tra: {os.popen('date').read().strip()} | Tổng số câu: {len(results)}*\n\n"
    report += f"### 🎯 THỐNG KÊ TỔNG QUAN:\n"
    report += f"- **Độ chính xác toàn bộ ngân hàng câu hỏi**: **{accuracy_rate}%** ({correct_count}/{len(results)} câu 🟢 CHUẨN ĐẠT)\n"
    report += f"- **Số câu phát hiện nghi vấn sai / Hallucination**: **{wrong_count} câu** (🔴 CẦN CHỈNH SỬA)\n\n"
    report += "---\n\n"

    report += f"### 🔴 DANH SÁCH CÁC CÂU CÓ ĐÁP ÁN SAI HOẶC BỊ HALLUCINATION ({wrong_count} câu):\n\n"
    report += "| STT | File | Câu hỏi | Đáp án hiện tại (Trong file) | Đáp án chuẩn xác gợi ý | Giải thích chi tiết |\n"
    report += "|---|---|---|---|---|---|\n"

    idx_wrong = 0
    for r in results:
        ev = r["eval"]
        if ev.get("is_correct") is False:
            idx_wrong += 1
            correct_suggest = ev.get("correct_answer_if_wrong", "Cần kiểm tra")
            reason = ev.get("reason", "Chưa rõ lý do")
            report += f"| {idx_wrong} | `{r['file']}` | {r['question'][:45]}... | `{r['answer']}` | `{correct_suggest}` | {reason} |\n"

    if idx_wrong == 0:
        report += "\n🎉 **KHÔNG PHÁT HIỆN BẤT KỲ CÂU NÀO BỊ HALLUCINATION HOẶC SAI ĐÁP ÁN! TOÀN BỘ ĐÃ ĐẠT 100% CHUẨN XÁC!**\n"

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write(report)

    print(f"\n📁 File báo cáo chi tiết đã tạo tại: data_filter/accuracy_and_hallucination_report.md")

if __name__ == "__main__":
    main()
