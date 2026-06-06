# TỔNG HỢP CÁC CHỨC NĂNG ĐÃ HOÀN THIỆN

Tài liệu này tổng hợp danh sách các chức năng đã được xây dựng và tích hợp vào hệ thống Quản lý nhà trọ (PropertEase) tính đến thời điểm hiện tại.

## 1. Module Quản lý Dịch vụ (Service Management)

Xây dựng trọn bộ chức năng quản lý các dịch vụ đi kèm trong nhà trọ (Điện, Nước, Rác, Wifi, Gửi xe,...).

- **Backend**:
  - Tạo `ServiceController` và `UtilityService` entity.
  - Cung cấp các API: Lấy danh sách dịch vụ, Thêm dịch vụ mới, Cập nhật thông tin dịch vụ, Xóa dịch vụ.
  - Tự động bắt lỗi bằng `GlobalResponseAdvice` trả về chuẩn định dạng `ApiResponse`.
- **Frontend**:
  - Tích hợp gọi API tại `utilityServiceAPI.ts`.
  - Xây dựng giao diện `ServicesPage` (`/admin/services`) dựa trên thiết kế chuẩn Tailwind Light Theme.
  - Giao diện hỗ trợ Modal Thêm mới và Modal Chỉnh sửa dịch vụ, tích hợp React Toastify.

## 2. Module Quản lý Phòng (Room Management)

Chức năng cho phép chủ trọ quản lý danh sách phòng, trạng thái phòng (Trống, Đã thuê) và thiết lập cấu hình giá cơ bản.

- **Backend**:
  - Hoàn thiện `RoomController` và logic trong `RoomServiceImpl`.
  - API cung cấp: Lấy danh sách phòng, tạo phòng mới, chỉnh sửa thông tin phòng và xóa phòng.
- **Frontend**:
  - Định nghĩa endpoint gọi API tại `roomAPI.ts`.
  - Giao diện `RoomsPage` hiển thị danh sách dạng thẻ (Card) trực quan, có đánh dấu trạng thái (AVAILABLE / RENTED / MAINTENANCE).
  - Kết nối dữ liệu thực để đổ vào giao diện Quản lý và liên kết với luồng Tạo Hợp đồng.

## 3. Module Quản lý Hợp Đồng & Khách Thuê (Contract & Tenant Management)

Tính năng cốt lõi cho phép chủ trọ tạo mới hợp đồng, tự động cấu hình các chỉ số điện/nước đầu kỳ và gia hạn/thanh lý.

- **Database**:
  - Tạo file `V3__add_contract_services.sql` để lưu trữ riêng các Dịch vụ đi kèm (`contract_services`) và Chỉ số điện/nước ban đầu (`contract_meter_readings`) của từng hợp đồng.
- **Backend**:
  - Tạo `ContractController`, `IContractService` để cung cấp các API: Danh sách Hợp đồng, Tạo Hợp đồng mới, Gia hạn và Thanh lý.
  - Tự động thay đổi trạng thái của phòng thành `RENTED` khi tạo hợp đồng thành công và đổi lại `AVAILABLE` khi thanh lý.
  - Cập nhật `UserController` cung cấp API lấy danh sách người dùng (`ROLE_USER`) làm danh sách khách thuê có sẵn.
- **Frontend**:
  - Xây dựng `contractAPI.ts` và `userAPI.ts`.
  - Giao diện danh sách: `ContractsPage` (`/admin/contracts`) quản lý tập trung Hợp đồng và Người dùng theo Tab.
  - Giao diện tạo mới: `CreateContractPage` (`/admin/contracts/create`) tích hợp UI dạng Stepper 4 bước:
    1. Chọn khách thuê.
    2. Chọn phòng trống.
    3. Cấu hình dịch vụ & Điền chỉ số đầu kỳ.
    4. Thiết lập thời gian & Tiền cọc.

## 4. Module Quản lý Hóa Đơn (Invoice Management)

Chức năng cho phép chủ trọ tính toán, xuất hóa đơn hàng tháng dựa trên việc nhập số điện nước mới, hoặc import số liệu tự động từ file Excel.

- **Backend**:
  - Phát triển `InvoiceController`, `InvoiceServiceImpl`.
  - Tự động tính toán số điện/nước tiêu thụ (Chỉ số mới - Chỉ số cũ) và chốt tổng tiền tự động.
  - Hỗ trợ chức năng Upload và Import dữ liệu từ file Excel (`.xlsx`) để xuất hóa đơn hàng loạt.
- **Frontend**:
  - Xây dựng `AdminInvoicesPage` hiển thị danh sách tất cả hóa đơn của các phòng.
  - Hỗ trợ `CreateInvoiceModal` để tạo hóa đơn thủ công.
  - Nút Import Excel gọi API và thông báo ngay trên giao diện bằng React Toastify/Notistack.

## 5. Module Thanh Toán VNPay & Dashboard Người Dùng (User Portal & Payment)

Khu vực dành riêng cho người dùng (khách thuê) để xem hóa đơn và thanh toán online thông qua VNPay Sandbox.

- **Backend**:
  - Xây dựng `PaymentController` và cấu hình tích hợp cổng thanh toán VNPay (`VNPAYConfig`).
  - Phân quyền (Security): API tạo thanh toán tự động xác minh xem Hóa đơn có thuộc về Khách thuê hay không, tự động sinh `vnp_ReturnUrl` động dựa trên quyền (Role) Admin hay User.
  - API xử lý Callback từ VNPay để tự động cập nhật trạng thái Hóa đơn sang `PAID` và lưu ngày giờ thanh toán.
  - Phát triển API `GET /api/v1/user/invoices` dành riêng cho User lấy danh sách hóa đơn cá nhân.
- **Frontend**:
  - Giao diện Dashboard (`UserDashboard`) cho người dùng hiển thị thông tin hợp đồng đang thuê và hóa đơn chưa thanh toán gần nhất.
  - Giao diện `UserInvoicesPage` (`/invoices`) liệt kê toàn bộ hóa đơn cá nhân kèm nút thanh toán VNPay.
  - Xây dựng trang đích nhận dữ liệu Callback (`UserVNPayCallback.tsx`) để nhận phản hồi từ VNPay và hiển thị giao dịch thành công / thất bại.

---

_Ghi chú: Cấu trúc Layout Admin (`AdminLayout.tsx`) và Router (`router/index.tsx`) đã được cập nhật đồng bộ toàn bộ đường dẫn để điều hướng mượt mà cho các chức năng trên._

## 6. Module Thông Báo (Notification System)

Hệ thống thông báo thời gian thực cho cả Admin và Khách thuê, hỗ trợ gửi email đối với các sự kiện liên quan đến hóa đơn.

- **Backend**:
  - Tạo entity `Notification`, `NotificationService`, `NotificationServiceImpl` và `NotificationController` (`/api/v1/notifications`).
  - Các API: Lấy danh sách thông báo (phân trang), đếm số chưa đọc, đánh dấu đã đọc từng cái hoặc tất cả, gửi thông báo thủ công.
  - **Auto-trigger thông báo**: Tích hợp vào `InvoiceServiceImpl` và `PaymentServiceImpl`:
    - Khi hóa đơn mới được tạo → Tự động gửi thông báo cho Khách thuê.
    - Khi thanh toán thành công (VNPAY hoặc CASH) → Tự động gửi thông báo xác nhận.
  - Hỗ trợ **gửi email** cho các sự kiện hóa đơn thông qua `JavaMailSender`.
- **Frontend**:
  - Xây dựng `notificationAPI.ts` với đầy đủ các hàm gọi API.
  - Component `NotificationDropdown.tsx` (MUI Popover + Badge): Hiển thị chuông thông báo trên Topbar, kèm huy hiệu số chưa đọc, nút "Đánh dấu đã đọc tất cả".
  - Tích hợp `NotificationDropdown` vào cả `AdminLayout.tsx` và `UserLayout.tsx`.
  - Trang **Gửi thông báo Admin** (`/admin/notifications`): Cho phép Admin gửi thông báo thủ công đến một hoặc toàn bộ người dùng.

## 7. Sửa và Xóa Hóa Đơn (Invoice Edit & Delete)

Bổ sung khả năng chỉnh sửa và xóa hóa đơn chưa thanh toán, kèm logic hoàn tác chỉ số điện/nước tự động.

- **Backend**:
  - Thêm `updateInvoice(Long id, InvoiceCreateDTO)` và `deleteInvoice(Long id)` vào `IInvoiceService` và `InvoiceServiceImpl`.
  - **Logic hoàn tác**: Khi Sửa hoặc Xóa, hệ thống tự động đọc `oldIndicator` từ `InvoiceDetail` và ghi đè lại vào `ContractMeterReading`, đảm bảo tháng tiếp theo tính toán chỉ số chính xác.
  - Ràng buộc nghiệp vụ: Không cho phép Sửa/Xóa hóa đơn đã thanh toán (`PAID`).
  - Thêm endpoint `PUT /api/v1/invoices/{id}` và `DELETE /api/v1/invoices/{id}` vào `InvoiceController`.
- **Frontend**:
  - Thêm `updateInvoice` và `deleteInvoice` vào `invoiceAPI.ts`.
  - Cập nhật `InvoicesPage`: Với hóa đơn `UNPAID`, hiển thị thêm nút **Sửa** (icon bút) và **Xóa** (icon thùng rác, kèm popup xác nhận).
  - Tạo mới `EditInvoiceModal.tsx`: Modal pre-fill dữ liệu hóa đơn cũ (ngày, chỉ số điện/nước, dịch vụ). Trường Hợp đồng bị khóa không cho đổi.

---

_Ghi chú: Cấu trúc `AdminLayout.tsx`, `UserLayout.tsx` và `router/index.tsx` đã được cập nhật để tích hợp đồng bộ tất cả chức năng trên._
