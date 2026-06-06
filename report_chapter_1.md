# CHƯƠNG 1: GIỚI THIỆU TỔNG QUAN

## 1.1. Tổng quan về hệ thống Quản lý phòng trọ

Hiện nay, việc quản lý các cơ sở lưu trú, phòng trọ, hoặc ký túc xá đang đối mặt với nhiều thách thức lớn. Ban quản lý hoặc các chủ trọ thường phải thực hiện các nghiệp vụ quản lý bằng sổ sách ghi chép tay hoặc qua các file Excel phức tạp, dẫn đến:
* **Khó khăn trong việc theo dõi tình trạng phòng**: Cập nhật trạng thái phòng thực tế (phòng trống, đã thuê, đang bảo trì/sửa chữa) theo thời gian thực gặp nhiều bất tiện.
* **Dễ sai sót trong tính toán tài chính**: Việc tính toán và tổng hợp hóa đơn tiền điện, tiền nước, cùng các dịch vụ đi kèm hàng tháng (như wifi, rác, gửi xe, vệ sinh...) thủ công dễ xảy ra nhầm lẫn và mất nhiều thời gian đối chiếu.
* **Mất thời gian trong việc theo dõi và nhắc nợ**: Nhắc nhở người thuê thanh toán tiền nhà và các dịch vụ hàng tháng tốn kém công sức, dễ gây bất tiện cho cả hai bên.
* **Lưu trữ và tra cứu thông tin bất tiện**: Các thông tin khách thuê, lịch sử giao dịch và hồ sơ hợp đồng được lưu trữ rời rạc, gây khó khăn khi cần tra cứu nhanh hoặc tiến hành các thủ tục gia hạn/thanh lý hợp đồng.
* **Người thuê thiếu kênh thông tin minh bạch**: Khách thuê không có cổng thông tin trực quan để chủ động theo dõi chỉ số điện nước tiêu thụ, chi tiết hợp đồng, lịch sử thanh toán hóa đơn của mình hoặc nhận các thông báo quan trọng từ ban quản lý.

Dự án **"Hệ thống Quản lý nhà trọ (BHMS)"** ra đời nhằm giải quyết triệt để các bài toán trên. Đây là một nền tảng Web Application toàn diện cung cấp giải pháp chuyển đổi số trọn gói cho các đối tượng sử dụng chính trong hệ thống:
* **Với Chủ trọ / Ban quản lý (Admin - ROLE_ADMIN)**: Cung cấp một bảng điều khiển trung tâm (Dashboard) để quản lý danh sách phòng trọ, danh mục dịch vụ, thông tin người thuê, tạo mới và quản lý hợp đồng (gia hạn/thanh lý), tự động hóa việc tính toán hóa đơn hàng tháng (hỗ trợ nhập chỉ số điện nước hàng loạt bằng file Excel), kiểm soát trạng thái thanh toán (bằng tiền mặt hoặc thanh toán trực tuyến qua cổng VNPay), gửi thông báo và theo dõi báo cáo thống kê doanh thu trực quan.
* **Với Khách thuê trọ (User - ROLE_USER)**: Cung cấp một cổng thông tin cá nhân (User Portal) giúp xem thông tin cá nhân, chi tiết hợp đồng đang thuê, nhận thông báo tức thời khi có hóa đơn mới, xem chi tiết bóc tách các khoản chi phí điện nước và thanh toán trực tuyến thuận tiện qua cổng thanh toán VNPay Sandbox.

Mục tiêu cốt lõi của hệ thống là tự động hóa các tác vụ lặp lại (như tự động tính hóa đơn, gửi email thông báo), minh bạch hóa thông tin (lịch sử thanh toán, chỉ số điện nước công khai) và nâng cao sự tiện lợi, chuyên nghiệp cho cả chủ trọ và khách thuê.

---

## 1.2. Công nghệ sử dụng

### 1.2.1. Tóm tắt các công nghệ sử dụng

| STT | Nhóm công nghệ | Tên công nghệ/thư viện | Ứng dụng trong sản phẩm |
| :---: | :--- | :--- | :--- |
| 1 | Front-end | ReactJS | Thư viện JavaScript xây dựng giao diện người dùng Single Page Application (SPA) động, mượt mà và tối ưu hóa hiệu năng render. |
| 2 | Front-end | TypeScript | Ngôn ngữ mở rộng bổ sung kiểu dữ liệu tĩnh (static typing) cho JavaScript, giúp giảm thiểu lỗi cú pháp và logic trong quá trình phát triển. |
| 3 | Front-end | Vite | Công cụ build tool thế hệ mới với tốc độ khởi động cực nhanh và cơ chế Hot Module Replacement (HMR) giúp tối ưu thời gian phát triển. |
| 4 | Front-end | TailwindCSS | Framework CSS hỗ trợ thiết kế giao diện responsive hiện đại, linh hoạt theo dạng tiện ích (utility-first). |
| 5 | Front-end | Material-UI (MUI) | Thư viện giao diện cung cấp các thành phần UI (Components) chuẩn hóa, nâng cao tính chuyên nghiệp và thẩm mỹ của bảng điều khiển. |
| 6 | Back-end | Spring Boot (Java 21) | Framework Java để xây dựng RESTful API, quản lý kiến trúc 3 lớp (Controller - Service - Repository), xử lý toàn bộ logic nghiệp vụ phía máy chủ và tích hợp bảo mật. |
| 7 | Bảo mật | Spring Security & JWT | Quản lý xác thực (Authentication) và phân quyền (Authorization) chặt chẽ giữa 2 vai trò Admin và User thông qua cơ chế mã thông báo (token) phi trạng thái. |
| 8 | Cơ sở dữ liệu | MySQL | Hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) dùng để lưu trữ toàn bộ dữ liệu của hệ thống (phòng, người dùng, hợp đồng, hóa đơn, thông báo). |
| 9 | Cơ sở dữ liệu | Flyway | Thư viện quản lý và kiểm soát các phiên bản cấu trúc cơ sở dữ liệu (Database Schema Migration) tự động và nhất quán. |
| 10 | Tiện ích / API | VNPay API | Tích hợp cổng thanh toán trực tuyến giúp khách thuê thanh toán hóa đơn nhanh chóng và tự động cập nhật trạng thái hóa đơn. |
| 11 | Tiện ích / API | Cloudinary | Dịch vụ điện toán đám mây hỗ trợ lưu trữ, quản lý và tối ưu hóa hình ảnh tải lên từ hệ thống (ảnh đại diện, ảnh phòng). |
| 12 | Tiện ích / API | Spring Boot Starter Mail | Thư viện hỗ trợ kết nối với Google SMTP Server để thực hiện gửi email tự động (như gửi mã OTP xác thực, thông báo hóa đơn). |
| 13 | Tiện ích / API | Thymeleaf | Đóng vai trò là Template Engine phía máy chủ để thiết kế và kết xuất nội dung HTML động cho các mẫu email tự động. |
| 14 | Tiện ích / API | Apache POI | Thư viện hỗ trợ xử lý đọc/ghi tệp tin Excel (.xlsx) để phục vụ chức năng nhập chỉ số điện nước hàng loạt từ file biểu mẫu. |
| 15 | Kiểm thử | JUnit 5 & Mockito | Thực hiện viết và chạy các ca kiểm thử đơn vị (Unit Test) và kiểm thử tích hợp (Integration Test) cho mã nguồn Back-end. |
| 16 | Kiểm thử | MSW (Mock Service Worker) & Postman | MSW giả lập API để kiểm thử frontend độc lập; Postman hỗ trợ kiểm thử thủ công và tự động hóa các API endpoint. |
| 17 | Công cụ hỗ trợ | Git | Hệ thống quản lý mã nguồn phân tán, điều phối việc phát triển nhóm. |
| 18 | Công cụ hỗ trợ | Figma | Thiết kế Wireframe, Mockup và prototype luồng giao diện người dùng. |

---

### 1.2.2. Mô tả các công nghệ sử dụng

* **ReactJS, TypeScript & Vite**: 
  ReactJS là một thư viện JavaScript mã nguồn mở được phát triển bởi Meta, chuyên dùng để xây dựng giao diện người dùng SPA (Single Page Application) tương tác cao. Kết hợp với TypeScript, hệ thống đảm bảo được tính chặt chẽ về mặt dữ liệu, giảm thiểu các lỗi cú pháp và runtime thông qua cơ chế kiểm tra kiểu tĩnh (static typing). Vite được lựa chọn làm công cụ build thay vì Create React App truyền thống do có tốc độ khởi động máy chủ phát triển và hot-reload cực nhanh. Sự kết hợp này mang lại trải nghiệm phát triển tối ưu và giúp giao diện người dùng của hệ thống phản hồi tức thì với người dùng.

* **Spring Boot & Java 21**:
  Spring Boot là một framework phát triển ứng dụng back-end dựa trên nền tảng Java, giúp tối giản hóa quá trình cấu hình và triển khai ứng dụng. Hệ thống sử dụng Java 21 cùng kiến trúc 3 lớp tiêu chuẩn (Controller – Service – Repository) kết hợp với các DTO và MapStruct để ánh xạ dữ liệu rõ ràng. Với hệ sinh thái phong phú bao gồm Spring Data JPA để tương tác dữ liệu và Spring Security cùng cơ chế JSON Web Token (JWT) để kiểm soát phiên đăng nhập cũng như phân quyền truy cập API. Spring Boot giúp hệ thống đạt được độ bảo mật, tính ổn định cao và dễ dàng mở rộng khi số lượng phòng trọ tăng lên.

* **MySQL & Flyway**:
  MySQL là hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) mã nguồn mở phổ biến và ổn định. MySQL được sử dụng để lưu trữ các thực thể thông tin như tài khoản người dùng, cấu hình phòng trọ, danh mục đơn giá dịch vụ, thông tin chi tiết hợp đồng và lịch sử hóa đơn dịch vụ hàng tháng. Nhằm duy trì tính đồng bộ cấu trúc database khi nhiều lập trình viên cùng tham gia phát triển dự án, Flyway được tích hợp. Công cụ này theo dõi và thực thi các tệp tin SQL Migration (`V1`, `V2`, `V3`,...) theo thứ tự phiên bản mỗi khi ứng dụng khởi chạy, giúp tự động tạo và cập nhật cấu trúc bảng mà không lo xung đột.

* **VNPay Payment Gateway**:
  VNPay là cổng thanh toán điện tử hàng đầu tại Việt Nam, kết nối trực tiếp với hơn 40 ngân hàng và các ví điện tử lớn. Dự án tích hợp VNPay API Sandbox để xử lý các giao dịch hóa đơn trực tuyến tự động. Khi khách thuê thực hiện thanh toán hóa đơn trên hệ thống, ứng dụng sẽ sinh ra một URL thanh toán bảo mật dẫn sang cổng VNPay. Sau khi giao dịch hoàn tất, VNPay sẽ gửi kết quả phản hồi (IPN/Callback) về hệ thống, từ đó backend tự động cập nhật trạng thái hóa đơn sang đã thanh toán (`PAID`), lưu ngày giờ giao dịch và ghi nhận dòng tiền mà không cần chủ trọ thao tác xác nhận thủ công.

* **Thymeleaf & Spring Mail**:
  Thymeleaf là một Java Template Engine mạnh mẽ. Mặc dù giao diện ứng dụng chính được xây dựng bằng ReactJS, Thymeleaf vẫn được tận dụng hiệu quả ở phía Back-end nhằm xây dựng các mẫu email HTML động (Email Templates). Khi có các sự kiện đặc biệt xảy ra (như đăng ký tài khoản cần mã OTP xác thực, hoặc xuất hóa đơn điện nước hàng tháng cho khách thuê), thư viện Spring Boot Mail (`JavaMailSender`) sẽ kết xuất nội dung HTML động bằng Thymeleaf và tự động gửi tới email cá nhân của khách thuê thông qua máy chủ SMTP của Google, giúp gia tăng sự chuyên nghiệp và minh bạch thông tin.

* **Apache POI**:
  Apache POI là một thư viện Java phổ biến cung cấp các API để đọc và ghi dữ liệu từ các định dạng tệp tin của Microsoft Office (đặc biệt là Excel `.xlsx`). Trong phân hệ Admin của hệ thống, Apache POI đóng vai trò nòng cốt để hiện thực hóa tính năng import dữ liệu chỉ số điện nước hàng tháng của toàn bộ các phòng trọ từ một file Excel biểu mẫu. Thay vì phải điền chỉ số cũ/mới thủ công cho từng phòng trên giao diện, chủ trọ chỉ cần chỉnh sửa một tệp tin Excel duy nhất và upload lên hệ thống. Apache POI sẽ phân tích cú pháp tệp tin, tự động bóc tách chỉ số và tính toán ra hóa đơn hàng loạt tức thì.
