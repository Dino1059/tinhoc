import os
import re
import glob

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
FILTER_DIR = os.path.join(BASE_DIR, "data_filter")

os.makedirs(FILTER_DIR, exist_ok=True)

def clean_and_split_md(file_path):
    filename = os.path.basename(file_path)
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    # --- BƯỚC 2: LOẠI BỎ VĂN BẢN RÁC & WATERMARK ---
    # Xóa watermark PHOTO MẠNH HÀO
    text = re.sub(r'(?i)#*\s*PHOTO\s+MẠNH\s+HÀO[^\n]*', '', text)
    text = re.sub(r'(?i)PHOTO\s+MẠNH\s+HÀO[^\n]*', '', text)
    text = re.sub(r'(?i)Zalo:\s*0969[^\n]*', '', text)
    # Xóa các lời thoại thừa
    text = re.sub(r'(?i)Nếu\s+cần\s+giải\s+(nghĩa|thêm)[^\n]*', '', text)
    text = re.sub(r'(?i)Dưới\s+đây\s+là\s+đáp\s+án[^\n]*', '', text)
    text = re.sub(r'(?i)Bạn\s+gửi\s+tiếp\s+ảnh[^\n]*', '', text)

    # --- BƯỚC 1: NGẮT CÂU HỎI BỊ DÍNH LIỀN TRÊN CÙNG 1 DÒNG ---
    # Tự động chèn \n\n trước mỗi tiền tố "Câu XX:" hoặc "XX." nằm ở bất kỳ đâu trên cùng 1 dòng
    text = re.sub(r'(?<=.)(?=(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+))', '\n\n', text, flags=re.IGNORECASE)

    # Chuẩn hóa từng khối câu hỏi
    raw_blocks = text.split('\n\n')
    clean_blocks = []

    for block in raw_blocks:
        b = block.strip()
        if not b:
            continue
        
        # Kiểm tra nếu là khối câu hỏi
        if re.search(r'^(?:Câu\s*\d+[:.]|\b\d+[\.\)]\s+)', b, re.IGNORECASE):
            # Làm sạch khoảng trắng thừa
            lines = [l.strip() for l in b.split('\n') if l.strip()]
            q_head = lines[0]
            # Đảm bảo câu hỏi có định dạng H3 (### Câu XX: ...)
            if not q_head.startswith('###'):
                q_head = f"### {q_head}"
            
            rest = "\n".join(lines[1:])
            formatted_block = f"{q_head}\n{rest}".strip() if rest else q_head
            clean_blocks.append(formatted_block)
        elif len(b) > 20:
            # Giữ lại các tiêu đề / đoạn văn bản không phải rác
            clean_blocks.append(b)

    out_text = f"# BỘ DỮ LIỆU ĐÃ BÓC TÁCH VÀ LÀM SẠCH (FILE: {filename})\n\n"
    out_text += "\n\n---\n\n".join(clean_blocks)

    out_path = os.path.join(FILTER_DIR, filename)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(out_text)

    return len(clean_blocks), out_path

def main():
    print("🔄 Bắt đầu thực hiện Bước 1 & Bước 2: Bóc tách ngắt câu inline & Lọc sạch rác...")
    
    md_files = glob.glob(os.path.join(DATA_DIR, "*.md"))
    # Bỏ qua các file tổng hợp
    md_files = [f for f in md_files if not os.path.basename(f).startswith("Ly_Thuyet")]

    total_qs = 0
    for md_path in md_files:
        fname = os.path.basename(md_path)
        count, out_p = clean_and_split_md(md_path)
        total_qs += count
        print(f"  ✅ [Đã xử lý & ngắt câu] {fname} ➜ {count} câu sạch ➔ Saved to: data_filter/{fname}")

    print(f"\n🎉 HOÀN THÀNH BƯỚC 1 & BƯỚC 2!")
    print(f"📊 Tổng cộng trích xuất & ngắt riêng biệt: {total_qs} khối câu hỏi sạch.")
    print(f"📁 Thư mục lưu kết quả kiểm tra: /Users/vuthuhuyen/Downloads/tin/data_filter/")

if __name__ == "__main__":
    main()
