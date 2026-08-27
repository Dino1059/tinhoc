import json
import re

def generate_notebooklm_md():
    with open('data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)

    # Group by category
    categories = {
        'web': {
            'title': '🌐 CHƯƠNG 1: THIẾT KẾ WEB & KỸ THUẬT HTML / CSS / WORDPRESS',
            'summary': """### 📌 Tóm Tắt Khái Niệm Cốt Lõi Chương 1:
- **Thẻ HTML cơ bản**:
  - `<img>`: Chèn hình ảnh vào trang web.
  - `<a>`: Tạo liên kết (hyperlink).
  - `<select>`: Tạo danh sách lựa chọn dạng thả xuống (dropdown).
  - `<input type="text">`: Tạo ô nhập văn bản 1 dòng.
  - `<table>`, `<tr>`, `<td>`: Cấu trúc bảng dữ liệu.
  - `rowspan`: Gộp các hàng (rows) liên tiếp.
  - `colspan`: Gộp các cột (columns) liên tiếp.
- **Thuộc tính CSS thông dụng**:
  - `display: none`: Ẩn hoàn toàn phần tử khỏi giao diện web.
  - `display: block`: Hiển thị phần tử dưới dạng khối.
  - `font-weight: bold`: Làm chữ in đậm.
  - `text-transform: uppercase`: Viết hoa toàn bộ văn bản.
  - `text-transform: capitalize`: Viết hoa chữ cái đầu mỗi từ.
  - `background-color`: Màu nền của phần tử.
  - **Dấu chấm phẩy `;`**: Dùng để ngăn cách các thuộc tính trong CSS.
- **Công nghệ Web**:
  - **WordPress**: Hệ quản trị nội dung mã nguồn mở (CMS) viết bằng ngôn ngữ lập trình **PHP**.
  - **Inline Style**: Định nghĩa CSS trực tiếp trong thuộc tính `style="..."` của thẻ.
  - **External Stylesheet**: Định nghĩa CSS trong tệp `.css` riêng biệt, liên kết qua thẻ `<link>`.
  - **Web tĩnh**: Nội dung cố định (HTML/CSS), không tương tác cơ sở dữ liệu.
""",
            'items': []
        },
        'photoshop': {
            'title': '🎨 CHƯƠNG 2: THIẾT KẾ ĐỒ HỌA & ADOBE PHOTOSHOP CS6',
            'summary': """### 📌 Tóm Tắt Khái Niệm Cốt Lõi Chương 2:
- **Công cụ & Phím tắt Photoshop CS6**:
  - `Ctrl + Shift + I`: Nghịch đảo vùng chọn (Invert Selection).
  - `Phím L` (Lasso Tool): Công cụ tạo vùng chọn tự do.
  - `Move Tool`: Di chuyển đối tượng.
  - `Ruler` (Thước kẻ): Tạo lưới bố cục (Grid).
  - `Tolerance` (Độ chấp nhận màu): Giá trị càng lớn thì vùng chọn tạo ra càng rộng.
- **Bảng Layer & History**:
  - **Cửa sổ History**: Mặc định hiển thị và lưu giữ tối đa **20 thao tác gần nhất** để Undo.
  - **Biểu tượng con mắt**: Bật/tắt để ẩn hoặc hiện Layer.
  - **Layer Background**: Khi mở tệp ảnh mới, hệ thống mặc định coi nó là Layer Background (bị khóa).
- **Lý thuyết Đồ họa & Hệ màu**:
  - **Hệ màu CMYK**: (Cyan, Magenta, Yellow, Key/Black) Chế độ màu chuyên dành cho **in ấn vật lý** (báo, tạp chí, bao bì). Trong đó **K là màu Đen**.
  - **Hệ màu RGB**: (Red, Green, Blue) Chế độ màu dành cho **màn hình thiết bị điện tử** (máy tính, điện thoại, TV).
  - **William Morris**: Người được mệnh danh là **cha đẻ của thiết kế đồ họa hiện đại**.
  - **Negative Space**: Khoảng trắng âm xung quanh đối tượng thiết kế giúp tạo điểm nhấn và sự cân bằng thị giác.
""",
            'items': []
        },
        'gis': {
            'title': '🗺️ CHƯƠNG 3: HỆ THỐNG THÔNG TIN ĐỊA LÝ (GIS) & DỮ LIỆU KHÔNG GIAN',
            'summary': """### 📌 Tóm Tắt Khái Niệm Cốt Lõi Chương 3:
- **Khái niệm GIS**: Hệ thống thông tin địa lý cung cấp các công cụ tạo, phân tích và chia sẻ dữ liệu địa lý giúp ra quyết định.
- **Hai Mô Hình Dữ Liệu Chính**:
  - **Mô hình Vector**: Biểu diễn đối tượng bằng **Điểm (Point)**, **Đường (Polyline)**, **Vùng (Polygon)**. Hình ảnh sắc nét, mượt mà, tốn ít dung lượng lưu trữ.
  - **Mô hình Raster**: Biểu diễn đối tượng bằng **Ma trận ô lưới (Pixel/Grid)**. Mô hình cao độ số **DEM (Digital Elevation Model)** dạng Raster chứa giá trị độ cao mỗi ô. Yêu cầu dung lượng dự trữ lớn.
- **Kỹ thuật Phân tích Không gian**:
  - **Spatial Query (Truy vấn không gian)**: Truy vấn dữ liệu dựa trên thuộc tính và điều kiện vị trí.
  - **Bài toán Chồng xếp (Overlay Analysis)**: Kết hợp nhiều lớp bản đồ (như ô nhiễm + thửa đất) để lọc các đối tượng giao nhau.
  - **Shortest Path (Đường đi ngắn nhất)**: Giải quyết bài toán giảm thiểu tổng quãng đường di chuyển trên mạng lưới.
  - **Buffer Analysis (Phân tích vùng đệm)**: Tạo bán kính ảnh hưởng (ví dụ 1km quanh các hộ dân hoặc trạm cứu hỏa).
- **Tỉ lệ Bản đồ**:
  - Tỉ lệ thể hiện mức độ thu nhỏ giữa bản đồ và thế giới thực.
  - Mẫu số càng nhỏ (ví dụ **1:1.000**) thì bản đồ càng hiển thị **to và chi tiết hơn** tỉ lệ có mẫu số lớn (ví dụ **1:100.000**).
""",
            'items': []
        },
        'ict_agri': {
            'title': '🌾 CHƯƠNG 4: CÔNG NGHỆ THÔNG TIN & ICT TRONG NÔNG NGHIỆP',
            'summary': """### 📌 Tóm Tắt Khái Niệm Cốt Lõi Chương 4:
- **Cảm biến & Công nghệ hiện đại**:
  - **Cảm biến Nitơ**: Dùng để quản lý dinh dưỡng, ngăn chặn việc lạm dụng hoặc thiếu hụt phân bón trên cánh đồng.
  - **Mạng cảm biến không dây (WSN - Wireless Sensor Network)**: Tập hợp các thiết bị cảm biến nhỏ thu thập thông số môi trường (nhiệt độ, độ ẩm).
  - **Công nghệ vệ tinh / GPS / GIS**: Phục vụ canh tác chính xác (Precision Agriculture).
- **Dịch vụ Tư vấn Nông thôn & Môi trường**:
  - **VERCON**: Hệ thống mạng tư vấn nông thôn chia sẻ tri thức.
  - **Cacbon hữu cơ trong đất**: Hàm lượng cacbon hữu cơ cao là rất quan trọng đối với năng suất nông nghiệp và bảo vệ môi trường.
  - **Quản lý rủi ro thị trường**: Sự không ổn định của giá nông sản, phân bón, thuốc trừ sâu, tiêu chuẩn chất lượng nông sản xếp vào loại rủi ro thị trường.
""",
            'items': []
        }
    }

    # Populate items
    for item in data:
        cat_code = item.get('category', 'web')
        if cat_code in categories:
            categories[cat_code]['items'].append(item)

    # Build Markdown Content
    md_content = """# 📚 BẢN TỔNG HỢP KIẾN THỨC LÝ THUYẾT & NGUYÊN LÝ TIN HỌC ĐẦU RA
*(Tài liệu tối ưu hóa cho NotebookLM, Sơ đồ tư duy Mindmap, Active Recall & Ôn thi hiệu quả)*

---

## 📖 MỤC LỤC TỔNG QUAN
1. **CHƯƠNG 1**: Thiết kế Web & Thẻ HTML / CSS / WordPress
2. **CHƯƠNG 2**: Thiết kế Đồ họa & Adobe Photoshop CS6
3. **CHƯƠNG 3**: Hệ thống Thông tin Địa lý (GIS) & Dữ liệu không gian
4. **CHƯƠNG 4**: Công nghệ Thông tin & ICT trong Nông nghiệp
5. **PHỤ LỤC**: Bảng tổng hợp phím tắt, thuộc tính & mẹo ghi nhớ nhanh

---

"""

    for cat_code, cat_info in categories.items():
        md_content += f"\n## {cat_info['title']}\n\n"
        md_content += cat_info['summary'] + "\n"
        md_content += f"### 📝 Chi Tiết {len(cat_info['items'])} Câu Hỏi & Khái Niệm Trọng Tâm:\n\n"

        for idx, item in enumerate(cat_info['items'], 1):
            md_content += f"#### {idx}. {item['question']}\n"
            md_content += f"- **Đáp án chuẩn**: `{item['answer']}`\n"
            md_content += f"- **Giải thích bản chất**: {item['explanation']}\n"
            md_content += f"- **{item['memory_hook']}**\n\n"

        md_content += "---\n"

    # Add appendix
    md_content += """
## 💡 PHỤ LỤC: BẢNG TRA CỨU NHANH PHÍM TẮT & TỪ KHÓA CHO NOTEBOOK LM

| Từ khóa / Phím tắt | Ý nghĩa & Chức năng | Phân loại |
| :--- | :--- | :--- |
| `Ctrl + Shift + I` | Nghịch đảo vùng chọn (Invert Selection) | Photoshop CS6 |
| `Phím L` | Lasso Tool - Tạo vùng chọn tự do | Photoshop CS6 |
| `History Window` | Lưu tối đa 20 thao tác gần nhất | Photoshop CS6 |
| `CMYK` | Chế độ màu in ấn vật lý (K = Màu Đen) | Đồ họa |
| `RGB` | Chế độ màu hiển thị màn hình thiết bị điện tử | Đồ họa |
| `Tolerance` | Mức chấp nhận màu (càng lớn vùng chọn càng rộng) | Photoshop CS6 |
| `display: none` | Ẩn hoàn toàn phần tử khỏi trang web | CSS |
| `font-weight: bold` | Làm chữ in đậm | CSS |
| `text-transform: uppercase` | Biến đổi toàn bộ chữ thành in hoa | CSS |
| `WordPress` | CMS mã nguồn mở viết bằng ngôn ngữ PHP | Web Tech |
| `Mô hình Vector` | Biểu diễn bằng Điểm, Đường, Vùng (ít dung lượng) | GIS |
| `Mô hình Raster` | Biểu diễn bằng Ma trận Ô lưới Pixel (tốn dung lượng) | GIS |
| `DEM` | Mô hình cao độ số biểu diễn dạng Raster | GIS |
| `Chồng xếp (Overlay)` | Kết hợp các lớp bản đồ lọc đối tượng | GIS |
| `Cảm biến Nitơ` | Quản lý dinh dưỡng, tránh thừa/thiếu phân bón | ICT Nông nghiệp |
| `WSN` | Mạng cảm biến không dây đo đạc thông số môi trường | ICT Nông nghiệp |
"""

    output_path = 'Ly_Thuyet_Tong_Hop_Tin_Hoc_Dau_Ra.md'
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(md_content)

    print(f"Successfully generated {output_path} with {len(md_content)} chars!")

if __name__ == '__main__':
    generate_notebooklm_md()
