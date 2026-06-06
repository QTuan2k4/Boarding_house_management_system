# Walkthrough - Soạn Chương 4: Kết luận và Hướng phát triển

Trong lượt thực thi này, chúng ta đã tiến hành biên soạn Chương 4 của báo cáo hệ thống Quản lý nhà trọ (BHMS).

## Các thay đổi đã thực hiện

1. **Khởi tạo Chương 4 (`report_chapter_4.md`)**:
   - **Mục 4.1. Kết quả đạt được**:
     - Về mặt kỹ thuật: Phân tích các thành tựu về cấu trúc Client-Server rời (React + Spring Boot), bảo mật JWT & Spring Security, cơ sở dữ liệu MySQL chuẩn 11 bảng thông qua Flyway, và các dịch vụ tích hợp đám mây/bên thứ ba (VNPay Sandbox, Cloudinary, Spring Mail, Apache POI).
     - Về mặt chức năng: Liệt kê đầy đủ các nghiệp vụ đã hoàn thiện cho cả Khách thuê (`ROLE_USER`) và Chủ trọ (`ROLE_ADMIN`).
   - **Mục 4.2. Hạn chế còn tồn tại**:
     - Nêu các hạn chế về việc thông báo đẩy chỉ dừng ở email/web, thiếu tính năng kết xuất PDF/Word cho hợp đồng/hóa đơn, báo cáo doanh thu chưa xuất Excel, chưa chạy thực tế trên Cloud/VPS và độ bao phủ test tự động cho React.
   - **Mục 4.3. Hướng phát triển tương lai**:
     - Đề xuất các cải tiến cụ thể: Tích hợp xuất PDF (JasperReports/iText), thông báo thời gian thực (WebSocket/SSE), báo cáo doanh thu nâng cao xuất Excel, tối ưu tìm kiếm Elasticsearch, thiết lập CI/CD (GitHub Actions) và deploy Docker Containers lên Cloud (AWS/GCP/VPS) chạy HTTPS.

2. **Đồng bộ**:
   - Đã đồng bộ file [report_chapter_4.md](file:///c:/Users/quoctuan/Downloads/Clone%20project/report_chapter_4.md) về thư mục làm việc và thư mục lưu trữ hệ thống.
