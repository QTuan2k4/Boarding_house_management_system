CREATE DATABASE IF NOT EXISTS boarding_house_management;
USE boarding_house_management;

-- 1. Bảng Quyền (Roles) - Phục vụ Spring Security
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE, -- ROLE_ADMIN, ROLE_USER
    description VARCHAR(255)
);

-- 2. Bảng Người dùng (Users)
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Lưu mật khẩu đã mã hóa (BCrypt)
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(100) UNIQUE,
    identity_card VARCHAR(20) UNIQUE, -- Số CCCD để làm hợp đồng
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, INACTIVE
    role_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- 3. Bảng Phòng trọ (Rooms)
CREATE TABLE rooms (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(20) NOT NULL UNIQUE,
    price DECIMAL(12, 2) NOT NULL, -- Sử dụng DECIMAL cho tiền tệ để tránh sai số
    area DECIMAL(5, 2), -- Diện tích (m2)
    status VARCHAR(20) DEFAULT 'AVAILABLE', -- AVAILABLE, OCCUPIED, MAINTENANCE
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Bảng Hợp đồng (Contracts)
CREATE TABLE contracts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id BIGINT NOT NULL, -- Người đại diện thuê phòng
    room_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    deposit DECIMAL(12, 2) NOT NULL DEFAULT 0.00, -- Tiền cọc
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE, EXPIRED, TERMINATED (Đã thanh lý)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);

-- 5. Bảng Danh mục Dịch vụ (Services)
CREATE TABLE services (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL, -- Điện, Nước, Rác, Mạng...
    unit_price DECIMAL(12, 2) NOT NULL, -- Giá tiền trên một đơn vị
    unit VARCHAR(20) NOT NULL, -- kWh, m3, nguoi, phong
    description VARCHAR(255)
);

-- 6. Bảng Hóa đơn tổng (Invoices)
CREATE TABLE invoices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    contract_id BIGINT NOT NULL,
    invoice_date DATE NOT NULL, -- Kỳ hóa đơn (ví dụ tháng 05/2026)
    total_amount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'UNPAID', -- UNPAID, PAID, PARTIAL
    payment_method VARCHAR(20), -- CASH, VNPAY
    payment_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (contract_id) REFERENCES contracts(id)
);

-- 7. Chi tiết hóa đơn dịch vụ (Invoice Details)
CREATE TABLE invoice_details (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_id BIGINT NOT NULL,
    service_id BIGINT NOT NULL,
    old_indicator INT NULL, -- Chỉ số cũ (chỉ áp dụng cho Điện, Nước)
    new_indicator INT NULL, -- Chỉ số mới (chỉ áp dụng cho Điện, Nước)
    quantity DECIMAL(8, 2) NOT NULL, -- Số lượng tiêu thụ hoặc số người/phòng
    total_price DECIMAL(12, 2) NOT NULL, -- quantity * unit_price tại thời điểm chốt
    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id)
);

-- 8. Bảng Thông báo (Notifications)
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(30) DEFAULT 'GENERAL', -- GENERAL, INVOICE, CONTRACT
    user_id BIGINT NULL, -- NULL nghĩa là thông báo chung cho toàn bộ hệ thống, có ID nghĩa là gửi riêng cho cá nhân
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 9. Bảng Refresh Token (Refresh Tokens)
CREATE TABLE refresh_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE,
    refresh_token VARCHAR(255) NOT NULL UNIQUE,
    expired_time TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    revoked_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Thêm Role mẫu
INSERT INTO roles (name, description) VALUES ('ROLE_ADMIN', 'Quản trị viên hệ thống - Chủ trọ');
INSERT INTO roles (name, description) VALUES ('ROLE_USER', 'Người dùng - Khách thuê trọ');

-- Thêm Dịch vụ cố định ban đầu
INSERT INTO services (name, unit_price, unit, description) VALUES ('Điện', 3500.00, 'kWh', 'Tiền điện tính theo số công tơ');
INSERT INTO services (name, unit_price, unit, description) VALUES ('Nước', 15000.00, 'm3', 'Tiền nước tính theo khối');
INSERT INTO services (name, unit_price, unit, description) VALUES ('Mạng Internet', 100000.00, 'phong', 'Mạng tốc độ cao cố định theo phòng');
INSERT INTO services (name, unit_price, unit, description) VALUES ('Thu gom rác', 30000.00, 'nguoi', 'Phí vệ sinh môi trường tính theo đầu người');
