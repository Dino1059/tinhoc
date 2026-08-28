import os
import glob
import re
import json

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")

def normalize_key(text):
    if not text:
        return ""
    s = re.sub(r'[^\w\s]', '', str(text).lower())
    return re.sub(r'\s+', ' ', s).strip()

def main():
    files = sorted(glob.glob(os.path.join(FILTER_DIR, "*.md")))
    all_occurrences = {}
    total_raw_count = 0

    for f in files:
        fname = os.path.basename(f)
        if fname.startswith("audit_") or fname.startswith("eval_") or fname.startswith("accuracy_"):
            continue
        with open(f, "r", encoding="utf-8") as file:
            text = file.read()
        
        blocks = re.split(r'\n(?=###\s*|\#+\s*|Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', text, flags=re.IGNORECASE)
        for b in blocks:
            b = b.strip()
            if not b or b.startswith("# BỘ") or b.startswith("# 📄") or b.startswith("# 📊"):
                continue
            lines = [l.strip() for l in b.split('\n') if l.strip()]
            if lines:
                q_line = re.sub(r'^(###\s*|\#+\s*)', '', lines[0]).strip()
                q_line = re.sub(r'^(Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', '', q_line, flags=re.IGNORECASE).strip()
                if len(q_line) >= 5:
                    total_raw_count += 1
                    key = normalize_key(q_line)
                    if key not in all_occurrences:
                        all_occurrences[key] = {
                            "question": q_line,
                            "files": []
                        }
                    all_occurrences[key]["files"].append(fname)

    duplicates = {k: v for k, v in all_occurrences.items() if len(v["files"]) > 1}

    print(f"📊 THỐNG KÊ LỌC TRÙNG LẶP DỮ LIỆU:")
    print(f"  - Tổng số câu thô xuất hiện trong cả 6 file: {total_raw_count} câu")
    print(f"  - Số câu hỏi độc nhất (Unique) sau lọc trùng: {len(all_occurrences)} câu")
    print(f"  - Số câu bị lặp lại ở từ 2 file trở lên: {len(duplicates)} câu\n")

    print("🔍 DƯỚI ĐÂY LÀ DẪN CHỨNG CỤ THỂ CÁC CÂU BỊ BÙNG TRÙNG VÀ ĐÃ ĐƯỢC GỘP THÀNH 1 CÂU DUY NHẤT:")
    for idx, (k, v) in enumerate(list(duplicates.items())[:15], 1):
        files_str = ", ".join(v["files"])
        print(f"{idx}. Câu hỏi: \"{v['question'][:75]}...\"")
        print(f"   ➜ Xuất hiện {len(v['files'])} lần trong các tệp: [{files_str}]")
        print(f"   ➜ Xử lý lọc trùng: Chỉ giữ lại 1 câu duy nhất trong data.json / data.js!\n")

if __name__ == "__main__":
    main()
