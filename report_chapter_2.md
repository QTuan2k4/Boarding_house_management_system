# CHƯƠNG 2: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

## 2.1. Yêu cầu người dùng

### 2.1.1. Xác định người dùng hệ thống
Hệ thống Quản lý nhà trọ (BHMS) có hai loại người dùng chính, mỗi loại có vai trò và quyền hạn khác nhau trong hệ thống để đảm bảo tính phân quyền và bảo mật dữ liệu.

1. **Chủ trọ / Ban quản lý (Admin - ROLE_ADMIN)**
Là nhóm người dùng có quyền quản lý và vận hành toàn bộ hoạt động của hệ thống phòng trọ/nhà trọ.
Các chức năng chính:
- **Quản lý phòng trọ**: Cấu hình các thông tin cơ bản của phòng trọ như số phòng, giá thuê cơ bản, diện tích và cập nhật trạng thái phòng (Trống / Đang thuê / Bảo trì).
- **Quản lý dịch vụ**: Thiết lập danh mục các dịch vụ đi kèm (Điện, nước, mạng internet, rác, gửi xe...), đơn giá dịch vụ và cấu hình đơn vị tính phù hợp.
- **Quản lý tài khoản & Khách thuê**: Tạo mới tài khoản và quản lý thông tin hồ sơ của khách thuê trọ (họ tên, số điện thoại, email, số CCCD).
- **Quản lý hợp đồng thuê**: Tạo lập hợp đồng thuê mới, gán khách thuê vào phòng tương ứng, chọn danh sách dịch vụ đi kèm, cài đặt chỉ số điện nước đầu kỳ, giá trị tiền cọc và thực hiện các nghiệp vụ gia hạn hoặc thanh lý hợp đồng.
- **Quản lý hóa đơn**: Nhập chỉ số điện nước mới hàng tháng thủ công hoặc import hàng loạt từ file Excel. Hệ thống tự động tính toán tổng số tiền (Tiền phòng + Tiền điện/nước tiêu thụ + Các phí dịch vụ khác) và tạo hóa đơn.
- **Quản lý thanh toán**: Theo dõi lịch sử hóa đơn, xác nhận thanh toán trực tiếp bằng tiền mặt hoặc giám sát thanh toán tự động thông qua cổng thanh toán VNPay Sandbox.
- **Hệ thống thông báo**: Gửi các thông báo chung đến toàn hệ thống hoặc gửi thông báo riêng đến từng cá nhân. Tự động hóa việc gửi email thông báo hóa đơn và thông báo xác nhận thanh toán.
- **Báo cáo và thống kê**: Dashboard hiển thị biểu đồ thống kê doanh thu theo thời gian (tháng/quý), công suất lấp đầy phòng trọ thực tế.

2. **Khách thuê trọ (User - ROLE_USER)**
Là nhóm người dùng trực tiếp thuê phòng và sử dụng các tiện ích dịch vụ do chủ trọ cung cấp.
Các chức năng chính:
- **Quản lý tài khoản cá nhân**: Xem và chỉnh sửa thông tin hồ sơ cá nhân (avatar, số điện thoại, email, số căn cước công dân), thay đổi mật khẩu tài khoản.
- **Xem thông tin hợp đồng**: Tra cứu chi tiết hợp đồng thuê hiện đang có hiệu lực (ngày bắt đầu/kết thúc, tiền cọc, số phòng trọ, danh sách các dịch vụ đi kèm và đơn giá tương ứng).
- **Theo dõi hóa đơn & Thanh toán**: Xem danh sách hóa đơn hàng tháng, bóc tách chi tiết từng khoản chi phí (chỉ số điện nước cũ/mới, lượng tiêu thụ thực tế, thành tiền) và thực hiện thanh toán trực tuyến nhanh chóng thông qua cổng thanh toán VNPay Sandbox.
- **Hộp thư thông báo**: Nhận các thông báo từ chủ trọ và các thông báo hệ thống tự động (thông báo hóa đơn mới, thông báo xác nhận giao dịch thành công).

---

### 2.1.2. Mô tả yêu cầu người dùng

1. **Yêu cầu của Chủ trọ / Ban quản lý (Admin)**
- **Quản lý phòng trọ**:
  - Xem danh sách toàn bộ phòng dưới dạng thẻ trực quan (Cards) phân biệt rõ màu sắc theo trạng thái (AVAILABLE / RENTED / MAINTENANCE).
  - Cho phép thực hiện các thao tác thêm mới, chỉnh sửa thông tin (diện tích, giá thuê, mô tả phòng) và xóa phòng trọ.
- **Quản lý dịch vụ**:
  - CRUD (Thêm, Sửa, Xóa) thông tin các loại dịch vụ đi kèm.
  - Cấu hình đơn giá động và đơn vị tính tương ứng (theo số khối, kWh, theo người, theo phòng). Mức giá mới điều chỉnh chỉ áp dụng cho các hóa đơn được lập sau thời điểm thay đổi.
- **Quản lý người dùng & Hợp đồng**:
  - Xem danh sách khách thuê trọ, hỗ trợ tìm kiếm theo tên, số điện thoại hoặc CCCD và phân trang dữ liệu.
  - Cung cấp giao diện tạo mới hợp đồng (CreateContractPage) trực quan qua quy trình các bước (Stepper): chọn khách thuê -> chọn phòng trống -> cấu hình dịch vụ & số điện nước đầu kỳ -> thiết lập thời gian hợp đồng và tiền cọc.
  - Cho phép gia hạn hợp đồng khi hết hạn hoặc thanh lý hợp đồng (tự động giải phóng trạng thái phòng về AVAILABLE khi thanh lý).
- **Quản lý hóa đơn & Thanh toán**:
  - Cung cấp giao diện quản lý danh sách hóa đơn tập trung, cho phép lọc hóa đơn theo phòng hoặc trạng thái thanh toán (PAID / UNPAID).
  - Tự động sinh hóa đơn khi nhập chỉ số điện nước mới hoặc import file Excel chứa chỉ số mới của tất cả các phòng để tối ưu hóa thời gian quản lý.
  - Cho phép chỉnh sửa (chỉ với hóa đơn UNPAID) hoặc xóa hóa đơn chưa thanh toán, hỗ trợ cơ chế tự động hoàn tác chỉ số điện nước cũ (old indicators) về trạng thái trước đó để bảo toàn tính nhất quán dữ liệu của chu kỳ sau.
  - Hỗ trợ thanh toán thủ công (CASH) và nhận thanh toán tự động qua VNPay.
- **Báo cáo và thống kê**:
  - Cập nhật số liệu tức thì lên Dashboard thống kê tổng doanh thu thu được hàng tháng, tổng số phòng đang thuê, số lượng phòng trống và tỉ lệ lấp đầy phòng trọ.

2. **Yêu cầu của Khách thuê trọ (User)**
- **Hồ sơ cá nhân**:
  - Cập nhật thông tin số điện thoại, email và ảnh đại diện lên Cloudinary để phục vụ việc liên lạc và làm minh chứng hợp đồng.
  - Cho phép đổi mật khẩu để bảo vệ quyền riêng tư cá nhân.
- **Xem thông tin hợp đồng**:
  - Truy cập thông tin phòng đang thuê, xem thời gian bắt đầu và kết thúc thuê, số tiền cọc đã đóng để kiểm tra tính chính xác của thỏa thuận.
- **Hóa đơn và thanh toán**:
  - Tra cứu toàn bộ hóa đơn cá nhân của các kỳ trước đó để quản lý chi tiêu.
  - Xem chi tiết bóc tách từng mục dịch vụ trong hóa đơn (lượng điện nước tiêu dùng dựa trên hiệu số chỉ số cũ và mới).
  - Nhấp nút thanh toán trực tuyến dẫn sang cổng VNPay, thực hiện giao dịch thông qua ứng dụng ngân hàng hoặc thẻ ATM/thẻ quốc tế trên môi trường Sandbox.
  - Xem kết quả giao dịch tại trang Callback sau khi VNPay trả về kết quả thành công hay thất bại.
- **Hộp thư thông báo**:
  - Nhận và đọc các thông báo đẩy hiển thị tại chuông thông báo trên thanh topbar điều hướng.
  - Nhận email tự động chứa nội dung hóa đơn chi tiết ngay khi Admin chốt số và xuất hóa đơn mới hàng tháng.

---

## 2.2. Thiết kế cơ sở dữ liệu

### 2.2.1. Sơ đồ quan hệ thực thể (ER Diagram)

Để lưu trữ thông tin phòng trọ, khách thuê, hợp đồng, dịch vụ, hóa đơn và các thông báo, hệ thống sử dụng cơ sở dữ liệu quan hệ MySQL. Dưới đây là sơ đồ ER mô tả mối quan hệ giữa các bảng trong hệ thống:

```mermaid
erDiagram
    ROLES {
        bigint id PK
        varchar name UK
        varchar description
    }
    USERS {
        bigint id PK
        varchar username UK
        varchar password
        varchar full_name
        varchar phone UK
        varchar email UK
        varchar identity_card UK
        varchar status
        bigint role_id FK
        varchar avatar
        timestamp created_at
        timestamp updated_at
    }
    ROOMS {
        bigint id PK
        varchar room_number UK
        decimal price
        decimal area
        varchar status
        text description
        timestamp created_at
        timestamp updated_at
    }
    CONTRACTS {
        bigint id PK
        bigint tenant_id FK
        bigint room_id FK
        date start_date
        date end_date
        decimal deposit
        varchar status
        timestamp created_at
        timestamp updated_at
    }
    SERVICES {
        bigint id PK
        varchar name
        decimal unit_price
        varchar unit
        varchar description
        timestamp created_at
        timestamp updated_at
    }
    CONTRACT_SERVICES {
        bigint id PK
        bigint contract_id FK
        bigint service_id FK
        timestamp created_at
    }
    CONTRACT_METER_READINGS {
        bigint id PK
        bigint contract_id FK
        bigint service_id FK
        int indicator
        timestamp created_at
    }
    INVOICES {
        bigint id PK
        bigint contract_id FK
        date invoice_date
        decimal total_amount
        varchar status
        varchar payment_method
        timestamp payment_date
        timestamp created_at
        timestamp updated_at
    }
    INVOICE_DETAILS {
        bigint id PK
        bigint invoice_id FK
        bigint service_id FK
        int old_indicator
        int new_indicator
        decimal quantity
        decimal total_price
    }
    NOTIFICATIONS {
        bigint id PK
        varchar title
        text content
        varchar type
        bigint user_id FK
        boolean is_read
        timestamp created_at
    }
    REFRESH_TOKENS {
        bigint id PK
        bigint user_id FK "UK"
        varchar refresh_token UK
        timestamp expired_time
        boolean is_revoked
        timestamp revoked_at
        timestamp created_at
        timestamp updated_at
    }

    ROLES ||--o{ USERS : "has"
    USERS ||--o{ CONTRACTS : "signs"
    ROOMS ||--o{ CONTRACTS : "belongs_to"
    CONTRACTS ||--o{ CONTRACT_SERVICES : "includes"
    SERVICES ||--o{ CONTRACT_SERVICES : "is_used_in"
    CONTRACTS ||--o{ CONTRACT_METER_READINGS : "has_readings"
    SERVICES ||--o{ CONTRACT_METER_READINGS : "meters"
    CONTRACTS ||--o{ INVOICES : "billed_by"
    INVOICES ||--|{ INVOICE_DETAILS : "contains"
    SERVICES ||--o{ INVOICE_DETAILS : "details"
    USERS ||--o{ NOTIFICATIONS : "receives"
    USERS ||--o| REFRESH_TOKENS : "owns"
```

---

### 2.2.2. Chi tiết các bảng trong cơ sở dữ liệu

Dưới đây là mô tả chi tiết cấu trúc, kiểu dữ liệu, các ràng buộc và ý nghĩa của các trường trong từng bảng:

#### 1. Bảng Quyền (`roles`)
Lưu trữ thông tin về các vai trò phân quyền trong hệ thống.
* **Khóa chính**: `id`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh quyền |
| `name` | VARCHAR(50) | NOT NULL, UNIQUE | Tên vai trò (ROLE_ADMIN, ROLE_USER) |
| `description` | VARCHAR(255) | DEFAULT NULL | Mô tả chi tiết vai trò |

#### 2. Bảng Người dùng (`users`)
Lưu trữ thông tin tài khoản đăng nhập và hồ sơ cá nhân của chủ trọ và khách thuê.
* **Khóa chính**: `id`
* **Khóa ngoại**: `role_id` tham chiếu đến `roles(id)`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh người dùng |
| `username` | VARCHAR(50) | NOT NULL, UNIQUE | Tên đăng nhập tài khoản |
| `password` | VARCHAR(255) | NOT NULL | Mật khẩu (đã mã hóa BCrypt) |
| `full_name` | VARCHAR(100) | NOT NULL | Họ và tên |
| `phone` | VARCHAR(15) | NOT NULL, UNIQUE | Số điện thoại liên lạc |
| `email` | VARCHAR(100) | UNIQUE, DEFAULT NULL | Địa chỉ thư điện tử |
| `identity_card` | VARCHAR(20) | UNIQUE, DEFAULT NULL | Số CCCD dùng làm hợp đồng |
| `status` | VARCHAR(20) | DEFAULT 'ACTIVE' | Trạng thái tài khoản (ACTIVE, INACTIVE) |
| `role_id` | BIGINT | FK | Quyền hạn của tài khoản |
| `avatar` | VARCHAR(255) | DEFAULT NULL | Đường dẫn ảnh đại diện (lưu trên Cloudinary) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian khởi tạo tài khoản |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời gian cập nhật gần nhất |

#### 3. Bảng Phòng trọ (`rooms`)
Lưu trữ danh sách các phòng trọ của hệ thống.
* **Khóa chính**: `id`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh phòng trọ |
| `room_number` | VARCHAR(20) | NOT NULL, UNIQUE | Số hiệu phòng |
| `price` | DECIMAL(12,2) | NOT NULL | Giá thuê cơ bản của phòng hàng tháng |
| `area` | DECIMAL(5,2) | DEFAULT NULL | Diện tích phòng ($m^2$) |
| `status` | VARCHAR(20) | DEFAULT 'AVAILABLE' | Trạng thái phòng (AVAILABLE, OCCUPIED, MAINTENANCE) |
| `description` | TEXT | DEFAULT NULL | Mô tả chi tiết về phòng |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian thêm phòng |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời gian cập nhật thông tin phòng |

#### 4. Bảng Hợp đồng (`contracts`)
Lưu trữ thông tin các hợp đồng thuê phòng của khách thuê.
* **Khóa chính**: `id`
* **Khóa ngoại**: 
  - `tenant_id` tham chiếu đến `users(id)`
  - `room_id` tham chiếu đến `rooms(id)`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh hợp đồng |
| `tenant_id` | BIGINT | NOT NULL, FK | Người đại diện ký hợp đồng thuê |
| `room_id` | BIGINT | NOT NULL, FK | Phòng được thuê |
| `start_date` | DATE | NOT NULL | Ngày bắt đầu hiệu lực hợp đồng |
| `end_date` | DATE | NOT NULL | Ngày hết hạn hợp đồng |
| `deposit` | DECIMAL(12,2) | NOT NULL, DEFAULT 0.00 | Số tiền cọc đã đóng |
| `status` | VARCHAR(20) | DEFAULT 'ACTIVE' | Trạng thái hợp đồng (ACTIVE, EXPIRED, TERMINATED) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian tạo hợp đồng |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời gian cập nhật hợp đồng |

#### 5. Bảng Dịch vụ (`services`)
Lưu trữ thông tin danh mục các dịch vụ đi kèm trong nhà trọ.
* **Khóa chính**: `id`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh dịch vụ |
| `name` | VARCHAR(100) | NOT NULL | Tên dịch vụ (Điện, Nước, Internet,...) |
| `unit_price` | DECIMAL(12,2) | NOT NULL | Đơn giá của dịch vụ |
| `unit` | VARCHAR(20) | NOT NULL | Đơn vị tính (kWh, m3, nguoi, phong) |
| `description` | VARCHAR(255) | DEFAULT NULL | Mô tả dịch vụ |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian khởi tạo dịch vụ |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời gian cập nhật dịch vụ |

#### 6. Bảng Dịch vụ theo Hợp đồng (`contract_services`)
Bảng trung gian thể hiện các dịch vụ được đăng ký sử dụng trong từng hợp đồng cụ thể.
* **Khóa chính**: `id`
* **Khóa ngoại**:
  - `contract_id` tham chiếu đến `contracts(id)` ON DELETE CASCADE
  - `service_id` tham chiếu đến `services(id)`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh bản ghi |
| `contract_id` | BIGINT | NOT NULL, FK | Mã hợp đồng áp dụng |
| `service_id` | BIGINT | NOT NULL, FK | Mã dịch vụ đăng ký |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian thêm dịch vụ vào hợp đồng |

#### 7. Bảng Chỉ số Công tơ đầu kỳ hợp đồng (`contract_meter_readings`)
Lưu trữ chỉ số đầu kỳ của các dịch vụ tính theo công tơ (như Điện, Nước) tại thời điểm ký hợp đồng thuê.
* **Khóa chính**: `id`
* **Khóa ngoại**:
  - `contract_id` tham chiếu đến `contracts(id)` ON DELETE CASCADE
  - `service_id` tham chiếu đến `services(id)`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh bản ghi |
| `contract_id` | BIGINT | NOT NULL, FK | Mã hợp đồng tương ứng |
| `service_id` | BIGINT | NOT NULL, FK | Mã dịch vụ đo chỉ số |
| `indicator` | INT | NOT NULL | Chỉ số công tơ ban đầu đầu kỳ |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian ghi nhận chỉ số đầu kỳ |

#### 8. Bảng Hóa đơn (`invoices`)
Lưu trữ thông tin các hóa đơn thanh toán tiền phòng và dịch vụ hàng tháng.
* **Khóa chính**: `id`
* **Khóa ngoại**: `contract_id` tham chiếu đến `contracts(id)`
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh hóa đơn |
| `contract_id` | BIGINT | NOT NULL, FK | Mã hợp đồng xuất hóa đơn |
| `invoice_date` | DATE | NOT NULL | Kỳ hóa đơn (lưu ngày đại diện cho kỳ tháng/năm) |
| `total_amount` | DECIMAL(12,2) | NOT NULL, DEFAULT 0.00 | Tổng số tiền phải thanh toán |
| `status` | VARCHAR(20) | DEFAULT 'UNPAID' | Trạng thái hóa đơn (UNPAID, PAID, PARTIAL) |
| `payment_method` | VARCHAR(20) | DEFAULT NULL | Phương thức thanh toán (CASH, VNPAY) |
| `payment_date` | TIMESTAMP | DEFAULT NULL | Ngày giờ thực hiện thanh toán |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian lập hóa đơn |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời gian cập nhật hóa đơn gần nhất |

#### 9. Bảng Chi tiết hóa đơn (`invoice_details`)
Lưu trữ bóc tách chi tiết giá trị của từng loại dịch vụ cấu thành nên hóa đơn.
* **Khóa chính**: `id`
* **Khóa ngoại**:
  - `invoice_id` tham chiếu đến `invoices(id)` ON DELETE CASCADE
  - `service_id` tham chiếu đến `services(id)` (có thể NULL nếu dịch vụ bị xóa)
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh bản ghi |
| `invoice_id` | BIGINT | NOT NULL, FK | Mã hóa đơn tổng |
| `service_id` | BIGINT | FK, DEFAULT NULL | Mã dịch vụ tương ứng |
| `old_indicator` | INT | DEFAULT NULL | Chỉ số cũ (chỉ dùng cho Điện, Nước) |
| `new_indicator` | INT | DEFAULT NULL | Chỉ số mới (chỉ dùng cho Điện, Nước) |
| `quantity` | DECIMAL(8,2) | NOT NULL | Số lượng tiêu dùng trong kỳ |
| `total_price` | DECIMAL(12,2) | NOT NULL | Thành tiền của dịch vụ này ($quantity \times unit\_price$) |

#### 10. Bảng Thông báo (`notifications`)
Lưu trữ các thông báo đẩy trong hệ thống.
* **Khóa chính**: `id`
* **Khóa ngoại**: `user_id` tham chiếu đến `users(id)` (NULL nếu là thông báo chung cho toàn hệ thống)
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh thông báo |
| `title` | VARCHAR(150) | NOT NULL | Tiêu đề thông báo |
| `content` | TEXT | NOT NULL | Nội dung thông báo chi tiết |
| `type` | VARCHAR(30) | DEFAULT 'GENERAL' | Phân loại thông báo (GENERAL, INVOICE, CONTRACT) |
| `user_id` | BIGINT | FK, DEFAULT NULL | Người nhận thông báo |
| `is_read` | BOOLEAN | DEFAULT FALSE | Trạng thái đã đọc thông báo hay chưa |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời gian gửi thông báo |

#### 11. Bảng Token làm mới (`refresh_tokens`)
Hỗ trợ cơ chế làm mới JWT token phi trạng thái phía Spring Security.
* **Khóa chính**: `id`
* **Khóa ngoại**: `user_id` tham chiếu đến `users(id)` ON DELETE CASCADE (ràng buộc UNIQUE)
* **Cấu trúc bảng**:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | BIGINT | AUTO_INCREMENT, PK | Mã định danh token |
| `user_id` | BIGINT | UNIQUE, FK | Mã người sở hữu token |
| `refresh_token` | VARCHAR(255) | NOT NULL, UNIQUE | Chuỗi mã thông báo refresh token |
| `expired_time` | TIMESTAMP | NOT NULL | Thời hạn hết hiệu lực của token |
| `is_revoked` | BOOLEAN | DEFAULT FALSE | Trạng thái thu hồi token |
| `revoked_at` | TIMESTAMP | DEFAULT NULL | Thời điểm thu hồi token |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Thời điểm tạo token |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Thời điểm cập nhật token |

---

## 2.3. Thiết kế hành vi của hệ thống

Mục này trình bày chi tiết thiết kế hành vi của hệ thống Quản lý nhà trọ (BHMS) thông qua hai loại biểu đồ chính: Biểu đồ hoạt động (Activity Diagrams) mô tả luồng quy trình nghiệp vụ tổng quan và Biểu đồ trình tự (Sequence Diagrams) mô tả tương tác động chi tiết giữa các thành phần phần mềm (Client React, Spring Security, Controllers, Services, Repositories, Database và các bên thứ ba).

### 2.3.1. Biểu đồ hoạt động (Activity Diagrams)

Các biểu đồ hoạt động được thiết kế dạng phân làn (Swimlanes) để làm rõ trách nhiệm giữa các tác nhân (Khách thuê, Chủ trọ) và các thành phần hệ thống (Hệ thống Frontend/Backend, dịch vụ gửi Mail, cổng thanh toán VNPay).

#### 2.3.1.1. Quy trình Đăng ký tài khoản và Xác thực OTP

Biểu đồ mô tả quy trình khách thuê thực hiện đăng ký tài khoản trên hệ thống, nhận mã OTP kích hoạt qua email cá nhân và hoàn thành việc kích hoạt tài khoản.

```mermaid
flowchart TD
    subgraph UserLane ["Tác nhân: Khách thuê trọ"]
        Start1([Bắt đầu]) --> InputReg[Nhập thông tin đăng ký]
        InputReg --> ClickReg[Nhấn nút 'Đăng ký']
        ReceiveMail[Nhận email chứa mã OTP] --> InputOTP[Nhập mã OTP vào giao diện]
        InputOTP --> ClickConfirm[Nhấn nút 'Xác nhận OTP']
    end

    subgraph SystemLane ["Thành phần: Hệ thống (Backend & DB)"]
        ClickReg --> ValidateReg[Kiểm tra tính hợp lệ dữ liệu]
        ValidateReg --> DecReg1{Thiếu trường / Trùng lặp?}
        DecReg1 -- Có --> ShowRegErr[Hiển thị lỗi đăng ký]
        DecReg1 -- Không --> SaveTempUser[Lưu tài khoản tạm thời \n status = INACTIVE]
        SaveTempUser --> GenerateOTP[Tạo mã OTP ngẫu nhiên \n hạn dùng 5 phút]
        GenerateOTP --> TriggerMail[Kích hoạt gửi email OTP bất đồng bộ]
        
        ClickConfirm --> CheckOTP{OTP đúng và còn hạn?}
        CheckOTP -- Không --> ShowOTPErr[Hiển thị lỗi: OTP sai hoặc hết hạn]
        CheckOTP -- Có --> ActiveUser[Cập nhật tài khoản \n status = ACTIVE]
        ActiveUser --> RedirectLogin[Điều hướng về trang Đăng nhập]
    end

    subgraph MailLane ["Dịch vụ: Mail Server (Google SMTP)"]
        TriggerMail --> RenderMail[Kết xuất mẫu HTML với Thymeleaf]
        RenderMail --> SendMail[Gửi mail đến địa chỉ đăng ký]
    end

    ShowRegErr --> End1([Kết thúc])
    SendMail --> ReceiveMail
    ShowOTPErr --> End1
    RedirectLogin --> End1
```

**Mô tả hoạt động chi tiết**:
1. **Khách thuê** nhập đầy đủ thông tin đăng ký (username, password, full_name, phone, email, identity_card) trên giao diện đăng ký.
2. **Hệ thống** tiến hành kiểm tra tính hợp lệ: các trường bắt buộc không được để trống, mật khẩu xác nhận phải khớp, và kiểm tra tính duy nhất (`username`, `phone`, `email` không được trùng lặp trong CSDL).
   * Nếu dữ liệu không hợp lệ, hệ thống hiển thị thông báo lỗi tương ứng và dừng luồng.
   * Nếu hợp lệ, hệ thống tạo bản ghi người dùng mới với trạng thái ban đầu là `INACTIVE`.
3. Hệ thống tạo mã OTP gồm 6 chữ số ngẫu nhiên, lưu tạm thời kèm thời gian hết hạn (5 phút) và gọi tác vụ gửi email ngầm bất đồng bộ.
4. **Dịch vụ Mail Server** nhận yêu cầu, kết xuất nội dung HTML dựa trên mẫu template Thymeleaf và gửi mã OTP qua Gmail SMTP tới hộp thư của khách thuê.
5. Khách thuê nhận email, lấy mã OTP nhập vào màn hình xác thực trên ứng dụng.
6. Hệ thống kiểm tra mã OTP do người dùng nhập vào.
   * Nếu mã sai hoặc đã hết hạn (quá 5 phút), hệ thống thông báo lỗi và yêu cầu nhập lại hoặc gửi lại mã khác.
   * Nếu mã chính xác và hợp lệ, hệ thống cập nhật trạng thái tài khoản người dùng thành `ACTIVE` và điều hướng về trang Đăng nhập.

---

#### 2.3.1.2. Quy trình Lập hợp đồng thuê phòng

Biểu đồ mô tả luồng công việc của Chủ trọ (Admin) khi lập một hợp đồng thuê phòng trọ mới cho khách thuê trên hệ thống.

```mermaid
flowchart TD
    subgraph AdminLane2 ["Tác nhân: Chủ trọ (Admin)"]
        Start2([Bắt đầu]) --> AccessContract[Truy cập chức năng 'Tạo hợp đồng']
        AccessContract --> Step1[Bước 1: Chọn khách thuê trọ]
        Step1 --> Step2[Bước 2: Chọn phòng còn trống]
        Step2 --> Step3[Bước 3: Chọn dịch vụ & chỉ số đầu kỳ]
        Step3 --> Step4[Bước 4: Nhập tiền cọc & thời hạn thuê]
        Step4 --> ClickCreate[Nhấn nút 'Tạo hợp đồng']
    end

    subgraph SystemLane2 ["Thành phần: Hệ thống (Backend & DB)"]
        ClickCreate --> ValidateContract[Validate thông tin hợp đồng]
        ValidateContract --> DecCon1{Dữ liệu hợp lệ?}
        DecCon1 -- Không --> ShowConErr[Hiển thị lỗi và yêu cầu chỉnh sửa]
        DecCon1 -- Có --> SaveContract[Tạo bản ghi mới trong bảng 'contracts']
        SaveContract --> SaveConServices[Lưu danh sách dịch vụ thuê vào 'contract_services']
        SaveConServices --> SaveReadings[Lưu chỉ số điện nước đầu kỳ vào 'contract_meter_readings']
        SaveReadings --> UpdateRoomStatus[Cập nhật trạng thái phòng \n status = RENTED]
        UpdateRoomStatus --> SuccessCon[Thông báo tạo hợp đồng thành công]
    end

    ShowConErr --> End2([Kết thúc])
    SuccessCon --> End2
```

**Mô tả hoạt động chi tiết**:
1. **Chủ trọ (Admin)** truy cập vào trang lập hợp đồng mới. Quy trình tạo được chia làm 4 bước tuần tự (Stepper) trên giao diện:
   - **Bước 1**: Tìm kiếm và lựa chọn khách thuê đại diện (`tenant_id`) trong danh sách người dùng của hệ thống.
   - **Bước 2**: Lựa chọn phòng trọ đang ở trạng thái trống (`AVAILABLE`).
   - **Bước 3**: Tích chọn các dịch vụ được sử dụng cho phòng và điền chỉ số công tơ điện/nước ban đầu (chỉ số đầu kỳ).
   - **Bước 4**: Thiết lập số tiền đặt cọc (`deposit`), ngày bắt đầu hợp đồng (`start_date`) và ngày kết thúc hợp đồng (`end_date`).
2. Admin nhấn nút **"Tạo hợp đồng"** để gửi yêu cầu lên máy chủ.
3. **Hệ thống** kiểm tra tính hợp lệ của dữ liệu đầu vào (Ví dụ: ngày kết thúc hợp đồng phải sau ngày bắt đầu, số tiền cọc phải không âm, chỉ số điện nước đầu kỳ phải lớn hơn hoặc bằng 0).
   * Nếu dữ liệu không hợp lệ, hệ thống trả về thông báo lỗi chi tiết trên màn hình giao diện.
   * Nếu dữ liệu hợp lệ, hệ thống mở một transaction và thực hiện ghi nhận dữ liệu vào CSDL:
     - Tạo bản ghi mới trong bảng `contracts`.
     - Lưu danh mục các dịch vụ được chọn vào bảng `contract_services`.
     - Lưu chỉ số điện nước đầu kỳ vào bảng `contract_meter_readings`.
     - Cập nhật trạng thái của phòng trọ vừa chọn từ `AVAILABLE` sang `RENTED` để tránh việc phòng đó bị đăng ký lặp lại.
4. Hệ thống thông báo hoàn thành quy trình lập hợp đồng thành công và chuyển hướng Admin về trang danh sách hợp đồng.

---

#### 2.3.1.3. Quy trình Tính toán và Lập hóa đơn dịch vụ hàng tháng

Biểu đồ mô tả quy trình Chủ trọ nhập chỉ số điện nước (thủ công hoặc bằng file Excel) để hệ thống tự động tính toán chi phí và xuất hóa đơn dịch vụ hàng tháng cho khách thuê.

```mermaid
flowchart TD
    subgraph AdminLane3 ["Tác nhân: Chủ trọ (Admin)"]
        Start3([Bắt đầu]) --> ChooseOption[Lựa chọn phương thức nhập chỉ số]
        ChooseOption -->|Thủ công| InputManual[Nhập trực tiếp số điện/nước mới trên Form]
        ChooseOption -->|Nhập hàng loạt| UploadExcel[Tải lên file Excel chỉ số tháng mới]
        InputManual --> ClickSubmit[Nhấn 'Lập hóa đơn']
        UploadExcel --> ClickSubmit
    end

    subgraph SystemLane3 ["Thành phần: Hệ thống (Backend & DB)"]
        ClickSubmit --> CheckMethod{Phương thức?}
        CheckMethod -->|Dùng Excel| ParseExcel[Sử dụng Apache POI để đọc và bóc tách dữ liệu]
        CheckMethod -->|Nhập Form| ValidateInput[Validate chỉ số điện nước mới]
        ParseExcel --> ValidateInput
        
        ValidateInput --> DecInv1{Chỉ số mới >= chỉ số cũ?}
        DecInv1 -- Không --> ShowInvErr[Hiển thị lỗi: Chỉ số mới không hợp lệ]
        DecInv1 -- Có --> CalcCost[Tính lượng tiêu thụ & nhân đơn giá dịch vụ]
        CalcCost --> CalcTotal[Cộng tiền phòng + tiền dịch vụ cố định]
        CalcTotal --> CreateInvoice[Tạo hóa đơn mới bảng 'invoices' \n status = UNPAID]
        CreateInvoice --> CreateInvDetails[Lưu chi tiết dịch vụ vào 'invoice_details']
        CreateInvDetails --> TriggerNotify[Kích hoạt thông báo hóa đơn mới]
        TriggerNotify --> PushWebNotification[Gửi thông báo đẩy đến tài khoản Khách thuê]
        TriggerNotify --> TriggerAsyncMail[Kích hoạt gửi email hóa đơn bất đồng bộ]
    end

    subgraph MailLane3 ["Dịch vụ: Mail Server"]
        TriggerAsyncMail --> SendInvoiceMail[Gửi email đính kèm chi tiết hóa đơn qua Google SMTP]
    end

    subgraph TenantLane3 ["Tác nhân: Khách thuê trọ"]
        PushWebNotification --> ReceiveWebNotify[Nhận thông báo quả chuông trên Web]
        SendInvoiceMail --> ReceiveEmailNotify[Nhận email thông báo hóa đơn mới]
    end

    ShowInvErr --> End3([Kết thúc])
    ReceiveWebNotify --> End3
    ReceiveEmailNotify --> End3
```

**Mô tả hoạt động chi tiết**:
1. **Chủ trọ (Admin)** thực hiện chọn tính năng lập hóa đơn cho các phòng trọ theo chu kỳ cuối tháng. Admin có thể chọn nhập chỉ số điện nước mới trực tiếp trên Form của từng phòng hoặc tải lên file Excel (.xlsx) chứa chỉ số mới của toàn bộ các phòng trọ để tiết kiệm thời gian.
2. Admin xác nhận **"Lập hóa đơn"**.
3. **Hệ thống** tiếp nhận yêu cầu:
   * Nếu lập hóa đơn từ file Excel, hệ thống sử dụng thư viện **Apache POI** để phân tích cú pháp tệp tin Excel, bóc tách các chỉ số điện/nước tương ứng với số phòng trọ.
   * Hệ thống kiểm tra so khớp các chỉ số mới nhập với chỉ số cũ ghi nhận ở cuối kỳ hóa đơn trước hoặc chỉ số đầu kỳ trong hợp đồng.
4. Hệ thống kiểm tra điều kiện nghiệp vụ: Chỉ số mới của từng dịch vụ (Điện, Nước) phải lớn hơn hoặc bằng chỉ số cũ.
   * Nếu chỉ số mới nhỏ hơn chỉ số cũ, hệ thống báo lỗi không hợp lệ và hủy bỏ quy trình xuất hóa đơn của phòng đó.
   * Nếu hợp lệ, hệ thống tiến hành lấy thông tin đơn giá dịch vụ và giá phòng hiện hành được ký kết trong hợp đồng.
5. Hệ thống tính toán chi tiết:
   - *Tiền dịch vụ đo chỉ số*: (Chỉ số mới - Chỉ số cũ) $\times$ Đơn giá dịch vụ.
   - *Tiền dịch vụ cố định*: Đơn giá dịch vụ $\times$ số lượng đăng ký (theo người hoặc theo phòng).
   - *Tổng tiền hóa đơn*: Tiền phòng + Tiền dịch vụ đo chỉ số + Tiền dịch vụ cố định.
6. Hệ thống ghi nhận dữ liệu vào bảng `invoices` với trạng thái mặc định ban đầu là chưa thanh toán (`UNPAID`), và lưu chi tiết bóc tách từng khoản chi phí vào bảng `invoice_details`.
7. Hệ thống tự động kích hoạt tiến trình gửi thông báo:
   - Gửi thông báo đẩy (Web Notification) thời gian thực tới tài khoản của khách thuê thuộc phòng trọ đó.
   - Gửi email tự động qua Google SMTP chứa bảng kê chi tiết hóa đơn điện nước hàng tháng tới email cá nhân của khách thuê.

---

#### 2.3.1.4. Quy trình Thanh toán hóa đơn trực tuyến qua cổng VNPay

Biểu đồ mô tả quy trình Khách thuê trọ (User) thực hiện thanh toán hóa đơn hàng tháng trực tuyến thông qua cổng thanh toán điện tử VNPay Sandbox và hệ thống tự động cập nhật trạng thái hóa đơn sau khi nhận callback.

```mermaid
flowchart TD
    subgraph UserLane4 ["Tác nhân: Khách thuê trọ"]
        Start4([Bắt đầu]) --> ViewInvoices[Xem danh sách hóa đơn cá nhân]
        ViewInvoices --> ClickPay[Nhấn nút 'Thanh toán VNPay' \n tại hóa đơn UNPAID]
        RedirectVNPay[Chuyển hướng sang giao diện VNPay] --> InputBank[Nhập tài khoản & xác nhận OTP demo]
        InputBank --> RedirectBack[VNPay chuyển hướng về Web App kèm kết quả]
    end

    subgraph SystemLane4 ["Thành phần: Hệ thống (Backend & DB)"]
        ClickPay --> CheckAuth[Xác minh quyền sở hữu & trạng thái hóa đơn]
        CheckAuth --> DecPay1{Hóa đơn UNPAID và hợp lệ?}
        DecPay1 -- Không --> ShowPayErr[Hiển thị lỗi và hủy giao dịch]
        DecPay1 -- Có --> GeneratePayUrl[Tạo mã giao dịch độc nhất \n & ký mã hóa SHA256 các tham số]
        GeneratePayUrl --> ReturnUrl[Trả về liên kết thanh toán VNPay]
        
        RedirectBack --> HandleCallback[Tiếp nhận phản hồi từ VNPay]
        HandleCallback --> VerifySignature[Kiểm tra chữ ký bảo mật Secure Hash]
        VerifySignature --> DecPay2{Chữ ký đúng & VNPay báo thành công?}
        DecPay2 -- Không --> FailTransaction[Thông báo giao dịch thất bại \n giữ nguyên hóa đơn UNPAID]
        DecPay2 -- Có --> UpdateInvoicePaid[Cập nhật hóa đơn status = PAID \n Lưu phương thức VNPAY & ngày giờ]
        UpdateInvoicePaid --> AutoNotifyPay[Tự động tạo & gửi thông báo \n xác nhận thanh toán thành công]
        AutoNotifyPay --> ShowPaySuccess[Hiển thị màn hình giao dịch thành công]
    end

    subgraph VNPayLane4 ["Dịch vụ: Cổng thanh toán VNPay (Sandbox)"]
        ReturnUrl --> RedirectVNPay
        InputBank --> ProcessPayment[Xử lý giao dịch demo]
        ProcessPayment --> SendIPN[Gửi callback IPN ngầm đến Backend]
        ProcessPayment --> RedirectBack
    end

    ShowPayErr --> End4([Kết thúc])
    FailTransaction --> End4
    ShowPaySuccess --> End4
```

**Mô tả hoạt động chi tiết**:
1. **Khách thuê trọ** đăng nhập vào hệ thống, truy cập trang Quản lý hóa đơn cá nhân để xem danh sách các hóa đơn của mình.
2. Khách thuê chọn hóa đơn có trạng thái chưa thanh toán (`UNPAID`) và nhấn nút **"Thanh toán VNPay"**.
3. **Hệ thống** kiểm tra bảo mật phía Backend để đảm bảo hóa đơn này thuộc về chính khách thuê đang đăng nhập và trạng thái hóa đơn bắt buộc phải là `UNPAID`.
   * Nếu không hợp lệ, hệ thống hiển thị thông báo lỗi bảo mật và dừng giao dịch.
   * Nếu hợp lệ, hệ thống tạo một mã giao dịch duy nhất, lập danh sách các tham số theo chuẩn VNPay (Số tiền, Mã đơn hàng, Mô tả, Địa chỉ IPN nhận kết quả ngầm, Return URL nhận kết quả giao diện), thực hiện mã hóa chữ ký bảo mật (Secure Hash) bằng thuật toán SHA256 với khóa bí mật (`HashSecret`) của dự án, và trả về đường dẫn (URL) thanh toán VNPay.
4. Trình duyệt của khách thuê được chuyển hướng đến trang cổng thanh toán **VNPay Sandbox**.
5. Khách thuê lựa chọn ngân hàng demo, nhập thông tin thẻ test và xác nhận mã OTP demo để hoàn tất thanh toán.
6. Cổng thanh toán VNPay xử lý giao dịch demo:
   - Gửi yêu cầu phản hồi dữ liệu kết quả ngầm (IPN Callback) tới API backend để cập nhật trạng thái cơ sở dữ liệu.
   - Chuyển hướng trình duyệt của khách thuê quay trở lại trang callback của frontend (`UserVNPayCallback.tsx`) kèm theo các tham số kết quả giao dịch.
7. Hệ thống tại API backend tiếp nhận gói tin callback ngầm (IPN) từ VNPay:
   - Thực hiện tính toán lại chữ ký bảo mật dựa trên các tham số nhận được và đối chiếu với chữ ký VNPay gửi về để đảm bảo dữ liệu không bị can thiệp thay đổi trên đường truyền.
   - Đối chiếu số tiền giao dịch và kiểm tra trạng thái hóa đơn trong database.
   - Nếu chữ ký hợp lệ và VNPay trả về mã phản hồi thành công (`vnp_ResponseCode = 00`):
     - Hệ thống cập nhật trạng thái hóa đơn trong database từ `UNPAID` sang `PAID`.
     - Lưu ngày giờ thanh toán thực tế và cập nhật phương thức thanh toán là `VNPAY`.
     - Tự động tạo một bản ghi thông báo trong CSDL để gửi thông báo đẩy đến tài khoản Khách thuê xác nhận đã nhận thanh toán thành công.
8. Trang giao diện Callback của khách thuê tiếp nhận thông tin, hiển thị màn hình thông báo giao dịch thành công (hoặc thất bại nếu có lỗi xảy ra) và hiển thị chi tiết mã đơn hàng đã xử lý.

---

#### 2.3.1.5. Quy trình quản lý Hợp đồng (CRUD - Admin)

Biểu đồ mô tả quy trình CRUD (Thêm, Xem, Sửa, Kết thúc/Hủy) hợp đồng thuê phòng của Admin dưới dạng đơn giản hóa:

```mermaid
flowchart TD
    StartCon[Admin đăng nhập] --> MenuCon[Vào menu Quản lý Hợp đồng]
    MenuCon --> ShowListCon[Hiển thị danh sách hợp đồng]
    ShowListCon --> ActionCon{Chọn thao tác?}
    
    ActionCon -->|Tạo mới| ClickCreateCon[Nhấn 'Tạo hợp đồng']
    ClickCreateCon --> SelectCR[Chọn Khách thuê & Phòng trống]
    SelectCR --> InputDetailCon[Nhập thời gian + phí dịch vụ]
    InputDetailCon --> SaveNewCon[Nhấn 'Lưu']
    SaveNewCon --> CheckValCon1{Dữ liệu hợp lệ?}
    CheckValCon1 -- Có --> SuccessCreateCon[Tạo hợp đồng thành công \n Cập nhật phòng RENTED]
    CheckValCon1 -- Không --> FailValCon1[Hiển thị lỗi validate]
    
    ActionCon -->|Sửa/Gia hạn| ClickEditCon[Chọn hợp đồng & Nhấn 'Sửa/Gia hạn']
    ClickEditCon --> EditDetailCon[Cập nhật thông tin]
    EditDetailCon --> SaveEditCon[Nhấn 'Lưu']
    SaveEditCon --> CheckValCon2{Dữ liệu hợp lệ?}
    CheckValCon2 -- Có --> SuccessEditCon[Cập nhật thành công]
    CheckValCon2 -- Không --> FailValCon2[Hiển thị lỗi validate]
    
    ActionCon -->|Kết thúc/Hủy| ClickTermCon[Chọn hợp đồng & Nhấn 'Kết thúc/Hủy']
    ClickTermCon --> ConfirmTermCon{Xác nhận?}
    ConfirmTermCon -- Không --> CancelTermCon[Hủy thao tác]
    ConfirmTermCon -- Có --> CheckDebtCon{Có hóa đơn chưa thanh toán?}
    CheckDebtCon -- Có --> FailTermCon[Không cho kết thúc + báo lý do]
    CheckDebtCon -- Không --> SuccessTermCon[Kết thúc thành công \n Cập nhật phòng AVAILABLE]
    
    ActionCon -->|Xem danh sách| ViewListCon[Xem danh sách hợp đồng]
```

---

#### 2.3.1.6. Quy trình quản lý Phòng trọ (CRUD - Admin)

Biểu đồ mô tả quy trình CRUD phòng trọ (Thêm phòng, sửa phòng, xóa phòng và xem danh sách phòng) của Admin dưới dạng đơn giản hóa:

```mermaid
flowchart TD
    StartRoom[Admin đăng nhập] --> MenuRoom[Vào menu Quản lý Phòng trọ]
    MenuRoom --> ShowListRoom[Hiển thị danh sách phòng]
    ShowListRoom --> ActionRoom{Chọn thao tác?}
    
    ActionRoom -->|Thêm mới| ClickCreateRoom[Nhấn 'Thêm phòng']
    ClickCreateRoom --> InputDetailRoom[Nhập số phòng, diện tích, giá thuê]
    InputDetailRoom --> SaveNewRoom[Nhấn 'Lưu']
    SaveNewRoom --> CheckExistRoom{Số phòng đã tồn tại?}
    CheckExistRoom -- Có --> FailExistRoom[Báo lỗi trùng số phòng]
    CheckExistRoom -- Không --> SuccessCreateRoom[Thêm phòng thành công]
    
    ActionRoom -->|Sửa thông tin| ClickEditRoom[Chọn phòng & Nhấn 'Chỉnh sửa']
    ClickEditRoom --> EditDetailRoom[Cập nhật thông tin]
    EditDetailRoom --> SaveEditRoom[Nhấn 'Lưu']
    SaveEditRoom --> CheckValRoom{Dữ liệu hợp lệ?}
    CheckValRoom -- Có --> SuccessEditRoom[Cập nhật thành công]
    CheckValRoom -- Không --> FailValRoom[Hiển thị lỗi validate]
    
    ActionRoom -->|Xóa phòng| ClickDeleteRoom[Chọn phòng & Nhấn 'Xóa']
    ClickDeleteRoom --> ConfirmDeleteRoom{Xác nhận?}
    ConfirmDeleteRoom -- Không --> CancelDeleteRoom[Hủy thao tác]
    ConfirmDeleteRoom -- Có --> CheckRentRoom{Phòng đang cho thuê?}
    CheckRentRoom -- Có --> FailDeleteRoom[Báo lỗi: Không được xóa phòng đang thuê]
    CheckRentRoom -- Không --> SuccessDeleteRoom[Xóa phòng thành công]
    
    ActionRoom -->|Xem danh sách| ViewListRoom[Xem danh sách phòng]
```

---

#### 2.3.1.7. Quy trình quản lý Hóa đơn (CRUD - Admin)

Biểu đồ mô tả quy trình CRUD hóa đơn dịch vụ hàng tháng (Lập hóa đơn mới, Sửa hóa đơn chưa thanh toán, Xóa hóa đơn chưa thanh toán) của Admin dưới dạng đơn giản hóa:

```mermaid
flowchart TD
    StartInv[Admin đăng nhập] --> MenuInv[Vào menu Quản lý Hóa đơn]
    MenuInv --> ShowListInv[Hiển thị danh sách hóa đơn]
    ShowListInv --> ActionInv{Chọn thao tác?}
    
    ActionInv -->|Tạo hóa đơn| SelectRoomInv[Chọn phòng cần lập hóa đơn]
    SelectRoomInv --> InputIndicator[Nhập chỉ số điện nước mới Form/Excel]
    InputIndicator --> SaveNewInv[Nhấn 'Lập hóa đơn']
    SaveNewInv --> CheckValInv1{Chỉ số mới >= chỉ số cũ?}
    CheckValInv1 -- Có --> SuccessCreateInv[Tự động tính tiền \n Lưu hóa đơn UNPAID \n Gửi email & thông báo]
    CheckValInv1 -- Không --> FailValInv1[Báo lỗi chỉ số không hợp lệ]
    
    ActionInv -->|Sửa hóa đơn| SelectEditInv[Chọn hóa đơn UNPAID]
    SelectEditInv --> ClickEditInv[Nhấn 'Chỉnh sửa']
    ClickEditInv --> EditDetailInv[Cập nhật chỉ số mới]
    EditDetailInv --> SaveEditInv[Nhấn 'Cập nhật']
    SaveEditInv --> CheckValInv2{Dữ liệu hợp lệ?}
    CheckValInv2 -- Có --> SuccessEditInv[Tính toán lại & Cập nhật thành công]
    CheckValInv2 -- Không --> FailValInv2[Hiển thị lỗi validate]
    
    ActionInv -->|Xóa hóa đơn| SelectDeleteInv[Chọn hóa đơn UNPAID]
    SelectDeleteInv --> ClickDeleteInv[Nhấn 'Xóa']
    ConfirmDeleteInv -- Không --> CancelDeleteInv[Hủy thao tác]
    ConfirmDeleteInv -- Có --> SuccessDeleteInv[Hoàn tác chỉ số về kỳ trước \n Xóa hóa đơn thành công]
    
    ActionInv -->|Xem danh sách| ViewListInv[Xem danh sách hóa đơn]
```

---

### 2.3.2. Biểu đồ trình tự (Sequence Diagrams)

Các biểu đồ trình tự dưới đây mô tả tương tác đơn giản hóa giữa các thành phần chính trong hệ thống: Giao diện người dùng (Frontend), Máy chủ xử lý (Backend), và Cơ sở dữ liệu (Database).

#### 2.3.2.1. Quy trình Đăng nhập hệ thống (Authentication Flow)

```mermaid
sequenceDiagram
    autonumber
    actor User as Khách thuê / Chủ trọ
    participant FE as Frontend (React App)
    participant BE as Backend (Spring Boot)
    participant DB as Database (MySQL)

    User->>FE: Nhập Tên đăng nhập & Mật khẩu
    User->>FE: Nhấp nút "Đăng nhập"
    FE->>BE: POST /auth/login (LoginDTO)
    BE->>DB: Kiểm tra tài khoản trong bảng 'users'
    DB-->>BE: Trả về thông tin tài khoản (nếu có)
    
    alt Thông tin xác thực không đúng
        BE-->>FE: Trả về mã lỗi (INVALID_CREDENTIALS)
        FE-->>User: Hiển thị thông báo đăng nhập thất bại
    else Đăng nhập thành công
        BE->>BE: Tạo Access Token (JWT) & Refresh Token
        BE->>DB: Lưu/Cập nhật Refresh Token vào bảng 'refresh_tokens'
        DB-->>BE: Xác nhận đã lưu
        BE-->>FE: HTTP 200 OK (Trả về các Token & thông tin User)
        Note over FE: Lưu token vào bộ nhớ / LocalStorage
        FE-->>User: Điều hướng về Dashboard quản trị tương ứng
    end
```

**Mô tả luồng tương tác**:
1. Người dùng nhập tên đăng nhập và mật khẩu trên Frontend rồi nhấn nút đăng nhập.
2. Frontend gửi yêu cầu đăng nhập lên API Backend.
3. Backend truy vấn CSDL để xác thực thông tin tài khoản và kiểm tra mật khẩu.
4. Nếu sai, trả về lỗi đăng nhập; nếu đúng, Backend tạo chuỗi Token (Access Token và Refresh Token) để lưu giữ phiên làm việc và gửi phản hồi về cho Frontend.
5. Frontend lưu trữ các Token này và chuyển hướng người dùng vào giao diện Dashboard.

---

#### 2.3.2.2. Quy trình Lập hợp đồng thuê phòng (Create Contract Flow)

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Chủ trọ (Admin)
    participant FE as Frontend (React App)
    participant BE as Backend (Spring Boot)
    participant DB as Database (MySQL)

    Admin->>FE: Nhập thông tin hợp đồng và chọn các dịch vụ đi kèm
    Admin->>FE: Nhấp nút "Tạo hợp đồng"
    FE->>BE: POST /api/v1/contracts (ContractCreateDTO)
    
    BE->>DB: Kiểm tra phòng đã có ai thuê hay chưa
    DB-->>BE: Kết quả kiểm tra (Đã thuê / Chưa thuê)
    
    alt Phòng đang có người thuê
        BE-->>FE: Trả về thông báo lỗi (Room is already rented)
        FE-->>Admin: Hiển thị cảnh báo lỗi trên giao diện
    else Phòng trống hợp lệ
        BE->>DB: Lưu hợp đồng mới (bảng 'contracts')
        BE->>DB: Cập nhật trạng thái phòng thành 'OCCUPIED' (bảng 'rooms')
        BE->>DB: Lưu danh sách dịch vụ đi kèm (bảng 'contract_services')
        BE->>DB: Lưu chỉ số điện nước đầu kỳ (bảng 'contract_meter_readings')
        DB-->>BE: Xác nhận hoàn tất lưu dữ liệu
        BE-->>FE: HTTP 201 Created (Trả về thông tin hợp đồng)
        FE-->>Admin: Hiển thị thông báo thành công và chuyển hướng trang
    end
```

**Mô tả luồng tương tác**:
1. Admin hoàn thành các bước nhập liệu trên giao diện và nhấn nút Tạo hợp đồng.
2. Frontend gửi thông tin hợp đồng dưới dạng DTO lên Backend.
3. Backend kiểm tra tính khả dụng của phòng trọ. Nếu phòng trống, Backend ghi nhận thông tin hợp đồng mới, cập nhật trạng thái phòng từ trống sang đã thuê (`OCCUPIED`), lưu các dịch vụ đi kèm và chỉ số điện nước đầu kỳ vào CSDL.
4. Sau khi CSDL lưu thành công, Backend gửi phản hồi xác nhận về cho Frontend hiển thị thông báo thành công cho Admin.

---

#### 2.3.2.3. Quy trình Thanh toán hóa đơn qua cổng VNPay (VNPay Payment Flow)

```mermaid
sequenceDiagram
    autonumber
    actor Tenant as Khách thuê (User)
    participant FE as Frontend (React App)
    participant BE as Backend (Spring Boot)
    participant DB as Database (MySQL)
    participant VNPay as Cổng VNPay

    Tenant->>FE: Chọn hóa đơn & nhấn "Thanh toán VNPay"
    FE->>BE: Yêu cầu tạo liên kết (invoiceId)
    BE->>DB: Lấy thông tin hóa đơn
    DB-->>BE: Trả về hóa đơn
    BE->>BE: Sinh chữ ký Secure Hash & tạo URL VNPay
    BE-->>FE: Trả về URL thanh toán
    FE->>Tenant: Chuyển hướng sang VNPay Sandbox
    Tenant->>VNPay: Xác nhận thanh toán (Nhập thẻ test & OTP)
    VNPay->>BE: IPN Callback cập nhật hóa đơn (Ngầm)
    BE->>DB: Cập nhật status = 'PAID'
    VNPay-->>FE: Chuyển hướng người dùng về lại Web App
    FE->>Tenant: Hiển thị kết quả thanh toán thành công
```

**Mô tả luồng tương tác**:
1. Khách thuê chọn hóa đơn chưa thanh toán trên giao diện và nhấn nút thanh toán qua VNPay.
2. Frontend gửi yêu cầu lên Backend. Backend kiểm tra thông tin, sinh chữ ký bảo mật và trả về URL thanh toán VNPay.
3. Khách thuê được chuyển hướng sang cổng VNPay Sandbox để xác thực thanh toán.
4. Sau khi thanh toán thành công, VNPay gửi kết quả ngầm (IPN) để Backend cập nhật trạng thái hóa đơn thành `PAID` trong database, đồng thời điều hướng Khách thuê về lại Frontend của hệ thống để hiển thị thông báo thành công.







