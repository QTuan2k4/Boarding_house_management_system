# CHƯƠNG 3: XÂY DỰNG HỆ THỐNG (IMPLEMENTATION)

## 3.1. Môi trường phát triển

Phần này trình bày các công cụ, ngôn ngữ lập trình, framework và cấu hình môi trường được sử dụng để xây dựng hệ thống Quản lý nhà trọ (BHMS). Hệ thống được phát triển theo kiến trúc phân tách rõ ràng giữa Frontend (Client SPA) và Backend (RESTful API), đảm bảo hiệu năng tối ưu, tính bảo mật cao và khả năng mở rộng linh hoạt.

### 3.1.1. Công nghệ Lập trình và Framework (Technology Stack)

Hệ thống sử dụng các công nghệ hiện đại và chuẩn hóa trong phát triển phần mềm:
*   **Back-end**:
    *   **Ngôn ngữ**: Java 21 (với các tính năng tối ưu về hiệu suất và cấu pháp mới).
    *   **Framework**: Spring Boot 3.x, Spring Web (REST API), Spring Security (Xác thực và phân quyền bằng cơ chế Stateless JWT).
    *   **Thư viện tiện ích**: Spring Boot Starter Mail (kết nối Gmail SMTP), Apache POI (xử lý đọc/ghi file Excel cho tính năng import chỉ số điện nước).
*   **ORM (Object-Relational Mapping)**: Spring Data JPA kết hợp Hibernate giúp quản lý các truy vấn CSDL dưới dạng đối tượng, tự động ánh xạ quan hệ thực thể.
*   **Front-end**:
    *   **Thư viện**: ReactJS (Single Page Application).
    *   **Ngôn ngữ**: TypeScript (Kiểm soát kiểu dữ liệu tĩnh).
    *   **Build Tool**: Vite (Tối ưu hóa thời gian build và Hot Module Replacement).
    *   **Styling**: Tailwind CSS (Thiết kế responsive nhanh chóng) kết hợp Material-UI (MUI) components nâng cao tính thẩm mỹ.
    *   **State Management**: Redux Toolkit quản lý trạng thái toàn cục của ứng dụng (Authentication, Rooms, Invoices, Contracts).
*   **Database**: MySQL (Hệ quản trị cơ sở dữ liệu quan hệ), kết hợp công cụ **Flyway** để quản lý lịch sử migration cấu trúc bảng tự động.
*   **Cloud & Dịch vụ tích hợp**:
    *   **Cloudinary**: Lưu trữ và tối ưu hóa hình ảnh đại diện của khách thuê tải lên trực tiếp.
    *   **Cổng thanh toán VNPay Sandbox**: Tích hợp thanh toán trực tuyến mô phỏng thực tế.
*   **Version Control**: Git và GitHub.

### 3.1.2. Môi trường và Công cụ Phát triển

Quá trình phát triển hệ thống sử dụng các công cụ lập trình chuyên nghiệp:
*   **IDE**: Microsoft Visual Studio Code (VS Code) dùng cho phát triển Frontend và JetBrains IntelliJ IDEA dùng cho phát triển Backend.
*   **Quản lý mã nguồn**: Git client, GitHub.
*   **Quản trị Cơ sở dữ liệu**: MySQL Workbench, DBeaver, hoặc phpMyAdmin dùng để quản trị dữ liệu MySQL cục bộ.
*   **Kiểm thử API**: Postman dùng để phát triển, chạy thử và kiểm nghiệm luồng dữ liệu của các API endpoints độc lập trước khi tích hợp lên giao diện.
*   **Quản lý thư viện phụ thuộc (Package Managers)**: Maven (phía Backend) và npm (phía Frontend).

### 3.1.3. Cấu hình Máy tính Cá nhân

Quá trình phát triển và kiểm thử hệ thống được thực hiện trên cấu hình máy tính cá nhân tiêu chuẩn để đảm bảo việc biên dịch và chạy đồng thời cả Front-end dev server, Back-end dev server, cùng MySQL diễn ra mượt mà:
*   **Bộ vi xử lý (CPU)**: Intel Core i5 thế hệ thứ 10 trở lên hoặc AMD Ryzen 5 tương đương.
*   **Bộ nhớ trong (RAM)**: Tối thiểu 16 GB DDR4 để đáp ứng việc chạy song song IDE, Docker/MySQL Database, và trình duyệt Chrome kiểm thử.
*   **Ổ cứng**: SSD NVMe tối thiểu 256 GB đảm bảo tốc độ khởi tạo dự án và Hot-reload nhanh.

### 3.1.4. Link Mã nguồn

Mã nguồn hoàn chỉnh của dự án được lưu trữ và quản lý công khai trên GitHub:
*   **Link mã nguồn**: [https://github.com/QTuan2k4/Dormitory-Management-System](https://github.com/QTuan2k4/Dormitory-Management-System)

---

## 3.2. Cấu trúc dự án

Hệ thống Quản lý nhà trọ (BHMS) được thiết kế theo mô hình **Client-Server rời** (Decoupled Architecture), giao tiếp với nhau phi trạng thái qua giao thức HTTP RESTful API.

### 3.2.1. Biểu đồ Cấu trúc Phân lớp (Layered Architecture Diagram)

Sơ đồ kiến trúc tổng quan thể hiện cấu trúc phân lớp và luồng tương tác dữ liệu trong hệ thống BHMS:

```mermaid
graph TD
    subgraph Client ["Client Side (Trình duyệt người dùng)"]
        UI[React Components / UI] <--> State[Redux Store / State]
        UI --> Axios[Axios API Client]
    end

    subgraph External ["Dịch vụ bên ngoài"]
        VN[VNPay API Gateway]
        CL[Cloudinary Image Storage]
        Mail[Gmail SMTP Server]
    end

    subgraph Server ["Server Side (Spring Boot API Server)"]
        Security[Spring Security & JWT Filter]
        Controller[REST Controllers]
        Service[Service Implementation Layer]
        Repository[Spring Data JPA Layer]
    end

    subgraph Data ["Database Layer"]
        DB[(MySQL Database)]
        Flyway[Flyway Migration]
    end

    %% Luồng tương tác
    Axios <-->|HTTP Request / JSON Response| Security
    Security <--> Controller
    Controller <--> Service
    Service <--> Repository
    Repository <-->|Hibernate ORM / SQL| DB
    Flyway -.->|Tự động đồng bộ| DB

    %% Tương tác với dịch vụ ngoài
    Axios -.->|Chuyển hướng giao dịch| VN
    VN -.->|IPN Callbacks| Controller
    Service -.->|Uploads ảnh| CL
    Service -.->|Gửi OTP / Hóa đơn| Mail
    Mail -.->|Gửi thư điện tử| UserEmail([Email Người dùng])
```

**Mô tả Luồng Xử lý Dữ liệu**:
1.  **Người dùng tương tác**: Khách thuê hoặc Chủ trọ thao tác trên giao diện React (bấm nút, nhập form).
2.  **Gửi yêu cầu**: Giao diện gọi hàm thông qua API Client (Axios) để gửi HTTP request (kèm Access Token JWT trong Header `Authorization: Bearer <token>`).
3.  **Xác thực bảo mật**: Spring Security Filter đón nhận request, kiểm tra chữ ký JWT. Nếu Token không hợp lệ, trả về lỗi HTTP 401/403. Nếu hợp lệ, cấp quyền đi tiếp.
4.  **Điều phối API**: REST Controller tiếp nhận dữ liệu đầu vào (DTO), thực hiện kiểm tra tính hợp lệ sơ bộ (Validation) và chuyển tới Service xử lý.
5.  **Xử lý nghiệp vụ**: Tầng Service đảm nhận thực hiện toàn bộ logic nghiệp vụ (tính hóa đơn, tạo hợp đồng, kiểm tra công tơ điện nước).
6.  **Truy vấn dữ liệu**: Service gọi các hàm truy vấn của Repository. Spring Data JPA tự động dịch thành câu lệnh SQL gửi tới CSDL MySQL thông qua Hibernate ORM.
7.  **Phản hồi dữ liệu**: CSDL MySQL thực thi, trả kết quả cho Repository để đưa về Service. Service map dữ liệu sang DTO và chuyển cho Controller.
8.  **Trả về Client**: Controller đóng gói kết quả vào đối tượng JSON (`ApiResponse`) và trả về Frontend qua HTTP Response.
9.  **Cập nhật UI**: Axios nhận kết quả JSON, Frontend cập nhật Redux store hoặc cục bộ state để tự động render lại giao diện, thông báo kết quả cho người dùng.

### 3.2.2. Ý nghĩa và Vai trò của các Package

Mã nguồn được tổ chức thành các thư mục tương ứng với từng vai trò trong hệ thống:

#### 1. Thư mục Back-end (com.goattuna.api)
*   `controllers/`: Tiếp nhận HTTP Request, xử lý xác thực đầu vào và phản hồi dữ liệu JSON.
*   `services/`: Thực hiện logic nghiệp vụ cốt lõi của hệ thống (hợp đồng, hóa đơn, thanh toán).
*   `repositories/`: Định nghĩa các hàm tương tác cơ sở dữ liệu MySQL (Spring Data JPA).
*   `models/`: Chứa các thực thể cơ sở dữ liệu (`entities`), đối tượng truyền tải (`dto`) và bộ ánh xạ (`mappers`).
*   `config/`: Cấu hình hệ thống (bảo mật Spring Security, CORS, cổng thanh toán VNPay, email).
*   `exceptions/` & `common/`: Xử lý lỗi tập trung và chứa các hằng số, lớp dùng chung.

#### 2. Thư mục Front-end (src/)
*   `pages/`: Chứa các trang giao diện chức năng (Dashboard, Rooms, Invoices, Contracts,...).
*   `components/` & `layouts/`: Chứa các thành phần UI dùng chung và khung bố cục giao diện phân quyền.
*   `features/` & `app/`: Quản lý trạng thái toàn cục ứng dụng bằng Redux Toolkit.
*   `services/` & `types/`: Giao tiếp HTTP API bằng Axios và định nghĩa kiểu dữ liệu TypeScript.
*   `router/`: Định nghĩa hệ thống tuyến đường và kiểm soát quyền truy cập trang.

### 3.2.3. Cấu trúc Tài nguyên (Resources)

*   **Tài nguyên Back-end**:
    *   `application.properties`: Tệp cấu hình các thông số chạy máy chủ, kết nối CSDL MySQL, cấu hình Flyway, khóa bảo mật JWT, cổng API Server (`8080`), thông số VNPay và tài khoản gửi Mail.
    *   `db/migration/`: Chứa các file SQL Flyway (ví dụ: `V1__init_boarding_house_management.sql`) được dùng để tự động khởi tạo dữ liệu và cấu trúc bảng khi ứng dụng Start.
    *   `templates/`: Chứa các mẫu template HTML Thymeleaf dùng cho cấu hình gửi Email.
*   **Tài nguyên Front-end**:
    *   `vite.config.ts`: Cấu hình biên dịch Vite, nén tài nguyên, proxy api và tạo các đường dẫn tắt alias (`@/*`).
    *   `index.css`: Cấu hình các style chung và các Tailwind CSS directive.

---

## 3.3. Triển khai hệ thống thử nghiệm

Mục này mô tả cấu hình chạy thử nghiệm và kiểm thử hệ thống BHMS tại môi trường cục bộ (Local Development Environment).

### 3.3.1. Môi trường Thử nghiệm và Dịch vụ

Hệ thống được chạy thử nghiệm trên máy tính lập trình viên local bao gồm các tiến trình chính:

1.  **API REST Server (Spring Boot)**:
    *   Chạy trên máy chủ Tomcat nhúng của Spring Boot.
    *   Lắng nghe trên cổng `8080`.
    *   Tiếp nhận các HTTP request gửi từ Client ReactJS, thực hiện các nghiệp vụ tính toán, đọc ghi CSDL MySQL và trả về JSON.
2.  **Client Web Server (ReactJS + Vite)**:
    *   Vite chạy một máy chủ phát triển cục bộ và lắng nghe trên cổng `5173`.
    *   Người dùng truy cập qua trình duyệt Chrome tại địa chỉ `http://localhost:5173`.
3.  **Cơ sở dữ liệu MySQL**:
    *   Chạy database MySQL cục bộ.
    *   Flyway tự động đồng bộ cấu trúc bảng và dữ liệu mẫu khi start backend.
4.  **Dịch vụ lưu trữ & Bên thứ ba**:
    *   **Cloudinary**: Khi người dùng tải ảnh đại diện lên qua Frontend, ảnh được upload thẳng lên Cloudinary và trả về liên kết URL để lưu vào MySQL.
    *   **VNPay Sandbox**: Khi khách thuê thanh toán, hệ thống mở cổng giao dịch VNPay Sandbox trên trình duyệt. Sau khi giả lập thanh toán thành công, cổng VNPay tự động gọi webhook IPN gửi về cổng `8080` của Backend để cập nhật hóa đơn.
    *   **Google Mail SMTP**: Tự động gửi email mã OTP khi khách thuê đăng ký/đổi mật khẩu và email thông báo bảng hóa đơn tiền điện nước hàng tháng.

### 3.3.2. Các bước Cài đặt và Chạy Hệ thống (Installation/Setup Steps)

Để khởi chạy toàn bộ hệ thống thử nghiệm gồm Frontend và Backend trên máy tính cá nhân, thực hiện các bước cấu hình sau:

#### 1. Chuẩn bị yêu cầu hệ thống
*   Cài đặt **Java JDK 21**.
*   Cài đặt **Node.js** (đã bao gồm trình quản lý gói `npm`).
*   Cài đặt **MySQL Server** phiên bản 8.0 trở lên.

#### 2. Tải mã nguồn dự án
*   Mở Terminal/PowerShell và clone kho mã nguồn dự án bằng Git:
    ```bash
    git clone https://github.com/QTuan2k4/Dormitory-Management-System
    ```

#### 3. Cài đặt và Khởi chạy Back-end (Spring Boot)
1.  **Cấu hình Cơ sở dữ liệu**:
    *   Mở công cụ quản trị MySQL và tạo một cơ sở dữ liệu mới có tên là `boarding_house_management`.
    *   Tạo file cấu hình `.env` tại thư mục `BE-GoatTuna/envs/.env` và thiết lập các thông số kết nối CSDL cùng các khóa bảo mật tương ứng:
        ```env
        URL_DB=jdbc:mysql://localhost:3306/boarding_house_management?useSSL=false&serverTimezone=UTC
        USERNAME_DB=[TÊN_ĐĂNG_NHẬP_MYSQL]
        PASSWORD_DB=[MẬT_KHẨU_MYSQL]
        JWT_SECRET=[MÃ_BÍ_MẬT_JWT_TỰ_CHỌN]
        ```
2.  **Chạy ứng dụng**:
    *   **Cách 1 (Sử dụng Script)**: Mở PowerShell tại thư mục `BE-GoatTuna` và khởi chạy file script:
        ```powershell
        ./run.ps1
        ```
    *   **Cách 2 (Sử dụng Maven)**: Mở Terminal tại thư mục `BE-GoatTuna` và gõ lệnh chạy:
        ```bash
        mvn spring-boot:run
        ```
    *   *Lưu ý*: Sau khi ứng dụng Backend khởi động thành công, thư viện **Flyway** sẽ tự động thực thi các script SQL migration để tạo các bảng dữ liệu trong cơ sở dữ liệu local.

#### 4. Cài đặt và Khởi chạy Front-end (ReactJS)
1.  Mở một Terminal mới tại thư mục `FE-GoatTuna`.
2.  Tiến hành cài đặt tất cả các thư viện phụ thuộc (node modules) của giao diện:
    ```bash
    npm install
    ```
3.  Khởi động máy chủ phát triển cục bộ Vite:
    ```bash
    npm run dev
    ```

#### 5. Truy cập hệ thống
*   **Giao diện người dùng (React UI)**: Mở trình duyệt web và truy cập địa chỉ `http://localhost:5173`.
*   **Tài liệu API (Swagger UI)**: Để xem và thử nghiệm các API endpoints trực tiếp từ Backend, truy cập địa chỉ `http://localhost:8080/swagger-ui.html`.

