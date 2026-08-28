const FLASHCARD_DATA = [
  {
    "id": 1,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập chiều rộng cho một phần tử ta dùng thuộc tính nào?",
    "answer": "width",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập chiều ...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập chiều ..."
  },
  {
    "id": 2,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Nếu bạn cảm thấy tắt tất cả các tính năng phát hiện phối hợp Hà Nội, bạn có thể sử dụng tên vùng thuộc tính nào?",
    "answer": "Dòng` *(Theo ngữ cảnh trên màn hình)*",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nếu bạn cảm thấy tắt tất cả cá...",
    "memory_hook": "💡 Mẹo nhớ: Nếu bạn cảm thấy tắt tất cả cá..."
  },
  {
    "id": 3,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các phân tích của FAO theo dõi các điều kiện khí hậu và sự thay đổi trên toàn thế giới bằng cách sử dụng những vệ tinh nào?",
    "answer": "Tất cả đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các phân tích của FAO theo dõi...",
    "memory_hook": "💡 Mẹo nhớ: Các phân tích của FAO theo dõi..."
  },
  {
    "id": 4,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ HTML <input type=\"button\"> dùng để làm gì?",
    "answer": "Tạo một nút lệnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ HTML <input type=\"button\">...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ HTML <input type=\"button\">..."
  },
  {
    "id": 5,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Hiển thị nội dung văn bản đậm để soạn thảo (in đậm) là thẻ nào?",
    "answer": "<STRONG>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Hiển thị nội dung văn bản đậm ...",
    "memory_hook": "💡 Mẹo nhớ: Hiển thị nội dung văn bản đậm ..."
  },
  {
    "id": 6,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "“GSM” / “GMS” viết tắt của cụm từ gì trong đo lường định lượng giấy?",
    "answer": "Grams per Square Meter",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của “GSM” / “GMS” viết tắt của cụm...",
    "memory_hook": "💡 Mẹo nhớ: “GSM” / “GMS” viết tắt của cụm..."
  },
  {
    "id": 7,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các phân tích của FAO theo dõi các điều kiện khí hậu và sự thay đổi trên toàn thế giới bằng cách sử dụng vệ tinh nào?",
    "answer": "NOAA",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các phân tích của FAO theo dõi...",
    "memory_hook": "💡 Mẹo nhớ: Các phân tích của FAO theo dõi..."
  },
  {
    "id": 8,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Canh tác chính xác qua công nghệ vệ tinh sử dụng những công nghệ nào?",
    "answer": "Tất cả đáp án trên đều sai",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Canh tác chính xác qua công ng...",
    "memory_hook": "💡 Mẹo nhớ: Canh tác chính xác qua công ng..."
  },
  {
    "id": 9,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để tạo hiệu ứng màu chữ cho đường link sang màu đỏ khi rê chuột lên ta dùng cú pháp nào?",
    "answer": "a:hover { color: red; }",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để tạo hiệu ứng màu...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để tạo hiệu ứng màu..."
  },
  {
    "id": 10,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Tổ hợp phím tắt Shift + Tab có tác dụng làm gì?",
    "answer": "Ẩn / Hiện tab trước đó",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tổ hợp phím tắt Shift + Tab có...",
    "memory_hook": "💡 Mẹo nhớ: Tổ hợp phím tắt Shift + Tab có..."
  },
  {
    "id": 11,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "WSN là gì?",
    "answer": "Mạng cảm biến không dây",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của WSN là gì?...",
    "memory_hook": "💡 Mẹo nhớ: WSN là gì?..."
  },
  {
    "id": 12,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Mạng cảm biến không dây (WSN) là gì?",
    "answer": "Là các thiết bị được người nông dân sử dụng để thu thập hoạt động nông sản",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mạng cảm biến không dây (WSN) ...",
    "memory_hook": "💡 Mẹo nhớ: Mạng cảm biến không dây (WSN) ..."
  },
  {
    "id": 13,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Ngôn ngữ siêu văn bản được viết tắt là gì?",
    "answer": "HTML",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ngôn ngữ siêu văn bản được viế...",
    "memory_hook": "💡 Mẹo nhớ: Ngôn ngữ siêu văn bản được viế..."
  },
  {
    "id": 14,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Tên miền gồm nhiều trường được phân tách nhau bởi ký hiệu nào?",
    "answer": "Dấu chấm (.)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tên miền gồm nhiều trường được...",
    "memory_hook": "💡 Mẹo nhớ: Tên miền gồm nhiều trường được..."
  },
  {
    "id": 15,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Có bao nhiêu bài toán phân tích chồng lớp trong GIS?",
    "answer": "2",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Có bao nhiêu bài toán phân tíc...",
    "memory_hook": "💡 Mẹo nhớ: Có bao nhiêu bài toán phân tíc..."
  },
  {
    "id": 16,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để ghép các đối tượng được lưu trong các layer khác nhau từ các file tài liệu khác nhau thì ta có thể làm như thế nào?",
    "answer": "Cả hai đáp án đều đúng (Dùng thao tác kéo layer trong Layer palette hoặc kéo layer từ cửa sổ hiển thị)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để ghép các đối tượng được lưu...",
    "memory_hook": "💡 Mẹo nhớ: Để ghép các đối tượng được lưu..."
  },
  {
    "id": 17,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để cuộn xem hình ảnh mà kích thước hình ảnh lớn hơn cửa sổ hiển thị nó ta làm thế nào?",
    "answer": "Cả hai thao tác đều đúng (Dùng công cụ Hand hoặc giữ phím Space Bar)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để cuộn xem hình ảnh mà kích t...",
    "memory_hook": "💡 Mẹo nhớ: Để cuộn xem hình ảnh mà kích t..."
  },
  {
    "id": 18,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Muốn gộp các lớp mới (các layer) thành một layer ta dùng tổ hợp phím nào trong Photoshop?",
    "answer": "Ctrl + Shift + E",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Muốn gộp các lớp mới (các laye...",
    "memory_hook": "💡 Mẹo nhớ: Muốn gộp các lớp mới (các laye..."
  },
  {
    "id": 19,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Vẽ biểu đồ, cảnh báo chính xác cung cấp một lượng thông tin cho nông dân dựa trên quy trình sản xuất. Vậy nó không thể sai lệch thông tin nào dưới đây?",
    "answer": "Chuẩn dữ liệu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Vẽ biểu đồ, cảnh báo chính xác...",
    "memory_hook": "💡 Mẹo nhớ: Vẽ biểu đồ, cảnh báo chính xác..."
  },
  {
    "id": 20,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thuộc tính của dữ liệu vector được thể hiện dạng nào sau đây?",
    "answer": "Dạng điểm",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thuộc tính của dữ liệu vector ...",
    "memory_hook": "💡 Mẹo nhớ: Thuộc tính của dữ liệu vector ..."
  },
  {
    "id": 21,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thứ tự ưu tiên áp dụng định dạng khi sử dụng các loại CSS (từ cao đến thấp) là gì?",
    "answer": "Inline Style > Internal Style Sheet > External Style Sheet > Browser default",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thứ tự ưu tiên áp dụng định dạ...",
    "memory_hook": "💡 Mẹo nhớ: Thứ tự ưu tiên áp dụng định dạ..."
  },
  {
    "id": 22,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong URL, phần định danh giao thức và tên tài nguyên được phân biệt bởi ký hiệu nào?",
    "answer": "Hai dấu gạch chéo (//)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong URL, phần định danh giao...",
    "memory_hook": "💡 Mẹo nhớ: Trong URL, phần định danh giao..."
  },
  {
    "id": 23,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Việc thiết kế và thực hiện WSN đòi hỏi những tính năng quan trọng nào?",
    "answer": "Tất cả các đáp án trên đều đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Việc thiết kế và thực hiện WSN...",
    "memory_hook": "💡 Mẹo nhớ: Việc thiết kế và thực hiện WSN..."
  },
  {
    "id": 24,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Trong truy vấn dữ liệu từ không gian, yếu tố quan trọng ảnh hưởng đến kết quả truy vấn là gì?",
    "answer": "Mối quan hệ không gian giữa các đối tượng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong truy vấn dữ liệu từ khôn...",
    "memory_hook": "💡 Mẹo nhớ: Trong truy vấn dữ liệu từ khôn..."
  },
  {
    "id": 25,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Ứng dụng nào của CNTT và truyền thông giúp người sản xuất nông nghiệp có cơ hội tiếp cận kiến thức từ nghiên cứu?",
    "answer": "Hệ thống eLearning",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ứng dụng nào của CNTT và truyề...",
    "memory_hook": "💡 Mẹo nhớ: Ứng dụng nào của CNTT và truyề..."
  },
  {
    "id": 26,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, để định dạng tên font chữ cho đoạn văn bản là ‘Arial’ ta dùng cú pháp nào?",
    "answer": "<font face=\"Arial\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, để định dạng tên f...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, để định dạng tên f..."
  },
  {
    "id": 27,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "WSN là viết tắt của cụm từ nào?",
    "answer": "Wireless Sensor Network",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của WSN là viết tắt của cụm từ nào...",
    "memory_hook": "💡 Mẹo nhớ: WSN là viết tắt của cụm từ nào..."
  },
  {
    "id": 28,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong cấu trúc một tài liệu HTML, phần định nghĩa các mô tả về trang web (phần thông tin không hiển thị trực tiếp) được đặt trong thẻ nào?",
    "answer": "Cặp thẻ <head>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong cấu trúc một tài liệu HT...",
    "memory_hook": "💡 Mẹo nhớ: Trong cấu trúc một tài liệu HT..."
  },
  {
    "id": 29,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Quản lý thủy lợi DOQ là một tính năng của hệ thống nào?",
    "answer": "GIS",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Quản lý thủy lợi DOQ là một tí...",
    "memory_hook": "💡 Mẹo nhớ: Quản lý thủy lợi DOQ là một tí..."
  },
  {
    "id": 30,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào menu Select / Inverse trong Photoshop có tác dụng gì?",
    "answer": "Nghịch đảo vùng chọn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào menu Select / Inv...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào menu Select / Inv..."
  },
  {
    "id": 31,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để chỉ thiết lập duy nhất kiểu dáng của đường biên trên ta dùng thuộc tính nào?",
    "answer": "border-top-style",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để chỉ thiết lập du...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để chỉ thiết lập du..."
  },
  {
    "id": 32,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Dòng nào sau đây tuân theo đúng cú pháp định dạng của CSS?",
    "answer": "body { color: black; }",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dòng nào sau đây tuân theo đún...",
    "memory_hook": "💡 Mẹo nhớ: Dòng nào sau đây tuân theo đún..."
  },
  {
    "id": 33,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ <input type=\"text\"> dùng để làm gì trong HTML?",
    "answer": "Tạo một ô text để nhập dữ liệu 1 dòng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ <input type=\"text\"> dùng đ...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ <input type=\"text\"> dùng đ..."
  },
  {
    "id": 34,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng nào tạo hiệu ứng phủ màu phẳng/trơn cho lớp ảnh (layer) trong Photoshop?",
    "answer": "Color Overlay",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng nào tạo hiệu ứng phủ...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng nào tạo hiệu ứng phủ..."
  },
  {
    "id": 35,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Để biểu diễn một điểm trong mô hình cấu trúc Spaghetti, ta làm thế nào?",
    "answer": "Sử dụng một cặp tọa độ (x, y)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để biểu diễn một điểm trong mô...",
    "memory_hook": "💡 Mẹo nhớ: Để biểu diễn một điểm trong mô..."
  },
  {
    "id": 36,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ HTML nào sau đây cho định dạng đoạn tiêu đề (đề mục) kích thước nhỏ nhất?",
    "answer": "<h6>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ HTML nào sau đây cho định ...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ HTML nào sau đây cho định ..."
  },
  {
    "id": 37,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Ảnh trong máy tính được tạo bởi yếu tố nào?",
    "answer": "Các pixel (Điểm ảnh)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ảnh trong máy tính được tạo bở...",
    "memory_hook": "💡 Mẹo nhớ: Ảnh trong máy tính được tạo bở..."
  },
  {
    "id": 38,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Muốn làm mờ đối tượng nào đó trong Photoshop ta KHÔNG THỂ sử dụng cách nào?",
    "answer": "Chọn Eraser Tool > Opacity: 100%",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Muốn làm mờ đối tượng nào đó t...",
    "memory_hook": "💡 Mẹo nhớ: Muốn làm mờ đối tượng nào đó t..."
  },
  {
    "id": 39,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Một trong những thuận lợi khi chia sẻ dữ liệu người nông dân thu thập được là gì?",
    "answer": "Dữ liệu thu thập được truyền tải nhanh và rộng rãi",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Một trong những thuận lợi khi ...",
    "memory_hook": "💡 Mẹo nhớ: Một trong những thuận lợi khi ..."
  },
  {
    "id": 40,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, tạo một nút submit biểu thị trạng thái có tên “Tìm kiếm” được mã hóa như thế nào?",
    "answer": "<input type=\"submit\" value=\"Tìm kiếm\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, tạo một nút submit...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, tạo một nút submit..."
  },
  {
    "id": 41,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Trên hình ảnh đã có vùng chọn, việc tạo một vùng chọn mới có giữ phím Alt sẽ cho kết quả gì?",
    "answer": "Loại bỏ phần giao của hai vùng chọn (Trừ vùng chọn)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trên hình ảnh đã có vùng chọn,...",
    "memory_hook": "💡 Mẹo nhớ: Trên hình ảnh đã có vùng chọn,..."
  },
  {
    "id": 42,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "ICT có thể giúp ngành nông nghiệp tiết kiệm chi phí và tăng hiệu quả vì lý do nào?",
    "answer": "Tất cả các phương án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của ICT có thể giúp ngành nông ngh...",
    "memory_hook": "💡 Mẹo nhớ: ICT có thể giúp ngành nông ngh..."
  },
  {
    "id": 43,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Điều nào dưới đây là một ví dụ về phân tích không gian trong GIS?",
    "answer": "Tính toán bản đồ rủi ro thiên tai cho một vùng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Điều nào dưới đây là một ví dụ...",
    "memory_hook": "💡 Mẹo nhớ: Điều nào dưới đây là một ví dụ..."
  },
  {
    "id": 44,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Muốn vẽ đường thẳng ngang, dọc hoặc nghiêng góc 45 độ bằng công cụ Pen Tool ta kết hợp phím nào?",
    "answer": "Nhấn giữ phím Shift",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Muốn vẽ đường thẳng ngang, dọc...",
    "memory_hook": "💡 Mẹo nhớ: Muốn vẽ đường thẳng ngang, dọc..."
  },
  {
    "id": 45,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Gradient Overlay tạo hiệu ứng gì cho lớp ảnh (layer)?",
    "answer": "Tạo hiệu ứng chuyển màu trên phần ảnh của lớp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Gradient Overlay tạo...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Gradient Overlay tạo..."
  },
  {
    "id": 46,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Tổ chức nào tạo ra các chuẩn Web (Web Standards)?",
    "answer": "World Wide Web Consortium (W3C)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tổ chức nào tạo ra các chuẩn W...",
    "memory_hook": "💡 Mẹo nhớ: Tổ chức nào tạo ra các chuẩn W..."
  },
  {
    "id": 47,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Các thiết bị nào sau đây hỗ trợ cho việc nhập dữ liệu trong Hệ thống thông tin địa lý (GIS)?",
    "answer": "Bàn số hóa, máy quét (Scanner)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các thiết bị nào sau đây hỗ tr...",
    "memory_hook": "💡 Mẹo nhớ: Các thiết bị nào sau đây hỗ tr..."
  },
  {
    "id": 48,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Mô hình GRID được thành lập trên cơ sở ghép nối các phần tử như thế nào?",
    "answer": "Các ô lưới hình vuông",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mô hình GRID được thành lập tr...",
    "memory_hook": "💡 Mẹo nhớ: Mô hình GRID được thành lập tr..."
  },
  {
    "id": 49,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Với mỗi chiều dài vị trí bất kỳ, mặt Trái Đất được chia thành bao nhiêu múi chiếu 6 độ?",
    "answer": "60 múi",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Với mỗi chiều dài vị trí bất k...",
    "memory_hook": "💡 Mẹo nhớ: Với mỗi chiều dài vị trí bất k..."
  },
  {
    "id": 50,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Điều nào sau đây là đúng đối với phép chiếu Gauss - Kruger?",
    "answer": "Ellipsoid Trái Đất tiếp xúc bề mặt theo hình trụ ngang",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Điều nào sau đây là đúng đối v...",
    "memory_hook": "💡 Mẹo nhớ: Điều nào sau đây là đúng đối v..."
  },
  {
    "id": 51,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Các công nghệ tích hợp dữ liệu và phần mềm mô hình hóa giúp các tổ chức đạt được lợi ích gì?",
    "answer": "Sử dụng công nghệ mới một cách linh hoạt hơn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các công nghệ tích hợp dữ liệu...",
    "memory_hook": "💡 Mẹo nhớ: Các công nghệ tích hợp dữ liệu..."
  },
  {
    "id": 52,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Ứng dụng giúp thu thập dữ liệu hiện trường một cách hiệu quả là gì?",
    "answer": "FormBuilder",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ứng dụng giúp thu thập dữ liệu...",
    "memory_hook": "💡 Mẹo nhớ: Ứng dụng giúp thu thập dữ liệu..."
  },
  {
    "id": 53,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Ứng dụng giúp thu thập dữ liệu và chia sẻ tri thức về nông thôn là gì?",
    "answer": "VERCON",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ứng dụng giúp thu thập dữ liệu...",
    "memory_hook": "💡 Mẹo nhớ: Ứng dụng giúp thu thập dữ liệu..."
  },
  {
    "id": 54,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Mạng nào cho phép chia sẻ tệp tin và tài nguyên?",
    "answer": "Mạng máy tính (LAN / Internet)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mạng nào cho phép chia sẻ tệp ...",
    "memory_hook": "💡 Mẹo nhớ: Mạng nào cho phép chia sẻ tệp ..."
  },
  {
    "id": 55,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Bộ chọn các đối tượng dạng màu theo màu tương đồng nhau thì nên dùng công cụ vùng chọn nào?",
    "answer": "Magic Wand Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Bộ chọn các đối tượng dạng màu...",
    "memory_hook": "💡 Mẹo nhớ: Bộ chọn các đối tượng dạng màu..."
  },
  {
    "id": 56,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Vai trò của ICT đối với các dịch vụ tư vấn và khuyến nông gồm những gì?",
    "answer": "Cả ba đều đúng (Hỗ trợ tiếp cận, cảnh báo và khuyến cáo hiệu quả hơn)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Vai trò của ICT đối với các dị...",
    "memory_hook": "💡 Mẹo nhớ: Vai trò của ICT đối với các dị..."
  },
  {
    "id": 57,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đặc điểm của mô hình DEM được biểu diễn thông qua các đường bình độ là gì?",
    "answer": "Các điểm có cùng độ cao nằm trên cùng một đường bình độ",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đặc điểm của mô hình DEM được ...",
    "memory_hook": "💡 Mẹo nhớ: Đặc điểm của mô hình DEM được ..."
  },
  {
    "id": 58,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, thuộc tính font-style được dùng để làm gì?",
    "answer": "Thiết lập kiểu chữ in nghiêng cho văn bản",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, thuộc tính font-sty...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, thuộc tính font-sty..."
  },
  {
    "id": 59,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đầu ra là tập tạo ra cho in đệm trong GIS:",
    "answer": "<48>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đầu ra là tập tạo ra cho in đệ...",
    "memory_hook": "💡 Mẹo nhớ: Đầu ra là tập tạo ra cho in đệ..."
  },
  {
    "id": 60,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Tăng năng suất nông nghiệp theo cách thông minh thích ứng khí hậu đòi hỏi phải đầu tư lớn vào yếu tố nào?",
    "answer": "Phát triển ngành nông nghiệp công nghệ cao",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tăng năng suất nông nghiệp the...",
    "memory_hook": "💡 Mẹo nhớ: Tăng năng suất nông nghiệp the..."
  },
  {
    "id": 61,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Cách mạng Xanh bắt nguồn từ quốc gia nào?",
    "answer": "Mexico",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Cách mạng Xanh bắt nguồn từ qu...",
    "memory_hook": "💡 Mẹo nhớ: Cách mạng Xanh bắt nguồn từ qu..."
  },
  {
    "id": 62,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, khai báo padding-bottom: 20px có nghĩa là gì?",
    "answer": "Định dạng khoảng đệm phía dưới 20px",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, khai báo padding-bo...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, khai báo padding-bo..."
  },
  {
    "id": 63,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Các quốc gia ở khu vực gần xích đạo thường sử dụng phép chiếu nào?",
    "answer": "Phép chiếu mặt trụ",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các quốc gia ở khu vực gần xíc...",
    "memory_hook": "💡 Mẹo nhớ: Các quốc gia ở khu vực gần xíc..."
  },
  {
    "id": 64,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Dùng một lớp bản đồ để biểu diễn trạm vòi chữa cháy, lớp đó nên dùng kiểu dữ liệu nào thích hợp nhất?",
    "answer": "Dạng điểm (Point)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dùng một lớp bản đồ để biểu di...",
    "memory_hook": "💡 Mẹo nhớ: Dùng một lớp bản đồ để biểu di..."
  },
  {
    "id": 65,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để chọn các đối tượng hình vuông / chữ nhật trong Photoshop nên dùng công cụ nào?",
    "answer": "Rectangular Marquee Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để chọn các đối tượng hình vuô...",
    "memory_hook": "💡 Mẹo nhớ: Để chọn các đối tượng hình vuô..."
  },
  {
    "id": 66,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Lượng carbon hữu cơ có trong đất phụ thuộc vào những yếu tố nào?",
    "answer": "Tất cả các yếu tố trên (Lượng nước, loại đất, phương pháp canh tác)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Lượng carbon hữu cơ có trong đ...",
    "memory_hook": "💡 Mẹo nhớ: Lượng carbon hữu cơ có trong đ..."
  },
  {
    "id": 67,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Làm thế nào để thêm màu nền cho tất cả các phần tử <h1> trong CSS?",
    "answer": "h1 { background-color: #FFFFFF; }",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Làm thế nào để thêm màu nền ch...",
    "memory_hook": "💡 Mẹo nhớ: Làm thế nào để thêm màu nền ch..."
  },
  {
    "id": 68,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Dodge Tool trong Photoshop dùng để làm gì?",
    "answer": "Tạo độ sáng / làm sáng vùng ảnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Dodge Tool trong Photo...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Dodge Tool trong Photo..."
  },
  {
    "id": 69,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong các thông tin sau, thông tin nào KHÔNG PHẢI là thuộc tính của dữ liệu không gian?",
    "answer": "Hành động",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong các thông tin sau, thông...",
    "memory_hook": "💡 Mẹo nhớ: Trong các thông tin sau, thông..."
  },
  {
    "id": 70,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thiết bị nào hỗ trợ cho việc lưu trữ dữ liệu địa lý?",
    "answer": "Tất cả các đáp án trên (Đĩa mềm, Ổ cứng di động, Đĩa CD)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thiết bị nào hỗ trợ cho việc l...",
    "memory_hook": "💡 Mẹo nhớ: Thiết bị nào hỗ trợ cho việc l..."
  },
  {
    "id": 71,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Lý do nào dưới đây KHÔNG PHẢI là bài toán phân tích mạng lưới trong GIS?",
    "answer": "Truyền tuyến đường truyền (VRP)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Lý do nào dưới đây KHÔNG PHẢI ...",
    "memory_hook": "💡 Mẹo nhớ: Lý do nào dưới đây KHÔNG PHẢI ..."
  },
  {
    "id": 72,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong truy vấn dữ liệu thuộc tính, có 5 quốc gia có GDP bình quân vượt trên 100,000 USD. Kết quả thu về sẽ được thể hiện như thế nào?",
    "answer": "5 Record được chọn (5 hàng dữ liệu)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong truy vấn dữ liệu thuộc t...",
    "memory_hook": "💡 Mẹo nhớ: Trong truy vấn dữ liệu thuộc t..."
  },
  {
    "id": 73,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Độ dốc (Slope) được định nghĩa là thế nào?",
    "answer": "Là sự chênh cao giữa mặt nghiêng và mặt ngang",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Độ dốc (Slope) được định nghĩa...",
    "memory_hook": "💡 Mẹo nhớ: Độ dốc (Slope) được định nghĩa..."
  },
  {
    "id": 74,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Thao tác nào dưới đây đúng để sử dụng công cụ Lasso Tool?",
    "answer": "Click và rê chuột trái liên tục để vẽ vùng chọn tự do",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác nào dưới đây đúng để ...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác nào dưới đây đúng để ..."
  },
  {
    "id": 75,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Công cụ nào có thể phổ biến kết quả sau khi phân tích dữ liệu đến những người dân?",
    "answer": "Tất cả các phương án trên (GPS, GIS, Wifi và SMS)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ nào có thể phổ biến kế...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ nào có thể phổ biến kế..."
  },
  {
    "id": 76,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Tốt nhất nên sử dụng mô hình dữ liệu Raster khi muốn thực hiện các phép đo chính xác. Phát biểu này Đúng hay Sai?",
    "answer": "Sai",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tốt nhất nên sử dụng mô hình d...",
    "memory_hook": "💡 Mẹo nhớ: Tốt nhất nên sử dụng mô hình d..."
  },
  {
    "id": 77,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Sao chép một layer trong Photoshop ta dùng tổ hợp phím tắt nào?",
    "answer": "Ctrl + J",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Sao chép một layer trong Photo...",
    "memory_hook": "💡 Mẹo nhớ: Sao chép một layer trong Photo..."
  },
  {
    "id": 78,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Đường lưới trong Photoshop & Portable có màu gì?",
    "answer": "Xanh lơ",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đường lưới trong Photoshop & P...",
    "memory_hook": "💡 Mẹo nhớ: Đường lưới trong Photoshop & P..."
  },
  {
    "id": 79,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, làm sao để mỗi từ trong 1 dòng đều viết hoa ký tự đầu tiên?",
    "answer": "text-transform: capitalize;` *(Lưu ý: `uppercase` là viết hoa toàn bộ ký tự)*",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, làm sao để mỗi từ t...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, làm sao để mỗi từ t..."
  },
  {
    "id": 80,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để quay lại một số bước trước đó đã thực hiện trong Photoshop ta cần sử dụng tổ hợp phím tắt nào?",
    "answer": "Ctrl + Z` *(hoặc `Ctrl + Alt + Z` đối với bản cũ)*",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để quay lại một số bước trước ...",
    "memory_hook": "💡 Mẹo nhớ: Để quay lại một số bước trước ..."
  },
  {
    "id": 81,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trang Web (Web page) là gì?",
    "answer": "Tất cả đều đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trang Web (Web page) là gì?...",
    "memory_hook": "💡 Mẹo nhớ: Trang Web (Web page) là gì?..."
  },
  {
    "id": 82,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Lasso Tool trong Photoshop có chức năng gì?",
    "answer": "Công cụ tạo vùng chọn tự do",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Lasso Tool trong Photo...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Lasso Tool trong Photo..."
  },
  {
    "id": 83,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Sản phẩm nào không phải là sản phẩm của thiết kế đồ họa máy tính?",
    "answer": "Tranh sơn dầu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Sản phẩm nào không phải là sản...",
    "memory_hook": "💡 Mẹo nhớ: Sản phẩm nào không phải là sản..."
  },
  {
    "id": 84,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Mã màu #FFFFFF là mã màu gì trong Photoshop?",
    "answer": "Màu trắng (White)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mã màu #FFFFFF là mã màu gì tr...",
    "memory_hook": "💡 Mẹo nhớ: Mã màu #FFFFFF là mã màu gì tr..."
  },
  {
    "id": 85,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Định dạng file chuẩn của Photoshop là gì?",
    "answer": "PSD (.psd)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Định dạng file chuẩn của Photo...",
    "memory_hook": "💡 Mẹo nhớ: Định dạng file chuẩn của Photo..."
  },
  {
    "id": 86,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "WSN / WSNS là viết tắt của cụm từ gì?",
    "answer": "Mạng cảm biến không dây (Wireless Sensor Network)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của WSN / WSNS là viết tắt của cụm...",
    "memory_hook": "💡 Mẹo nhớ: WSN / WSNS là viết tắt của cụm..."
  },
  {
    "id": 87,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Dữ liệu GIS được lưu giữ trong máy tính dưới dạng nào?",
    "answer": "Số nhị phân (Binary)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dữ liệu GIS được lưu giữ trong...",
    "memory_hook": "💡 Mẹo nhớ: Dữ liệu GIS được lưu giữ trong..."
  },
  {
    "id": 88,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ HTML nào định dạng tiêu đề (đề mục) kích thước nhỏ nhất?",
    "answer": "<h6>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ HTML nào định dạng tiêu đề...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ HTML nào định dạng tiêu đề..."
  },
  {
    "id": 89,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Hai mô hình dữ liệu chính được sử dụng trong GIS là Vector và Raster. Đặc điểm nào đúng cho mô hình Vector?",
    "answer": "Thích hợp cho các sự vật, đối tượng có ranh giới rõ ràng / mô tả ranh giới",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Hai mô hình dữ liệu chính được...",
    "memory_hook": "💡 Mẹo nhớ: Hai mô hình dữ liệu chính được..."
  },
  {
    "id": 90,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, để gộp 2 hay nhiều dòng liên tiếp trong cùng 1 cột của bảng thành 1 dòng duy nhất ta dùng thuộc tính nào?",
    "answer": "rowspan",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, để gộp 2 hay nhiều...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, để gộp 2 hay nhiều..."
  },
  {
    "id": 91,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Định dạng tệp tin mặc định khi lưu dự án trong Photoshop là gì?",
    "answer": "PSD (.psd)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Định dạng tệp tin mặc định khi...",
    "memory_hook": "💡 Mẹo nhớ: Định dạng tệp tin mặc định khi..."
  },
  {
    "id": 92,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Để liên kết tới External Style sheet ta sử dụng thẻ nào?",
    "answer": "<link>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để liên kết tới External Style...",
    "memory_hook": "💡 Mẹo nhớ: Để liên kết tới External Style..."
  },
  {
    "id": 93,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập kiểu dáng của cả 4 đường viền cho một thành phần trong một khối, ta sử dụng thuộc tính nào?",
    "answer": "border-style",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập kiểu d...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập kiểu d..."
  },
  {
    "id": 94,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Điền vào chỗ trống: Nhờ có ICT, dịch vụ tư vấn có thể khai thác phạm vi chuyên môn... và cung cấp tri thức chuyên...",
    "answer": "và cung cấp tri thức chuyên môn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Điền vào chỗ trống: Nhờ có ICT...",
    "memory_hook": "💡 Mẹo nhớ: Điền vào chỗ trống: Nhờ có ICT..."
  },
  {
    "id": 95,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Nếu bạn cần tìm tất cả các tỉnh thành giáp với thành phố Hà Nội, bạn có thể sử dụng truy vấn thuộc tính. Phát biểu này Đúng hay Sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nếu bạn cần tìm tất cả các tỉn...",
    "memory_hook": "💡 Mẹo nhớ: Nếu bạn cần tìm tất cả các tỉn..."
  },
  {
    "id": 96,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Các đường vĩ tuyến có đặc điểm gì?",
    "answer": "Là các đường tròn trên hướng Đông - Tây",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các đường vĩ tuyến có đặc điểm...",
    "memory_hook": "💡 Mẹo nhớ: Các đường vĩ tuyến có đặc điểm..."
  },
  {
    "id": 97,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Công nghệ vệ tinh sử dụng những công nghệ nào sau đây?",
    "answer": "GPS và GIS",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công nghệ vệ tinh sử dụng nhữn...",
    "memory_hook": "💡 Mẹo nhớ: Công nghệ vệ tinh sử dụng nhữn..."
  },
  {
    "id": 98,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Năng suất nông nghiệp theo cách thông minh thích ứng với biến đổi khí hậu đòi hỏi phải đầu tư vào yếu tố nào?",
    "answer": "Phát triển nguồn nhân lực nông nghiệp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Năng suất nông nghiệp theo các...",
    "memory_hook": "💡 Mẹo nhớ: Năng suất nông nghiệp theo các..."
  },
  {
    "id": 99,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Số nhóm ứng dụng của GIS là bao nhiêu?",
    "answer": "4",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Số nhóm ứng dụng của GIS là ba...",
    "memory_hook": "💡 Mẹo nhớ: Số nhóm ứng dụng của GIS là ba..."
  },
  {
    "id": 100,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Dữ liệu GIS là dữ liệu về một vùng hoặc một khu vực nào đó trên Trái Đất của chúng ta. Điều này đúng hay sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dữ liệu GIS là dữ liệu về một ...",
    "memory_hook": "💡 Mẹo nhớ: Dữ liệu GIS là dữ liệu về một ..."
  },
  {
    "id": 101,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ HTML nào tạo ra chữ gạch chân?",
    "answer": "<u>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ HTML nào tạo ra chữ gạch c...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ HTML nào tạo ra chữ gạch c..."
  },
  {
    "id": 102,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Nếu bạn muốn xác định khu vực dân cư nào của một thành phố nằm trong khu vực có mức độ tiếng ồn cao, loại chồng lớp nào bạn sẽ thực hiện?",
    "answer": "Chồng lớp điểm",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nếu bạn muốn xác định khu vực ...",
    "memory_hook": "💡 Mẹo nhớ: Nếu bạn muốn xác định khu vực ..."
  },
  {
    "id": 103,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đặc điểm của dữ liệu RASTER là gì?",
    "answer": "Phụ thuộc vào độ phân giải không gian",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đặc điểm của dữ liệu RASTER là...",
    "memory_hook": "💡 Mẹo nhớ: Đặc điểm của dữ liệu RASTER là..."
  },
  {
    "id": 104,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, để tạo một dòng trong bảng cho trang Web ta dùng thẻ nào?",
    "answer": "<tr>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, để tạo một dòng tr...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, để tạo một dòng tr..."
  },
  {
    "id": 105,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Phần mềm nào dưới đây là trình duyệt Web?",
    "answer": "Google Chrome",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Phần mềm nào dưới đây là trình...",
    "memory_hook": "💡 Mẹo nhớ: Phần mềm nào dưới đây là trình..."
  },
  {
    "id": 106,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Drop Shadow tạo hiệu ứng gì cho lớp ảnh (layer)?",
    "answer": "Tạo hiệu ứng bóng đổ bên ngoài phần ảnh của lớp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Drop Shadow tạo hiệu...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Drop Shadow tạo hiệu..."
  },
  {
    "id": 107,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thuộc tính nào làm chữ trong thẻ <p> trở thành chữ in đậm?",
    "answer": "font-weight: bold",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thuộc tính nào làm chữ trong t...",
    "memory_hook": "💡 Mẹo nhớ: Thuộc tính nào làm chữ trong t..."
  },
  {
    "id": 108,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Khi xem xét cách tốt nhất để phát triển hạ tầng viễn thông giá cả phải chăng ở các nước đang phát triển, cần thực hiện bao nhiêu bước?",
    "answer": "4 bước",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Khi xem xét cách tốt nhất để p...",
    "memory_hook": "💡 Mẹo nhớ: Khi xem xét cách tốt nhất để p..."
  },
  {
    "id": 109,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào menu Select / Save Selection để làm gì?",
    "answer": "Lưu vùng chọn đã chọn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào menu Select / Sav...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào menu Select / Sav..."
  },
  {
    "id": 110,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ nào sau đây tạo độ sắc nét cho vùng ảnh trong Photoshop?",
    "answer": "Sharpen Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ nào sau đây tạo độ sắc...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ nào sau đây tạo độ sắc..."
  },
  {
    "id": 111,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Hiện nay Việt Nam đang sử dụng Ellipsoid nào cho hệ tọa độ quốc gia?",
    "answer": "Ellipsoid WGS 84",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Hiện nay Việt Nam đang sử dụng...",
    "memory_hook": "💡 Mẹo nhớ: Hiện nay Việt Nam đang sử dụng..."
  },
  {
    "id": 112,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Ảnh chụp từ vệ tinh Landsat là một ví dụ về ảnh Raster. Đúng hay sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ảnh chụp từ vệ tinh Landsat là...",
    "memory_hook": "💡 Mẹo nhớ: Ảnh chụp từ vệ tinh Landsat là..."
  },
  {
    "id": 113,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Điền vào chỗ trống: Nhờ có ICT, dịch vụ tư vấn có thể khai thác phạm vi chuyên môn... và cung cấp lời khuyên cụ thể, chính xác hơn.",
    "answer": "Rộng hơn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Điền vào chỗ trống: Nhờ có ICT...",
    "memory_hook": "💡 Mẹo nhớ: Điền vào chỗ trống: Nhờ có ICT..."
  },
  {
    "id": 114,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để liên kết các layer với nhau ta dùng tổ hợp phím nào trong Photoshop?",
    "answer": "Ctrl + E",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để liên kết các layer với nhau...",
    "memory_hook": "💡 Mẹo nhớ: Để liên kết các layer với nhau..."
  },
  {
    "id": 115,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập ảnh nền cho một thành phần ta dùng thuộc tính nào?",
    "answer": "background-image",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập ảnh nề...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập ảnh nề..."
  },
  {
    "id": 116,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Chọn đáp án đúng nhất: RML là viết tắt của từ nào?",
    "answer": "Reuters Market Light",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chọn đáp án đúng nhất: RML là ...",
    "memory_hook": "💡 Mẹo nhớ: Chọn đáp án đúng nhất: RML là ..."
  },
  {
    "id": 117,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Với múi chiếu 3 độ thì bề mặt Trái Đất được chia thành bao nhiêu múi?",
    "answer": "120 múi",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Với múi chiếu 3 độ thì bề mặt ...",
    "memory_hook": "💡 Mẹo nhớ: Với múi chiếu 3 độ thì bề mặt ..."
  },
  {
    "id": 118,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đâu là ví dụ về ứng dụng của mô hình DEM?",
    "answer": "Tất cả các đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đâu là ví dụ về ứng dụng của m...",
    "memory_hook": "💡 Mẹo nhớ: Đâu là ví dụ về ứng dụng của m..."
  },
  {
    "id": 119,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Khi tạo file ảnh mới, tham số Resolution có ý nghĩa gì?",
    "answer": "Thiết lập độ phân giải cho hình ảnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Khi tạo file ảnh mới, tham số ...",
    "memory_hook": "💡 Mẹo nhớ: Khi tạo file ảnh mới, tham số ..."
  },
  {
    "id": 120,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Inner Shadow để tạo hiệu ứng gì cho lớp ảnh?",
    "answer": "Tạo hiệu ứng bóng đổ bên trong phần ảnh của lớp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Inner Shadow để tạo ...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Inner Shadow để tạo ..."
  },
  {
    "id": 121,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Sharpen Tool dùng để làm gì?",
    "answer": "Tạo độ sắc nét cho vùng ảnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Sharpen Tool dùng để l...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Sharpen Tool dùng để l..."
  },
  {
    "id": 122,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Thiết bị nào được sử dụng để xuất dữ liệu GIS?",
    "answer": "Máy scanner / Plotter",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thiết bị nào được sử dụng để x...",
    "memory_hook": "💡 Mẹo nhớ: Thiết bị nào được sử dụng để x..."
  },
  {
    "id": 123,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Số nhóm ứng dụng chính của GIS là bao nhiêu?",
    "answer": "4",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Số nhóm ứng dụng chính của GIS...",
    "memory_hook": "💡 Mẹo nhớ: Số nhóm ứng dụng chính của GIS..."
  },
  {
    "id": 124,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Một mạng lưới các đường dây dẫn điện có thể được biểu diễn dưới dạng hình học vector nào dưới đây?",
    "answer": "Kiểu đường (Polyline)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Một mạng lưới các đường dây dẫ...",
    "memory_hook": "💡 Mẹo nhớ: Một mạng lưới các đường dây dẫ..."
  },
  {
    "id": 125,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để phân vùng mức độ phạm vi ảnh hưởng của tiếng ồn gây ra từ hệ thống đường giao thông ta dùng phép phân tích không gian nào?",
    "answer": "Phân tích vùng đệm (Buffer)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để phân vùng mức độ phạm vi ản...",
    "memory_hook": "💡 Mẹo nhớ: Để phân vùng mức độ phạm vi ản..."
  },
  {
    "id": 126,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Outer Glow tạo hiệu ứng quầng sáng tỏa ra bên ngoài phần ảnh của lớp. Đúng hay Sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Outer Glow tạo hiệu ...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Outer Glow tạo hiệu ..."
  },
  {
    "id": 127,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trang Web là gì?",
    "answer": "Một tài liệu HTML trong đó lưu trữ các nội dung và định dạng văn bản, hình ảnh, âm thanh... theo chuẩn HTML",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trang Web là gì?...",
    "memory_hook": "💡 Mẹo nhớ: Trang Web là gì?..."
  },
  {
    "id": 128,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để chọn các đối tượng hình tròn / elip thì nên dùng công cụ vùng chọn nào sau đây?",
    "answer": "Elliptical Marquee Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để chọn các đối tượng hình trò...",
    "memory_hook": "💡 Mẹo nhớ: Để chọn các đối tượng hình trò..."
  },
  {
    "id": 129,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "ICT giúp các tổ chức nghiên cứu liên kết với nhóm đối tượng nào?",
    "answer": "Quản trị viên nghiên cứu và nhà hoạch định chính sách",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của ICT giúp các tổ chức nghiên cứ...",
    "memory_hook": "💡 Mẹo nhớ: ICT giúp các tổ chức nghiên cứ..."
  },
  {
    "id": 130,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Mặc định số điểm mẫu được sử dụng trong phương pháp IDW để tính trọng số là bao nhiêu?",
    "answer": "2 điểm",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mặc định số điểm mẫu được sử d...",
    "memory_hook": "💡 Mẹo nhớ: Mặc định số điểm mẫu được sử d..."
  },
  {
    "id": 131,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Xác định nơi đặt trạm chuyển phát thư nhằm giảm thiểu tổng quãng đường tới các khách hàng là một ví dụ về loại bài toán nào trong GIS?",
    "answer": "Bài toán tối ưu vị trí - phân bố (Location-Allocation)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Xác định nơi đặt trạm chuyển p...",
    "memory_hook": "💡 Mẹo nhớ: Xác định nơi đặt trạm chuyển p..."
  },
  {
    "id": 132,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, khi thiết kế bảng dữ liệu, để tạo một ô chứa dữ liệu của bảng ta dùng thẻ nào?",
    "answer": "<td>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, khi thiết kế bảng ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, khi thiết kế bảng ..."
  },
  {
    "id": 133,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Eyedropper Tool trong Photoshop cho phép lấy mẫu màu tại vị trí nào?",
    "answer": "Điểm bất kỳ trên hình ảnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Eyedropper Tool trong Photosho...",
    "memory_hook": "💡 Mẹo nhớ: Eyedropper Tool trong Photosho..."
  },
  {
    "id": 134,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Vai trò chính của nông nghiệp bao gồm những gì?",
    "answer": "Tất cả các ý trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Vai trò chính của nông nghiệp ...",
    "memory_hook": "💡 Mẹo nhớ: Vai trò chính của nông nghiệp ..."
  },
  {
    "id": 135,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong khi thiết kế form, tạo một nút Submit hiển thị chữ \"Tìm kiếm\" ta dùng cú pháp nào?",
    "answer": "<input type=\"submit\" value=\"Tìm kiếm\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong khi thiết kế form, tạo m...",
    "memory_hook": "💡 Mẹo nhớ: Trong khi thiết kế form, tạo m..."
  },
  {
    "id": 136,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Loại phân tích không gian nào được sử dụng để xác định độ lệch chuẩn trong số liệu sản lượng nông nghiệp?",
    "answer": "Phân tích thống kê không gian",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Loại phân tích không gian nào ...",
    "memory_hook": "💡 Mẹo nhớ: Loại phân tích không gian nào ..."
  },
  {
    "id": 137,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Ví dụ nào sau đây là ứng dụng của Hệ thống thông tin địa lý (GIS)?",
    "answer": "Xây dựng phần mềm quản lý hạ tầng viễn thông",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ví dụ nào sau đây là ứng dụng ...",
    "memory_hook": "💡 Mẹo nhớ: Ví dụ nào sau đây là ứng dụng ..."
  },
  {
    "id": 138,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Các sản phẩm thời kỳ đầu của thiết kế đồ họa được tìm thấy trên vật liệu nào?",
    "answer": "Gạch nung / Đất sét",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các sản phẩm thời kỳ đầu của t...",
    "memory_hook": "💡 Mẹo nhớ: Các sản phẩm thời kỳ đầu của t..."
  },
  {
    "id": 139,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Thao tác vào View / Screen Mode trong Photoshop để làm gì?",
    "answer": "Để chuyển qua các chế độ hiển thị màn hình khác nhau",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào View / Screen Mod...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào View / Screen Mod..."
  },
  {
    "id": 140,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các nhà phân tích của FAO theo dõi các điều kiện khí hậu và sự thay đổi trên toàn thế giới bằng cách sử dụng vệ tinh nào?",
    "answer": "Tất cả các đáp án trên (NOAA, Landsat...)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các nhà phân tích của FAO theo...",
    "memory_hook": "💡 Mẹo nhớ: Các nhà phân tích của FAO theo..."
  },
  {
    "id": 141,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập kiểu hiển thị của một phần tử ta dùng thuộc tính nào?",
    "answer": "display",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập kiểu h...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập kiểu h..."
  },
  {
    "id": 142,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào View / Show / Grid để hiển thị cái gì?",
    "answer": "Hiển thị lưới ô vuông (Grid)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào View / Show / Gri...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào View / Show / Gri..."
  },
  {
    "id": 143,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Đâu là những thẻ dành cho việc tạo bảng trong HTML?",
    "answer": "<table>, <tr>, <td>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đâu là những thẻ dành cho việc...",
    "memory_hook": "💡 Mẹo nhớ: Đâu là những thẻ dành cho việc..."
  },
  {
    "id": 144,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "ICT giúp các tổ chức nghiên cứu kết nối hiệu quả với các thành phần nào?",
    "answer": "Nhóm sản xuất, chuyên gia kỹ thuật, khu vực tư nhân, quản trị viên nghiên cứu và nhà hoạch định chính sách",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của ICT giúp các tổ chức nghiên cứ...",
    "memory_hook": "💡 Mẹo nhớ: ICT giúp các tổ chức nghiên cứ..."
  },
  {
    "id": 145,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Khi kích thước cạnh pixel của một dữ liệu raster tăng gấp n lần, kích thước file dữ liệu của nó sẽ thay đổi như thế nào?",
    "answer": "Giảm n^2 lần",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Khi kích thước cạnh pixel của ...",
    "memory_hook": "💡 Mẹo nhớ: Khi kích thước cạnh pixel của ..."
  },
  {
    "id": 146,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào menu Select / Deselect để làm gì?",
    "answer": "Hủy vùng chọn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào menu Select / Des...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào menu Select / Des..."
  },
  {
    "id": 147,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để bật / tắt Tool Box trong Photoshop ta chọn lệnh nào?",
    "answer": "Window / Tools",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để bật / tắt Tool Box trong Ph...",
    "memory_hook": "💡 Mẹo nhớ: Để bật / tắt Tool Box trong Ph..."
  },
  {
    "id": 148,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Đặt dòng liên kết với file CSS ở vị trí nào trong file HTML?",
    "answer": "Trong phần thẻ <head> của trang HTML",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đặt dòng liên kết với file CSS...",
    "memory_hook": "💡 Mẹo nhớ: Đặt dòng liên kết với file CSS..."
  },
  {
    "id": 149,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để hủy vùng chọn trong Photoshop ta dùng tổ hợp phím tắt nào?",
    "answer": "Ctrl + D",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để hủy vùng chọn trong Photosh...",
    "memory_hook": "💡 Mẹo nhớ: Để hủy vùng chọn trong Photosh..."
  },
  {
    "id": 150,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Mã màu đen trong Photoshop (HEX code) là gì?",
    "answer": "#000000",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mã màu đen trong Photoshop (HE...",
    "memory_hook": "💡 Mẹo nhớ: Mã màu đen trong Photoshop (HE..."
  },
  {
    "id": 151,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập duy nhất độ dày cho đường viền trái ta dùng thuộc tính nào?",
    "answer": "border-left-width",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập duy nh...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập duy nh..."
  },
  {
    "id": 152,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Menu nào để thao tác lưu tệp tin trong Photoshop?",
    "answer": "File",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Menu nào để thao tác lưu tệp t...",
    "memory_hook": "💡 Mẹo nhớ: Menu nào để thao tác lưu tệp t..."
  },
  {
    "id": 153,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ <input type=\"text\"> dùng để làm gì?",
    "answer": "Tạo một ô textbox cho phép nhập văn bản 1 dòng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ <input type=\"text\"> dùng đ...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ <input type=\"text\"> dùng đ..."
  },
  {
    "id": 154,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, khi thiết kế bảng dữ liệu, để tạo một ô của bảng ta dùng thẻ nào?",
    "answer": "<td>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, khi thiết kế bảng ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, khi thiết kế bảng ..."
  },
  {
    "id": 155,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, đâu là thuộc tính để thiết lập tên font chữ hoặc họ font chữ cho văn bản?",
    "answer": "font-family",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, đâu là thuộc tính đ...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, đâu là thuộc tính đ..."
  },
  {
    "id": 156,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thẻ HTML nào tạo ra 1 checkbox?",
    "answer": "<input type=\"checkbox\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thẻ HTML nào tạo ra 1 checkbox...",
    "memory_hook": "💡 Mẹo nhớ: Thẻ HTML nào tạo ra 1 checkbox..."
  },
  {
    "id": 157,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong các ví dụ dưới đây, đâu là bài toán chuyển đổi dữ liệu không gian?",
    "answer": "Xây dựng bản đồ vị trí thích hợp từ dữ liệu thu thập",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong các ví dụ dưới đây, đâu ...",
    "memory_hook": "💡 Mẹo nhớ: Trong các ví dụ dưới đây, đâu ..."
  },
  {
    "id": 158,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Thiết bị nào được sử dụng để xuất dữ liệu GIS ra giấy?",
    "answer": "Máy in / Máy vẽ (Plotter)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thiết bị nào được sử dụng để x...",
    "memory_hook": "💡 Mẹo nhớ: Thiết bị nào được sử dụng để x..."
  },
  {
    "id": 159,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Một mạng lưới các đường dây dẫn điện có thể được biểu diễn dưới dạng hình học vector nào?",
    "answer": "Kiểu đường (Polyline)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Một mạng lưới các đường dây dẫ...",
    "memory_hook": "💡 Mẹo nhớ: Một mạng lưới các đường dây dẫ..."
  },
  {
    "id": 160,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để phân vùng mức độ phạm vi ảnh hưởng của tiếng ồn gây ra từ hệ thống đường giao thông ta dùng phép phân tích nào?",
    "answer": "Phân tích vùng đệm (Buffer)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để phân vùng mức độ phạm vi ản...",
    "memory_hook": "💡 Mẹo nhớ: Để phân vùng mức độ phạm vi ản..."
  },
  {
    "id": 161,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Danh sách công nghệ vệ tinh theo dõi nông nghiệp sử dụng công nghệ nào?",
    "answer": "GIS và Viễn thám",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Danh sách công nghệ vệ tinh th...",
    "memory_hook": "💡 Mẹo nhớ: Danh sách công nghệ vệ tinh th..."
  },
  {
    "id": 162,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Dữ liệu thô đã thu thập sẽ vô dụng nếu thiếu các công cụ phân tích nào sau đây?",
    "answer": "Tất cả các ý trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dữ liệu thô đã thu thập sẽ vô ...",
    "memory_hook": "💡 Mẹo nhớ: Dữ liệu thô đã thu thập sẽ vô ..."
  },
  {
    "id": 163,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Vệ tinh nào sau đây được sử dụng để theo dõi khí hậu nông nghiệp?",
    "answer": "Vệ tinh NOAA",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Vệ tinh nào sau đây được sử dụ...",
    "memory_hook": "💡 Mẹo nhớ: Vệ tinh nào sau đây được sử dụ..."
  },
  {
    "id": 164,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Dữ liệu GIS là dữ liệu về một vùng hoặc một khu vực nào đó trên Trái Đất của chúng ta. Đúng hay Sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dữ liệu GIS là dữ liệu về một ...",
    "memory_hook": "💡 Mẹo nhớ: Dữ liệu GIS là dữ liệu về một ..."
  },
  {
    "id": 165,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Một trong những cách mà ICT có thể giúp ngăn ngừa và giảm tổn thất cho cây trồng",
    "answer": "Lên kế hoạch tưới nước",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Một trong những cách mà ICT có...",
    "memory_hook": "💡 Mẹo nhớ: Một trong những cách mà ICT có..."
  },
  {
    "id": 166,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "ICT đang tích hợp vào các dịch vụ tư vấn nông thôn qua các kênh nào?",
    "answer": "Tất cả các phương án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của ICT đang tích hợp vào các dịch...",
    "memory_hook": "💡 Mẹo nhớ: ICT đang tích hợp vào các dịch..."
  },
  {
    "id": 167,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML để định dạng tên font chữ cho đoạn văn bản ‘Arial’ ta dùng cú pháp nào?",
    "answer": "<font-family= 'Arial'>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML để định dạng tên fo...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML để định dạng tên fo..."
  },
  {
    "id": 168,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS để định dạng ký tự thành ký tự in thường ta dùng cú pháp nào?",
    "answer": "Text-transform: lowercase;",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS để định dạng ký tự t...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS để định dạng ký tự t..."
  },
  {
    "id": 169,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Sự phát minh ra giấy giúp hình thành một ngành công nghiệp mới nào?",
    "answer": "In ấn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Sự phát minh ra giấy giúp hình...",
    "memory_hook": "💡 Mẹo nhớ: Sự phát minh ra giấy giúp hình..."
  },
  {
    "id": 170,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Nội suy không gian là gì?",
    "answer": "Ước lượng những giá trị chưa biết dựa trên những giá trị mẫu đã biết",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nội suy không gian là gì?...",
    "memory_hook": "💡 Mẹo nhớ: Nội suy không gian là gì?..."
  },
  {
    "id": 171,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong khi thiết kế form để tạo tùy chọn radio button ta dùng cú pháp nào?",
    "answer": "<input type=\"radio\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong khi thiết kế form để tạo...",
    "memory_hook": "💡 Mẹo nhớ: Trong khi thiết kế form để tạo..."
  },
  {
    "id": 172,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Để phân vùng lượng mưa dựa trên số liệu từ các trạm đo mưa thì phải dùng phép phân tích không gian nào sau đây?",
    "answer": "Tạo đa giác Thiessen (Sơ đồ Voronoi)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để phân vùng lượng mưa dựa trê...",
    "memory_hook": "💡 Mẹo nhớ: Để phân vùng lượng mưa dựa trê..."
  },
  {
    "id": 173,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Mã màu #FFFFFF là mã của màu gì trong Photoshop?",
    "answer": "White (Trắng)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mã màu #FFFFFF là mã của màu g...",
    "memory_hook": "💡 Mẹo nhớ: Mã màu #FFFFFF là mã của màu g..."
  },
  {
    "id": 174,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Về cơ bản, canh tác chính xác cung cấp một khung thông tin cho nông dân để đưa ra quyết định quản lý và sản xuất. Vậy nó không thể trả lời các câu hỏi liên quan đến yếu tố nào?",
    "answer": "Thời tiết",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Về cơ bản, canh tác chính xác ...",
    "memory_hook": "💡 Mẹo nhớ: Về cơ bản, canh tác chính xác ..."
  },
  {
    "id": 175,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML để chèn âm thanh vào trang Web ta dùng thẻ nào?",
    "answer": "<bgsound>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML để chèn âm thanh và...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML để chèn âm thanh và..."
  },
  {
    "id": 176,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để ẩn hoặc hiện thanh công cụ trong Photoshop thì làm cách nào?",
    "answer": "View / Tool box",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để ẩn hoặc hiện thanh công cụ ...",
    "memory_hook": "💡 Mẹo nhớ: Để ẩn hoặc hiện thanh công cụ ..."
  },
  {
    "id": 177,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Khi tạo file ảnh mới, để thiết lập độ phân giải cho hình ảnh ta thiết lập tham số nào?",
    "answer": "Resolution",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Khi tạo file ảnh mới, để thiết...",
    "memory_hook": "💡 Mẹo nhớ: Khi tạo file ảnh mới, để thiết..."
  },
  {
    "id": 178,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Công nghệ thông tin và truyền thông gồm các thành phần cho phép trao đổi hoặc tập hợp thông tin nào?",
    "answer": "Thiết bị, công cụ và ứng dụng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công nghệ thông tin và truyền ...",
    "memory_hook": "💡 Mẹo nhớ: Công nghệ thông tin và truyền ..."
  },
  {
    "id": 179,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Ví dụ nào dưới đây KHÔNG PHẢI là bài toán phân tích mạng lưới trong GIS?",
    "answer": "Tạo vùng đệm (Buffer)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Ví dụ nào dưới đây KHÔNG PHẢI ...",
    "memory_hook": "💡 Mẹo nhớ: Ví dụ nào dưới đây KHÔNG PHẢI ..."
  },
  {
    "id": 180,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Bộ công cụ Marquee Tool có thể tạo vùng chọn theo những hình dạng nào?",
    "answer": "Tất cả đều đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Bộ công cụ Marquee Tool có thể...",
    "memory_hook": "💡 Mẹo nhớ: Bộ công cụ Marquee Tool có thể..."
  },
  {
    "id": 181,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đâu là ví dụ về ứng dụng của GIS?",
    "answer": "Tất cả các đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đâu là ví dụ về ứng dụng của G...",
    "memory_hook": "💡 Mẹo nhớ: Đâu là ví dụ về ứng dụng của G..."
  },
  {
    "id": 182,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Để tạo ra bản đồ đầu ra chứa một phần bản đồ gốc chúng ta sử dụng kỹ thuật phân tích liền kề nào?",
    "answer": "Kỹ thuật cắt (Clip)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để tạo ra bản đồ đầu ra chứa m...",
    "memory_hook": "💡 Mẹo nhớ: Để tạo ra bản đồ đầu ra chứa m..."
  },
  {
    "id": 183,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong khi thiết kế form, tạo một nút submit hiển thị trên trang web có chữ \"Tìm kiếm\" ta dùng cú pháp nào sau đây?",
    "answer": "<input type=\"submit\" value=\"Tìm kiếm\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong khi thiết kế form, tạo m...",
    "memory_hook": "💡 Mẹo nhớ: Trong khi thiết kế form, tạo m..."
  },
  {
    "id": 184,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào menu Select / Deselection để làm gì?",
    "answer": "Hủy vùng chọn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào menu Select / Des...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào menu Select / Des..."
  },
  {
    "id": 185,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để cắt xén vùng ảnh trong Photoshop ta chọn công cụ nào?",
    "answer": "Crop Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để cắt xén vùng ảnh trong Phot...",
    "memory_hook": "💡 Mẹo nhớ: Để cắt xén vùng ảnh trong Phot..."
  },
  {
    "id": 186,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, để tô màu nền cho toàn bộ bảng dữ liệu thì bên trong thẻ tạo bảng ta dùng thuộc tính nào?",
    "answer": "bgcolor",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, để tô màu nền cho ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, để tô màu nền cho ..."
  },
  {
    "id": 187,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Đâu là ví dụ về thu thập dữ liệu cho quá trình lập mô hình DEM?",
    "answer": "Tất cả các đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Đâu là ví dụ về thu thập dữ li...",
    "memory_hook": "💡 Mẹo nhớ: Đâu là ví dụ về thu thập dữ li..."
  },
  {
    "id": 188,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Gradient Overlay tạo hiệu ứng gì cho lớp ảnh?",
    "answer": "Tạo hiệu ứng phủ màu chuyển cho phần ảnh của lớp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Gradient Overlay tạo...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Gradient Overlay tạo..."
  },
  {
    "id": 189,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Các đường kinh tuyến có đặc điểm gì?",
    "answer": "Là các nửa đường tròn theo hướng Bắc - Nam",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các đường kinh tuyến có đặc đi...",
    "memory_hook": "💡 Mẹo nhớ: Các đường kinh tuyến có đặc đi..."
  },
  {
    "id": 190,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Xác định tuyến đường cho các xe của một công ty để phân phối sản phẩm đến các đại lý là bài toán phân tích gì trong GIS?",
    "answer": "Định tuyến phương tiện (VRP)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Xác định tuyến đường cho các x...",
    "memory_hook": "💡 Mẹo nhớ: Xác định tuyến đường cho các x..."
  },
  {
    "id": 191,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Thiết bị nào hỗ trợ cho việc nhập dữ liệu GIS?",
    "answer": "Tất cả các đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thiết bị nào hỗ trợ cho việc n...",
    "memory_hook": "💡 Mẹo nhớ: Thiết bị nào hỗ trợ cho việc n..."
  },
  {
    "id": 192,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các chiến lược để tăng năng suất nông nghiệp của các hộ sản xuất nhỏ là gì?",
    "answer": "Quản lý thủy lợi, công nghệ sinh học, quản lý sâu bệnh và đánh giá đất, cải thiện chất dinh dưỡng và quản lý đất đai, cải thiện thị trường và các cơ sở lưu trữ sáng tạo",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các chiến lược để tăng năng su...",
    "memory_hook": "💡 Mẹo nhớ: Các chiến lược để tăng năng su..."
  },
  {
    "id": 193,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML phát biểu nào sau đây là sai?",
    "answer": "Thẻ HTML bắt buộc phải có một cặp thẻ gồm thẻ mở và thẻ đóng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML phát biểu nào sau đ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML phát biểu nào sau đ..."
  },
  {
    "id": 194,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, để tô màu đường viền bao quanh bảng dữ liệu thì bên trong thẻ tạo bảng ta dùng thuộc tính nào?",
    "answer": "Tất cả đều sai",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, để tô màu đường vi...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, để tô màu đường vi..."
  },
  {
    "id": 195,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Bố cục bản đồ luôn bao gồm những thành phần chính nào?",
    "answer": "Thân bản đồ",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Bố cục bản đồ luôn bao gồm nhữ...",
    "memory_hook": "💡 Mẹo nhớ: Bố cục bản đồ luôn bao gồm nhữ..."
  },
  {
    "id": 196,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Các công cụ giúp người dùng nhận được các thông tin sau phân tích bao gồm:",
    "answer": "SMS, Radio, Knowledge management system, Wifi",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các công cụ giúp người dùng nh...",
    "memory_hook": "💡 Mẹo nhớ: Các công cụ giúp người dùng nh..."
  },
  {
    "id": 197,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Chỉ ra đâu KHÔNG PHẢI là một lý do để ứng dụng công nghệ thông tin trong nông nghiệp?",
    "answer": "Tập trung hóa thông tin",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chỉ ra đâu KHÔNG PHẢI là một l...",
    "memory_hook": "💡 Mẹo nhớ: Chỉ ra đâu KHÔNG PHẢI là một l..."
  },
  {
    "id": 198,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Sharpen Tool trong Photoshop dùng để làm gì?",
    "answer": "Tạo độ sắc nét cho vùng ảnh",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Sharpen Tool trong Pho...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Sharpen Tool trong Pho..."
  },
  {
    "id": 199,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Bản đồ mô tả các loại hình sử dụng đất của Việt Nam được biểu diễn dưới dạng nào trong GIS?",
    "answer": "Dạng vùng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Bản đồ mô tả các loại hình sử ...",
    "memory_hook": "💡 Mẹo nhớ: Bản đồ mô tả các loại hình sử ..."
  },
  {
    "id": 200,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "HTTP là gì?",
    "answer": "Tên giao thức",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của HTTP là gì?...",
    "memory_hook": "💡 Mẹo nhớ: HTTP là gì?..."
  },
  {
    "id": 201,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS để thiết lập màu sắc của cả 4 đường biên cho một thành phần trong một khai báo ta dùng thuộc tính nào?",
    "answer": "border-color",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS để thiết lập màu sắc...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS để thiết lập màu sắc..."
  },
  {
    "id": 202,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong thẻ tạo đường kẻ ngang trên trang Web của HTML, để thay đổi bề rộng của đường kẻ này ta dùng thuộc tính nào?",
    "answer": "width",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong thẻ tạo đường kẻ ngang t...",
    "memory_hook": "💡 Mẹo nhớ: Trong thẻ tạo đường kẻ ngang t..."
  },
  {
    "id": 203,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Chương trình được sử dụng để truy cập vào các trang Web gọi là gì?",
    "answer": "Trình duyệt Web",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chương trình được sử dụng để t...",
    "memory_hook": "💡 Mẹo nhớ: Chương trình được sử dụng để t..."
  },
  {
    "id": 204,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Mã màu RGB(0,0,0) là mã màu của màu gì?",
    "answer": "Black (Đen)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mã màu RGB(0,0,0) là mã màu củ...",
    "memory_hook": "💡 Mẹo nhớ: Mã màu RGB(0,0,0) là mã màu củ..."
  },
  {
    "id": 205,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML thuộc tính nào của thẻ đoạn văn cho phép căn lề cho một đoạn văn bản?",
    "answer": "align",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML thuộc tính nào của ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML thuộc tính nào của ..."
  },
  {
    "id": 206,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Quản lý thủy lợi là một tính năng của hệ thống nào?",
    "answer": "GIS",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Quản lý thủy lợi là một tính n...",
    "memory_hook": "💡 Mẹo nhớ: Quản lý thủy lợi là một tính n..."
  },
  {
    "id": 207,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS để chỉ thiết lập duy nhất độ dày cho đường biên trái ta dùng thuộc tính nào?",
    "answer": "border-left-width",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS để chỉ thiết lập duy...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS để chỉ thiết lập duy..."
  },
  {
    "id": 208,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Tag nào trong HTML dùng để tạo ra 1 drop-down list?",
    "answer": "<select>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tag nào trong HTML dùng để tạo...",
    "memory_hook": "💡 Mẹo nhớ: Tag nào trong HTML dùng để tạo..."
  },
  {
    "id": 209,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Nhóm công cụ vùng chọn Marquee Tool gồm có các công cụ vùng chọn nào?",
    "answer": "Rectangular Marquee Tool, Elliptical Marquee Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nhóm công cụ vùng chọn Marquee...",
    "memory_hook": "💡 Mẹo nhớ: Nhóm công cụ vùng chọn Marquee..."
  },
  {
    "id": 210,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong truy vấn dữ liệu từ thuộc tính, có năm quốc gia GDP bình quân đầu người trên 100.000 USD. Kết quả trả về được thể hiện như thế nào?",
    "answer": "Năm Record được chọn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong truy vấn dữ liệu từ thuộ...",
    "memory_hook": "💡 Mẹo nhớ: Trong truy vấn dữ liệu từ thuộ..."
  },
  {
    "id": 211,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Burn Tool trong Photoshop dùng để làm gì?",
    "answer": "Tạo độ tối",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Burn Tool trong Photos...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Burn Tool trong Photos..."
  },
  {
    "id": 212,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Công nghệ cảm biến nitơ được sử dụng để làm gì?",
    "answer": "Quản lý chất dinh dưỡng và ngăn chặn việc lạm dụng hoặc quá ít phân bón ở từng cánh đồng và cây trồng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công nghệ cảm biến nitơ được s...",
    "memory_hook": "💡 Mẹo nhớ: Công nghệ cảm biến nitơ được s..."
  },
  {
    "id": 213,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, thẻ <PRE> dùng để làm gì?",
    "answer": "Hiển thị đúng dạng văn bản đã soạn thảo (khoảng trắng, xuống dòng, tag...)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, thẻ <PRE> dùng để ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, thẻ <PRE> dùng để ..."
  },
  {
    "id": 214,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Khi truy vấn dữ liệu từ thuộc tính không gian trong ArcView, phần mềm sẽ tự động thêm thông tin và dữ liệu không gian. Phát biểu này Đúng hay Sai?",
    "answer": "Đúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Khi truy vấn dữ liệu từ thuộc ...",
    "memory_hook": "💡 Mẹo nhớ: Khi truy vấn dữ liệu từ thuộc ..."
  },
  {
    "id": 215,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các nhà nghiên cứu sử dụng ICT để mở rộng giao tiếp và chia sẻ tri thức trong giai đoạn nào của quá trình nghiên cứu?",
    "answer": "Giai đoạn phổ biến kết quả nghiên cứu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các nhà nghiên cứu sử dụng ICT...",
    "memory_hook": "💡 Mẹo nhớ: Các nhà nghiên cứu sử dụng ICT..."
  },
  {
    "id": 216,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Với múi chiếu 6 độ thì bề mặt Trái Đất được chia thành bao nhiêu múi?",
    "answer": "60 múi",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Với múi chiếu 6 độ thì bề mặt ...",
    "memory_hook": "💡 Mẹo nhớ: Với múi chiếu 6 độ thì bề mặt ..."
  },
  {
    "id": 217,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Thông tin không gian trong thông tin GIS cho chúng ta biết điều gì?",
    "answer": "Cho biết thông tin đó ở đâu, tọa độ bao nhiêu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thông tin không gian trong thô...",
    "memory_hook": "💡 Mẹo nhớ: Thông tin không gian trong thô..."
  },
  {
    "id": 218,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Nhóm công cụ vùng chọn Lasso Tool gồm có các công cụ vùng chọn nào?",
    "answer": "Lasso Tool, Polygonal Lasso Tool",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nhóm công cụ vùng chọn Lasso T...",
    "memory_hook": "💡 Mẹo nhớ: Nhóm công cụ vùng chọn Lasso T..."
  },
  {
    "id": 219,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Chức năng Stroke trong Photoshop tạo hiệu ứng gì cho lớp ảnh?",
    "answer": "Tạo hiệu ứng đường viền cho phần ảnh của lớp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Stroke trong Photosh...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Stroke trong Photosh..."
  },
  {
    "id": 220,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Kiểu tệp nào sau đây KHÔNG PHẢI là tệp dữ liệu RASTER?",
    "answer": "SHP",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Kiểu tệp nào sau đây KHÔNG PHẢ...",
    "memory_hook": "💡 Mẹo nhớ: Kiểu tệp nào sau đây KHÔNG PHẢ..."
  },
  {
    "id": 221,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Tổ hợp phím tắt Ctrl + N trong Photoshop dùng để làm gì?",
    "answer": "Tạo tệp tin mới",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tổ hợp phím tắt Ctrl + N trong...",
    "memory_hook": "💡 Mẹo nhớ: Tổ hợp phím tắt Ctrl + N trong..."
  },
  {
    "id": 222,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Công cụ Dodge Tool dùng để làm gì?",
    "answer": "Tạo độ sáng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Công cụ Dodge Tool dùng để làm...",
    "memory_hook": "💡 Mẹo nhớ: Công cụ Dodge Tool dùng để làm..."
  },
  {
    "id": 223,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "URL bao gồm các thành phần được sắp xếp theo trật tự nào?",
    "answer": "Giao thức, tên miền, đường dẫn",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của URL bao gồm các thành phần đượ...",
    "memory_hook": "💡 Mẹo nhớ: URL bao gồm các thành phần đượ..."
  },
  {
    "id": 224,
    "category": "photoshop",
    "category_title": "🎨 Thiết kế Đồ họa (Photoshop)",
    "question": "Để bật / tắt Tools Box trong Photoshop ta chọn lệnh nào?",
    "answer": "Window \\ Tool box",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để bật / tắt Tools Box trong P...",
    "memory_hook": "💡 Mẹo nhớ: Để bật / tắt Tools Box trong P..."
  },
  {
    "id": 225,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "L3F là gì?",
    "answer": "Là một ứng dụng học tập từ xa mở, được xây dựng bởi Commonwealth of Learning",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của L3F là gì?...",
    "memory_hook": "💡 Mẹo nhớ: L3F là gì?..."
  },
  {
    "id": 226,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Các đối tác phát triển và chính phủ thực hiện nâng cao năng suất cây trồng bằng cách nào?",
    "answer": "Liên kết công nghệ cho năng suất nông nghiệp với Công nghệ thông tin và truyền thông (ICT)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Các đối tác phát triển và chín...",
    "memory_hook": "💡 Mẹo nhớ: Các đối tác phát triển và chín..."
  },
  {
    "id": 227,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Trực quan hóa là một trong các chức năng của GIS. Trực quan hóa nghĩa là gì?",
    "answer": "Nhìn vào dữ liệu trên bản đồ để nắm bắt được thông tin và thấy được mối quan hệ giữa chúng",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trực quan hóa là một trong các...",
    "memory_hook": "💡 Mẹo nhớ: Trực quan hóa là một trong các..."
  },
  {
    "id": 228,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Để xóa bỏ vùng ranh giới không cần thiết giữa các vùng liền kề có cùng tính chất, chúng ta sử dụng kỹ thuật phân tích nào?",
    "answer": "Phép phân tích hòa tan (Dissolve)",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để xóa bỏ vùng ranh giới không...",
    "memory_hook": "💡 Mẹo nhớ: Để xóa bỏ vùng ranh giới không..."
  },
  {
    "id": 229,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "ICT có thể ngăn ngừa và giảm tổn thất cho cây trồng thông qua kênh nào?",
    "answer": "Các khoản đầu tư được lên kế hoạch tốt và các cảnh báo thảm họa tức thời nhạy cảm về thời gian",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của ICT có thể ngăn ngừa và giảm t...",
    "memory_hook": "💡 Mẹo nhớ: ICT có thể ngăn ngừa và giảm t..."
  },
  {
    "id": 230,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Với các bản đồ có tỷ lệ lớn hơn 1:1,000,000 ta sử dụng mặt nào để đảm bảo độ chính xác?",
    "answer": "Ellipsoid",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Với các bản đồ có tỷ lệ lớn hơ...",
    "memory_hook": "💡 Mẹo nhớ: Với các bản đồ có tỷ lệ lớn hơ..."
  },
  {
    "id": 231,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thao tác vào menu Select / Load Selection để làm gì?",
    "answer": "Lấy lại vùng chọn đã lưu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thao tác vào menu Select / Loa...",
    "memory_hook": "💡 Mẹo nhớ: Thao tác vào menu Select / Loa..."
  },
  {
    "id": 232,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Thuộc tính nào trong CSS thay đổi kích cỡ chữ?",
    "answer": "font-size",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Thuộc tính nào trong CSS thay ...",
    "memory_hook": "💡 Mẹo nhớ: Thuộc tính nào trong CSS thay ..."
  },
  {
    "id": 233,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "SQL là gì?",
    "answer": "Ngôn ngữ truy vấn có cấu trúc",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của SQL là gì?...",
    "memory_hook": "💡 Mẹo nhớ: SQL là gì?..."
  },
  {
    "id": 234,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Để phân tích số ca tử vong trong khu vực xảy ra dịch tả chúng ta sử dụng kỹ thuật phân tích chồng lớp nào?",
    "answer": "Tất cả các đáp án trên",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Để phân tích số ca tử vong tro...",
    "memory_hook": "💡 Mẹo nhớ: Để phân tích số ca tử vong tro..."
  },
  {
    "id": 235,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML khi thiết kế bảng dữ liệu để tạo một ô của bảng ta dùng thẻ nào sau đây?",
    "answer": "<td>",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML khi thiết kế bảng d...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML khi thiết kế bảng d..."
  },
  {
    "id": 236,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Tại sao CNTT ứng dụng trong nông nghiệp? (Chọn phương án sai)",
    "answer": "Mô hình kinh doanh và quan hệ đối tác sáng tạo",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Tại sao CNTT ứng dụng trong nô...",
    "memory_hook": "💡 Mẹo nhớ: Tại sao CNTT ứng dụng trong nô..."
  },
  {
    "id": 237,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong HTML, cú pháp nào sau đây để tạo danh sách liệt kê mà ở đầu mỗi phần tử được đánh dấu (bullet) bằng một biểu tượng hình vuông?",
    "answer": "<ul type=\"square\">",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong HTML, cú pháp nào sau đâ...",
    "memory_hook": "💡 Mẹo nhớ: Trong HTML, cú pháp nào sau đâ..."
  },
  {
    "id": 238,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Dự án Dải tần số thấp được thí điểm ở đâu?",
    "answer": "Hà Lan",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Dự án Dải tần số thấp được thí...",
    "memory_hook": "💡 Mẹo nhớ: Dự án Dải tần số thấp được thí..."
  },
  {
    "id": 239,
    "category": "ict_agri",
    "category_title": "🌾 ICT trong Nông nghiệp",
    "question": "Nông nghiệp chính xác đã được áp dụng cho đối tượng nào?",
    "answer": "Sản phẩm nông nghiệp",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Nông nghiệp chính xác đã được ...",
    "memory_hook": "💡 Mẹo nhớ: Nông nghiệp chính xác đã được ..."
  },
  {
    "id": 240,
    "category": "gis",
    "category_title": "🗺️ Hệ thống Thông tin Địa lý (GIS)",
    "question": "Mạng lưới các thủ đô của các quốc gia trên thế giới biểu diễn như thế nào trong GIS?",
    "answer": "Dạng điểm",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Mạng lưới các thủ đô của các q...",
    "memory_hook": "💡 Mẹo nhớ: Mạng lưới các thủ đô của các q..."
  },
  {
    "id": 241,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS để định dạng chữ in nghiêng cho văn bản ta dùng thuộc tính nào?",
    "answer": "font-style",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS để định dạng chữ in ...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS để định dạng chữ in ..."
  },
  {
    "id": 242,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Trong CSS, để thiết lập vùng đệm dưới cho mô hình hộp ta dùng thuộc tính nào?",
    "answer": "padding-bottom",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Trong CSS, để thiết lập vùng đ...",
    "memory_hook": "💡 Mẹo nhớ: Trong CSS, để thiết lập vùng đ..."
  },
  {
    "id": 243,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "Chức năng Rotate 90 CW có tác dụng để làm gì?",
    "answer": "Để xoay ảnh 90 độ theo chiều kim đồng hồ",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của Chức năng Rotate 90 CW có tác ...",
    "memory_hook": "💡 Mẹo nhớ: Chức năng Rotate 90 CW có tác ..."
  },
  {
    "id": 244,
    "category": "web",
    "category_title": "🌐 Thiết kế Web & HTML/CSS",
    "question": "HTML có mấy kiểu danh sách liệt kê?",
    "answer": "3 kiểu",
    "type": "flashcard",
    "explanation": "Bản chất kỹ thuật của HTML có mấy kiểu danh sách liệ...",
    "memory_hook": "💡 Mẹo nhớ: HTML có mấy kiểu danh sách liệ..."
  }
];