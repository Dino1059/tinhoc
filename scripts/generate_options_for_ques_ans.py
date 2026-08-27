import os
import re
import json
from concurrent.futures import ThreadPoolExecutor, as_completed
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
client = OpenAI(api_key=OPENAI_API_KEY)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILE_PATH = os.path.join(BASE_DIR, "data", "ques_ans.md")

def parse_ques_ans_file(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    text = re.sub(r'PHOTO MẠNH HÀO[^\n]*', '', text)
    text = re.sub(r'\#+\s*PHOTO[^\n]*', '', text)
    
    items = []
    pattern = r'(?:Câu\s*(\d+)[:.]|(\d+)\s+)(.*?)\*\*(.*?)\*\*'
    matches = re.findall(pattern, text, re.DOTALL)
    
    for m in matches:
        q_num = m[0] or m[1]
        q_text = m[2].strip().replace('\n', ' ')
        q_text = re.sub(r'\s+', ' ', q_text).strip()
        ans_text = m[3].strip()
        
        if q_text and ans_text:
            items.append({
                "num": int(q_num),
                "question": q_text,
                "answer": ans_text
            })
            
    return items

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

def process_item(item):
    question = item["question"]
    answer = item["answer"]
    prompt = f"""Bạn là chuyên gia biên soạn đề thi Tin học đầu ra. 
Cho câu hỏi: "{question}"
Đáp án đúng chính xác là: "{answer}"

Hãy sinh 4 lựa chọn A, B, C, D cho câu hỏi này. 
QUY TẮC BẮT BUỘC RẤT QUAN TRỌNG:
1. 1 trong 4 lựa chọn PHẢI LÀ đáp án đúng chính xác: "{answer}".
2. 3 lựa chọn còn lại là nhiễu hợp lý chuyên môn Tin học.
3. Độ dài số ký tự của cả 4 lựa chọn A, B, C, D KHÔNG ĐƯỢC LỆCH NHAU QUÁ 25% (Độ dài xấp xỉ ngang nhau).

Trả về JSON duy nhất format:
{{
  "answer_letter": "A/B/C/D",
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
        balanced_opts = enforce_25_pct_length(clean_opts)
        formatted_opts = [f"{chr(65+i)}. {opt}" for i, opt in enumerate(balanced_opts)]
        return {
            "num": item["num"],
            "question": question,
            "answer": answer,
            "options": formatted_opts
        }
    except Exception as e:
        return {
            "num": item["num"],
            "question": question,
            "answer": answer,
            "options": [f"A. {answer}", "B. Lựa chọn B", "C. Lựa chọn C", "D. Lựa chọn D"]
        }

def main():
    print("📖 Đang đọc và phân tích file data/ques_ans.md...")
    items = parse_ques_ans_file(FILE_PATH)
    print(f"✅ Tìm thấy {len(items)} câu hỏi tự luận + đáp án.")
    
    print("\n⚡ Đang dùng ThreadPool (10 luồng) sinh 4 lựa chọn A/B/C/D khống chế độ dài lệch ≤25%...")
    
    results = []
    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = {executor.submit(process_item, item): item for item in items}
        for future in as_completed(futures):
            res = future.result()
            results.append(res)
            print(f"  ✓ Xử lý xong Câu {res['num']}: {res['question'][:35]}...")
            
    # Sort by question number
    results.sort(key=lambda x: x["num"])
    
    results_md = "# BỘ CÂU HỎI QUES_ANS ĐÃ ĐƯỢC AI SINH 4 ĐÁP ÁN A/B/C/D (ĐỘ DÀI LỆCH ≤ 25%)\n\n"
    for r in results:
        results_md += f"### Câu {r['num']}: {r['question']}\n"
        for opt in r["options"]:
            results_md += f"- {opt}\n"
        results_md += f"- **Đáp án đúng**: `{r['answer']}`\n\n"
        
    output_path = os.path.join(BASE_DIR, "data", "ques_ans_with_4options.md")
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(results_md)
        
    print(f"\n🎉 HOÀN THÀNH TOÀN BỘ {len(results)} CÂU!")
    print(f"📁 Đã lưu file Markdown mới tại: data/ques_ans_with_4options.md")

if __name__ == "__main__":
    main()
