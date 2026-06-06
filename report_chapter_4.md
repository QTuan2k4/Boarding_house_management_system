# CHƯƠNG 4: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

## 4.1. Kết quả đạt được

Sau quá trình nghiên cứu, thiết kế và xây dựng, nhóm đã hoàn thành hệ thống Quản lý nhà trọ (BHMS) đáp ứng đúng và đầy đủ các yêu cầu nghiệp vụ và kỹ thuật đề ra ban đầu. Dự án được triển khai trên kiến trúc phân tách rõ ràng giữa Frontend (ReactJS, TypeScript, Tailwind CSS, MUI) và Backend (Java 21, Spring Boot RESTful API, MySQL), mang lại hiệu năng cao, bảo mật tốt và giao diện người dùng mượt mà.

### Về mặt kỹ thuật:
*   **Kiến trúc hệ thống**: Áp dụng thành công mô hình Client-Server rời, giao tiếp phi trạng thái qua RESTful API, giúp tăng tốc độ tải trang và mang lại trải nghiệm mượt mà của một ứng dụng Single Page Application (SPA).
*   **Bảo mật & Phân quyền**: Triển khai hệ thống xác thực Stateless Session bằng JSON Web Token (JWT) kết hợp Spring Security, phân quyền truy cập chặt chẽ giữa 2 vai trò chính: Khách thuê trọ (`ROLE_USER`) và Chủ trọ (`ROLE_ADMIN`).
*   **Cơ sở dữ liệu**: Thiết kế cấu trúc cơ sở dữ liệu quan hệ MySQL chuẩn hóa gồm 11 bảng cốt lõi với đầy đủ các mối quan hệ thực thể, được tự động quản lý và khởi tạo thông qua công cụ Flyway Migration.
*   **Tích hợp dịch vụ bên thứ ba**:
    *   Tích hợp thành công cổng thanh toán trực tuyến **VNPay Sandbox**, tự động hóa quy trình cập nhật hóa đơn thông qua webhook IPN.
    *   Tích hợp **Cloudinary API** để lưu trữ hình ảnh đại diện của khách thuê.
    *   Cấu hình **Spring Boot Starter Mail** kết nối Gmail SMTP gửi mã OTP xác thực và bảng kê hóa đơn điện nước tự động.
    *   Sử dụng thư viện **Apache POI** giúp Admin dễ dàng đọc và import hàng loạt chỉ số điện nước từ file biểu mẫu Excel.

### Về mặt chức năng:
*   **Phân hệ dành cho Khách thuê (User)**:
    *   Đăng ký tài khoản trực tuyến và xác thực qua mã OTP gửi tới email để kích hoạt.
    *   Đăng nhập hệ thống, cập nhật thông tin cá nhân và đổi mật khẩu bảo mật qua mã OTP.
    *   Xem chi tiết hợp đồng thuê hiện hành (tiền cọc, tiền phòng, thời hạn, các dịch vụ đăng ký).
    *   Xem danh sách hóa đơn hàng tháng, bóc tách chỉ số cũ/mới tiêu thụ thực tế.
    *   Thực hiện giao dịch thanh toán trực tuyến hóa đơn qua VNPay Sandbox.
    *   Nhận thông báo đẩy (Web Notifications) từ hệ thống.
*   **Phân hệ dành cho Chủ trọ (Admin)**:
    *   Dashboard thống kê thời gian thực: Tổng doanh thu, tổng số phòng, số phòng trống, số phòng đang thuê và tỉ lệ lấp đầy phòng.
    *   Quản lý phòng trọ (thêm mới, chỉnh sửa thông tin, trạng thái phòng) và quản lý danh mục đơn giá dịch vụ.
    *   Quản lý tài khoản khách thuê trọ.
    *   Lập hợp đồng thuê phòng trực quan qua các bước Stepper, tự động gán khách thuê vào phòng và đổi trạng thái phòng thành `OCCUPIED`.
    *   Lập hóa đơn tiền phòng và dịch vụ hàng tháng (hỗ trợ nhập chỉ số điện nước thủ công hoặc import bằng file Excel). Tự động tính toán tổng số tiền và gửi email hóa đơn chi tiết cho khách thuê.
    *   Quản lý danh sách hóa đơn, cho phép xóa hóa đơn chưa thanh toán và hoàn tác chỉ số cũ của kỳ trước đó về ban đầu.

Hệ thống BHMS hoàn thiện đã giải quyết triệt để các hạn chế của phương thức quản lý nhà trọ truyền thống, giảm thiểu sai sót tài chính, rút ngắn thời gian tính toán hóa đơn của chủ trọ và cung cấp kênh trao đổi thông tin minh bạch, thuận tiện cho khách thuê.

---

## 4.2. Hạn chế còn tồn tại

Mặc dù dự án đã đáp ứng tốt các yêu cầu cốt lõi, hệ thống vẫn còn một số hạn chế cần cải thiện do giới hạn về mặt thời gian và tài nguyên phát triển:
*   **Kênh thông báo**: Hệ thống thông báo mới dừng lại ở thông báo đẩy trên trình duyệt Web (Web Notifications) và gửi email tự động qua Gmail, chưa tích hợp được thông báo qua các kênh di động phổ biến khác như SMS, Zalo hoặc ứng dụng mobile.
*   **Tính năng xuất file**: Phân hệ hợp đồng thuê phòng và hóa đơn thanh toán hàng tháng chưa hỗ trợ tính năng kết xuất (export) ra định dạng file PDF/Word để chủ trọ in ấn trực tiếp làm tài liệu lưu trữ giấy vật lý.
*   **Báo cáo tài chính nâng cao**: Bảng thống kê tài chính trên Dashboard mới chỉ hiển thị các biểu đồ cơ bản (tổng doanh thu, tỉ lệ phòng), chưa có chức năng xuất dữ liệu báo cáo doanh thu ra file Excel để phục vụ các phân tích kế toán chi tiết bên ngoài.
*   **Môi trường triển khai**: Hệ thống hiện tại chủ yếu chạy thử nghiệm tại môi trường phát triển cục bộ (Local Host), chưa được cấu hình tự động hóa CI/CD và triển khai thực tế trên các dịch vụ đám mây VPS/Cloud Host công cộng với tên miền (Domain) và chứng chỉ bảo mật SSL chính thức.
*   **Độ bao phủ kiểm thử**: Quy trình viết test case tự động (Automation Testing) mới chỉ bao phủ các chức năng chính, chưa bao phủ hết 100% các kịch bản lỗi và luồng luân chuyển dữ liệu ở Front-end.

---

## 4.3. Hướng phát triển tương lai

Từ các hạn chế được xác định ở trên, nhóm đề xuất các hướng phát triển nâng cấp hệ thống trong tương lai như sau:

1.  **Tích hợp xuất tài liệu giấy điện tử**:
    *   Sử dụng các thư viện xuất file của Java (như JasperReports, iText) để phát triển tính năng xuất hợp đồng thuê phòng và hóa đơn dịch vụ hàng tháng dưới dạng file PDF/Word chuẩn hóa phục vụ in ấn.
2.  **Nâng cấp hệ thống thông báo real-time**:
    *   Ứng dụng **WebSocket** hoặc Server-Sent Events (SSE) để truyền tải các thông báo đẩy thời gian thực tức thì (Duyệt hợp đồng, hóa đơn mới, xác nhận thanh toán...) lên màn hình người dùng mà không yêu cầu tải lại trang.
3.  **Bổ sung báo cáo - thống kê chi tiết**:
    *   Xây dựng bộ lọc thống kê tài chính chuyên sâu theo khoảng thời gian tùy chọn (tháng, quý, năm), đồng thời tích hợp tính năng kết xuất báo cáo doanh thu và công suất phòng ra định dạng file Excel (.xlsx).
4.  **Tối ưu tìm kiếm nâng cao**:
    *   Tích hợp công cụ tìm kiếm Elasticsearch để hỗ trợ tìm kiếm nâng cao, tìm kiếm mờ (fuzzy search) đối với lượng lớn bản ghi khách thuê, hợp đồng và lịch sử giao dịch hóa đơn.
5.  **Áp dụng quy trình DevOps & Triển khai Cloud**:
    *   Cấu hình quy trình tự động hóa **CI/CD** sử dụng GitHub Actions hoặc Jenkins để tự động chạy các bài kiểm thử và đóng gói build sản phẩm mỗi khi có cập nhật mã nguồn.
    *   Đóng gói ứng dụng bằng **Docker Containers** và triển khai hệ thống lên máy chủ VPS (như AWS, Azure, Google Cloud, hoặc Render/Heroku) kết hợp cài đặt chứng chỉ bảo mật HTTPS (SSL).
