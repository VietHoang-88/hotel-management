
---

# 🔷 TRANG BÌA (CẦN THÊM KHUNG TRONG WORD)

---

**(Khi mở file này trong Word, hãy thêm khung trang như hướng dẫn ở trên)**

---

# 🏛️ ĐẠI HỌC ĐÔNG Á

## NGÀNH CÔNG NGHỆ THÔNG TIN

---

# 📋 BÁO CÁO DỰ ÁN LẬP TRÌNH MÃ NGUỒN MỞ

## ĐỀ TÀI: **WEBSITE QUẢN LÝ PHÒNG KHÁCH SẠN**

---

### Giảng viên hướng dẫn:
**Ths. Hoàng Quốc Tuấn**

---

### Nhóm thực hiện:
**Nhóm 7**
1. Hứa Việt Hoàng - IT24M
2. Ma Hữu Ninh - IT24M
3. Lương Văn Thiện - IT24M

---

### Năm học: 2023 - 2024

### Thành phố Hồ Chí Minh, Tháng 6 năm 2024

---

---

# MỤC LỤC

1. [CHƯƠNG 1: TỔNG QUAN HỆ THỐNG](#chương-1-tổng-quan-hệ-thống)
   - 1.1 Giới thiệu hệ thống
   - 1.2 Phân tích yêu cầu
   - 1.3 Công nghệ sử dụng
   - 1.4 Kiến trúc hệ thống

2. [CHƯƠNG 2: THIẾT KẾ HỆ THỐNG](#chương-2-thiết-kế-hệ-thống)
   - 2.1 Thiết kế cơ sở dữ liệu
   - 2.2 Thiết kế API

3. [CHƯƠNG 3: CÁC CHỨC NĂNG CHÍNH CỦA HỆ THỐNG](#chương-3-các-chức-năng-chính-của-hệ-thống)
   - 3.1 Xác thực &amp; Bảo mật
   - 3.2 Quản lý Phòng
   - 3.3 Quản lý Đặt Phòng
   - 3.4 Thống kê &amp; Báo cáo
   - 3.5 Quản lý Người dùng

4. [CHƯƠNG 4: TRIỂN KHAI HỆ THỐNG](#chương-4-triển-khai-hệ-thống)
   - 4.1 Cấu trúc thư mục dự án
   - 4.2 Backend
   - 4.3 Frontend
   - 4.4 Thiết kế giao diện (UI/UX)
   - 4.5 Hướng dẫn cài đặt và khởi chạy

5. [CHƯƠNG 5: BẢO MẬT VÀ KIỂM THỬ](#chương-5-bảo-mật-và-kiểm-thử)
   - 5.1 Bảo mật hệ thống
   - 5.2 Kiểm thử

6. [CHƯƠNG 6: ẢNH DEMO GIAO DIỆN](#chương-6-ảnh-demo-giao-diện)

7. [CHƯƠNG 7: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN](#chương-7-kết-luận-và-hướng-phát-triển)
   - 7.1 Kết quả đạt được
   - 7.2 Hướng phát triển tương lai

8. [PHỤ LỤC: DANH SÁCH API ENDPOINTS](#phụ-lục-danh-sách-api-endpoints)

---

## CHƯƠNG 1: TỔNG QUAN HỆ THỐNG

### 1.1 Giới thiệu hệ thống

Hệ thống Website Quản Lý Phòng Khách Sạn (TNH Hotel) là một nền tảng quản lý phòng khách sạn hiện đại được phát triển với mục tiêu giúp khách hàng dễ dàng tìm kiếm và đặt phòng trực tuyến, đồng thời hỗ trợ quản trị viên quản lý hệ thống phòng, đơn đặt phòng và thống kê doanh thu hiệu quả.

Hệ thống được thiết kế theo kiến trúc Client-Server hiện đại, kết hợp giữa công nghệ Backend Node.js và Frontend React, đảm bảo tính linh hoạt, khả năng mở rộng và hiệu suất cao. Giao diện người dùng được xây dựng với React + Vite, mang lại trải nghiệm người dùng mượt mà và responsive trên mọi thiết bị.

### 1.2 Phân tích yêu cầu

#### 1.2.1 Yêu cầu chức năng

Hệ thống đáp ứng các yêu cầu chức năng sau:

**Đối với Khách hàng:**
- Đăng ký tài khoản mới
- Đăng nhập vào hệ thống
- Xem danh sách phòng, tìm kiếm và lọc theo loại, giá, tiện ích
- Đặt phòng trực tuyến
- Chọn phương thức thanh toán (VISA, MasterCard, MoMo, ZaloPay, Tiền mặt)
- Xem lịch sử đặt phòng
- Hủy đơn đặt phòng

**Đối với Quản trị viên:**
- Đăng nhập với quyền admin
- Quản lý phòng (thêm, sửa, xóa, xem chi tiết)
- Quản lý đơn đặt phòng (xem tất cả đơn, xác nhận, hoàn thành, hủy)
- Xem thống kê doanh thu và số lượng đơn đặt phòng
- Quản lý người dùng (thêm, sửa, xóa)

#### 1.2.2 Yêu cầu phi chức năng

- **Hiệu suất:** Thời gian phản hồi API &lt; 2 giây
- **Bảo mật:** Xác thực JWT, mã hóa mật khẩu bcrypt
- **Khả năng mở rộng:** Kiến trúc module hóa, dễ bảo trì
- **Giao diện:** Responsive design, hỗ trợ đa thiết bị
- **Độ tin cậy:** Database MySQL với Sequelize ORM, tự động đồng bộ hóa schema

### 1.3 Công nghệ sử dụng

#### 1.3.1 Nền tảng cốt lõi

- **Node.js:** Nền tảng thực thi code phía máy chủ, sử dụng cho API backend
- **Express.js:** Framework gọn nhẹ, mạnh mẽ để xây dựng API routing và xử lý middleware
- **MySQL:** Cơ sở dữ liệu quan hệ (RDBMS), kết nối thông qua Sequelize ORM
- **React + Vite:** Nền tảng frontend hiện đại, hỗ trợ SPA (Single Page Application) với tốc độ cao
- **CSS3:** Thiết kế giao diện responsive và hiện đại

#### 1.3.2 Các thư viện Backend

- **Sequelize:** ORM (Object-Relational Mapping) cho Node.js, hỗ trợ kết nối và làm việc với MySQL
- **Jsonwebtoken (JWT):** Phát hành và xác thực token phục vụ cơ chế đăng nhập không trạng thái
- **bcryptjs:** Mã hóa mật khẩu người dùng bằng thuật toán hashing mạnh mẽ trước khi lưu trữ vào database
- **Nodemailer:** Kết nối SMTP server để gửi email chứa mã OTP trong quy trình lấy lại mật khẩu
- **Cors:** Cấu hình chia sẻ tài nguyên chéo nguồn (Cross-Origin Resource Sharing), cho phép frontend giao tiếp với API
- **Dotenv:** Quản lý biến môi trường
- **Nodemon:** Tự động khởi động lại server khi có thay đổi code (dành cho môi trường phát triển)

#### 1.3.3 Các thư viện Frontend

- **Axios:** Thư viện gọi API, quản lý request/response và token
- **React Router:** Định tuyến cho SPA, phân quyền Public/Private/Admin routes
- **React Context API:** Quản lý trạng thái toàn cục (auth, theme)

### 1.4 Kiến trúc hệ thống

Hệ thống được xây dựng theo kiến trúc 3 lớp (Three-tier Architecture) với sự phân chia rõ ràng giữa Presentation Layer, Business Logic Layer và Data Access Layer.

#### 1.4.1 Kiến trúc tổng quan

```
┌─────────────────────────────────────────────────────────────────┐
│                        Presentation Layer                       │
│                    (React + Vite + CSS3)                       │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────────────┐  │
│  │ Trang Chủ   │  │ Đăng Nhập   │  │ Trang Quản Trị (Admin)│  │
│  └─────────────┘  └─────────────┘  └───────────────────────┘  │
└─────────────────────────────┬─────────────────────────────────┘
                              │ HTTPS
┌─────────────────────────────▼─────────────────────────────────┐
│                      Business Logic Layer                      │
│                   (Node.js + Express.js)                       │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Controllers: Xử lý logic nghiệp vụ                     │  │
│  │  Middleware: Auth, Error Handling                       │  │
│  │  Routes: Định tuyến API                                 │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────┬─────────────────────────────────┘
                              │
┌─────────────────────────────▼─────────────────────────────────┐
│                       Data Access Layer                        │
│                    (MySQL + Sequelize ORM)                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                     │
│  │  Users   │  │  Rooms   │  │ Bookings │                     │
│  └──────────┘  └──────────┘  └──────────┘                     │
└─────────────────────────────────────────────────────────────────┘
```

#### 1.4.2 Luồng dữ liệu

1. **Client → Server:** Người dùng tương tác với giao diện React → Gửi request HTTP đến API backend
2. **Router → Controller:** Express Router định tuyến request đến Controller tương ứng
3. **Controller → Model:** Controller gọi Model để tương tác với cơ sở dữ liệu
4. **Database → Model → Controller → Response:** Dữ liệu được lấy từ database → Trả về dạng JSON cho Client
5. **Client hiển thị:** React nhận response và cập nhật giao diện người dùng

---

## CHƯƠNG 2: THIẾT KẾ HỆ THỐNG

### 2.1 Thiết kế cơ sở dữ liệu

Hệ thống sử dụng MySQL làm cơ sở dữ liệu quan hệ, được thiết kế với 3 bảng chính đảm bảo tính toàn vẹn và hiệu quả trong truy vấn dữ liệu.

#### 2.1.1 Bảng Users (Người dùng)

Bảng lưu trữ thông tin người dùng (khách hàng và quản trị viên)

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|--------------|-------|-----------|
| id | INTEGER | Khóa chính, ID tự tăng | PRIMARY KEY, AUTO_INCREMENT |
| name | STRING | Họ tên người dùng | NOT NULL |
| email | STRING | Email đăng nhập | NOT NULL, UNIQUE |
| password | STRING | Mật khẩu đã mã hóa | NOT NULL |
| role | ENUM | Vai trò người dùng | DEFAULT 'user', VALUES ('user', 'admin') |
| resetPasswordToken | STRING | Token đặt lại mật khẩu | NULLABLE |
| resetPasswordExpire | DATE | Thời gian hết hạn token | NULLABLE |
| createdAt | DATE | Thời gian tạo | AUTO |
| updatedAt | DATE | Thời gian cập nhật | AUTO |

#### 2.1.2 Bảng Rooms (Phòng)

Bảng lưu trữ thông tin các phòng khách sạn

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|--------------|-------|-----------|
| id | INTEGER | Khóa chính, ID tự tăng | PRIMARY KEY, AUTO_INCREMENT |
| roomNumber | STRING | Số phòng | NOT NULL, UNIQUE |
| type | ENUM | Loại phòng | NOT NULL, VALUES ('single', 'double', 'suite', 'family') |
| price | DECIMAL(10,2) | Giá mỗi đêm | NOT NULL |
| description | TEXT | Mô tả phòng | NULLABLE |
| status | ENUM | Trạng thái phòng | DEFAULT 'available', VALUES ('available', 'occupied', 'maintenance') |
| amenities | JSON | Danh sách tiện ích | NULLABLE |
| image | STRING | URL hình ảnh phòng | NULLABLE |
| createdAt | DATE | Thời gian tạo | AUTO |
| updatedAt | DATE | Thời gian cập nhật | AUTO |

#### 2.1.3 Bảng Bookings (Đặt phòng)

Bảng lưu trữ thông tin các đơn đặt phòng

| Trường | Kiểu dữ liệu | Mô tả | Ràng buộc |
|--------|--------------|-------|-----------|
| id | INTEGER | Khóa chính, ID tự tăng | PRIMARY KEY, AUTO_INCREMENT |
| userId | INTEGER | ID người dùng đặt | FOREIGN KEY → Users.id |
| roomId | INTEGER | ID phòng được đặt | FOREIGN KEY → Rooms.id |
| checkInDate | DATE | Ngày nhận phòng | NOT NULL |
| checkOutDate | DATE | Ngày trả phòng | NOT NULL |
| status | ENUM | Trạng thái đơn | DEFAULT 'pending', VALUES ('pending', 'confirmed', 'cancelled', 'completed') |
| totalPrice | DECIMAL(10,2) | Tổng giá đơn đặt | NOT NULL |
| paymentMethod | ENUM | Phương thức thanh toán | NULLABLE, VALUES ('visa', 'mastercard', 'momo', 'zalo', 'cash') |
| createdAt | DATE | Thời gian tạo | AUTO |
| updatedAt | DATE | Thời gian cập nhật | AUTO |

#### 2.1.4 Mối quan hệ giữa các bảng

- **Users → Bookings:** Một người dùng có thể đặt nhiều phòng (One-to-Many)
- **Rooms → Bookings:** Một phòng có thể được đặt nhiều lần (One-to-Many)
- **Bookings → Users:** Một đơn đặt phòng thuộc về một người dùng (Many-to-One)
- **Bookings → Rooms:** Một đơn đặt phòng thuộc về một phòng (Many-to-One)

### 2.2 Thiết kế API

Backend cung cấp RESTful API được tổ chức theo module, tuân thủ chuẩn REST và sử dụng HTTP methods phù hợp.

#### 2.2.1 Cấu trúc API chung

Tất cả API đều có prefix `/api`

#### 2.2.2 Authentication API (/api/auth)

| Method | Endpoint | Mô tả | Quyền |
|--------|----------|-------|-------|
| POST | /register | Đăng ký tài khoản mới | Public |
| POST | /login | Đăng nhập hệ thống | Public |
| GET | /profile | Lấy thông tin người dùng hiện tại | User |
| GET | / | Lấy tất cả người dùng | Admin |
| GET | /:id | Lấy thông tin người dùng theo ID | Admin |
| PUT | /:id | Cập nhật thông tin người dùng | Admin |
| DELETE | /:id | Xóa người dùng | Admin |
| POST | /forgotpassword | Gửi email đặt lại mật khẩu | Public |
| PUT | /resetpassword/:token | Đặt lại mật khẩu với token | Public |

#### 2.2.3 Rooms API (/api/rooms)

| Method | Endpoint | Mô tả | Quyền |
|--------|----------|-------|-------|
| GET | / | Lấy danh sách tất cả phòng (hỗ trợ lọc, tìm kiếm) | Public |
| GET | /:id | Lấy thông tin chi tiết phòng theo ID | Public |
| POST | / | Thêm phòng mới | Admin |
| PUT | /:id | Cập nhật thông tin phòng | Admin |
| DELETE | /:id | Xóa phòng | Admin |

#### 2.2.4 Bookings API (/api/bookings)

| Method | Endpoint | Mô tả | Quyền |
|--------|----------|-------|-------|
| POST | / | Tạo đơn đặt phòng mới | User |
| GET | / | Lấy tất cả đơn đặt phòng | Admin |
| GET | /mybookings | Lấy đơn đặt phòng của người dùng hiện tại | User |
| GET | /statistics | Lấy thống kê doanh thu và số đơn | Admin |
| GET | /:id | Lấy chi tiết đơn đặt phòng | User/Admin |
| PUT | /:id/cancel | Hủy đơn đặt phòng | User/Admin |
| PUT | /:id/confirm | Xác nhận đơn đặt phòng | Admin |
| PUT | /:id/complete | Hoàn thành đơn đặt phòng | Admin |

---

## CHƯƠNG 3: CÁC CHỨC NĂNG CHÍNH CỦA HỆ THỐNG

### 3.1 Xác thực &amp; Bảo mật

#### 3.1.1 Đăng ký tài khoản

**Mô tả:** Người dùng có thể tạo tài khoản mới với vai trò mặc định là "user".

**Quy trình:**
1. Người dùng nhập thông tin: Họ tên, Email, Mật khẩu
2. Hệ thống kiểm tra email đã tồn tại chưa
3. Nếu email chưa tồn tại, mã hóa mật khẩu bằng bcrypt (salt rounds = 10)
4. Lưu thông tin người dùng vào database
5. Trả về thông tin người dùng và JWT token

**Code logic (authController.js):**
```javascript
const hashedPassword = await bcrypt.hash(password, 10);
const user = await User.create({ name, email, password: hashedPassword });
```

#### 3.1.2 Đăng nhập

**Mô tả:** Người dùng đăng nhập bằng email và mật khẩu đã đăng ký.

**Quy trình:**
1. Người dùng nhập email và mật khẩu
2. Hệ thống tìm user theo email
3. So sánh mật khẩu bằng bcrypt
4. Nếu đúng, tạo JWT token (hết hạn sau 30 ngày)
5. Trả về thông tin user và token

**Code logic (authController.js):**
```javascript
if (user &amp;&amp; (await user.matchPassword(password))) {
  res.json({ user, token: generateToken(user.id) });
}
```

#### 3.1.3 JWT Authentication

**Mô tả:** Hệ thống sử dụng JSON Web Token để xác thực người dùng.

**Quy trình:**
1. Token được tạo khi đăng nhập/đăng ký
2. Client lưu token (localStorage hoặc context)
3. Gửi token trong header Authorization khi gọi API cần xác thực
4. Middleware `protect` kiểm tra và giải mã token
5. Lấy thông tin user từ token và gắn vào req.user

#### 3.1.4 Quên mật khẩu

**Mô tả:** Người dùng có thể yêu cầu đặt lại mật khẩu qua email.

**Quy trình:**
1. Người dùng nhập email
2. Hệ thống tạo token ngẫu nhiên (crypto.randomBytes)
3. Mã hóa token và lưu vào database (hết hạn sau 10 phút)
4. Gửi email chứa link đặt lại mật khẩu qua Nodemailer
5. Người dùng click link, nhập mật khẩu mới
6. Hệ thống cập nhật mật khẩu

### 3.2 Quản lý Phòng

#### 3.2.1 Xem danh sách phòng

**Mô tả:** Người dùng và quản trị viên đều có thể xem danh sách tất cả phòng.

**Tính năng:**
- Lọc theo loại phòng (single, double, suite, family)
- Lọc theo giá (khoảng giá từ - đến)
- Lọc theo tiện ích (WiFi, TV, Điều hòa, Mini bar, v.v.)
- Tìm kiếm theo từ khóa (số phòng, mô tả)
- Sắp xếp theo số phòng tăng dần

#### 3.2.2 Thêm phòng mới (Admin)

**Mô tả:** Quản trị viên có thể thêm phòng mới vào hệ thống.

**Thông tin cần nhập:**
- Số phòng (roomNumber) - duy nhất
- Loại phòng (type)
- Giá mỗi đêm (price)
- Mô tả (description)
- Trạng thái (status)
- Danh sách tiện ích (amenities) - dạng JSON
- Hình ảnh (image)

#### 3.2.3 Sửa/Xóa phòng (Admin)

**Mô tả:** Quản trị viên có thể cập nhật thông tin phòng hoặc xóa phòng khỏi hệ thống.

### 3.3 Quản lý Đặt Phòng

#### 3.3.1 Đặt phòng

**Mô tả:** Khách hàng đã đăng nhập có thể đặt phòng trực tuyến.

**Quy trình:**
1. Khách hàng chọn phòng muốn đặt (phải có trạng thái "available")
2. Chọn ngày nhận phòng (checkInDate) và ngày trả phòng (checkOutDate)
3. Chọn phương thức thanh toán
4. Hệ thống tính tổng tiền: `số đêm × giá phòng`
5. Tạo đơn đặt phòng với trạng thái "pending"
6. Hiển thị QR code cho các phương thức thanh toán online

**Code logic (bookingController.js):**
```javascript
const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
const totalPrice = nights * room.price;
const booking = await Booking.create({
  userId: req.user.id, roomId, checkInDate, checkOutDate,
  totalPrice, paymentMethod, status: 'pending'
});
```

#### 3.3.2 Xem lịch sử đặt phòng

**Mô tả:** Khách hàng có thể xem tất cả các đơn đặt phòng của mình.

**Thông tin hiển thị:**
- Số phòng
- Ngày nhận/trả phòng
- Trạng thái đơn
- Tổng giá
- Phương thức thanh toán

#### 3.3.3 Hủy đơn đặt phòng

**Mô tả:** Khách hàng hoặc quản trị viên có thể hủy đơn đặt phòng.

**Quy trình:**
1. Kiểm tra đơn đặt phòng tồn tại
2. Cập nhật trạng thái đơn thành "cancelled"
3. Cập nhật trạng thái phòng thành "available"

#### 3.3.4 Xác nhận đơn (Admin)

**Mô tả:** Quản trị viên xác nhận đơn đặt phòng.

**Quy trình:**
1. Kiểm tra đơn có trạng thái "pending"
2. Cập nhật trạng thái đơn thành "confirmed"
3. Cập nhật trạng thái phòng thành "occupied"

#### 3.3.5 Hoàn thành đơn (Admin)

**Mô tả:** Quản trị viên hoàn thành đơn đặt phòng sau khi khách trả phòng.

**Quy trình:**
1. Kiểm tra đơn có trạng thái "confirmed"
2. Cập nhật trạng thái đơn thành "completed"
3. Cập nhật trạng thái phòng thành "available"

### 3.4 Thống kê &amp; Báo cáo (Admin)

**Mô tả:** Quản trị viên có thể xem thống kê tổng quan về hệ thống.

**Thông tin thống kê:**
- Tổng số đơn đặt phòng
- Số đơn đã xác nhận (confirmed)
- Số đơn đã hoàn thành (completed)
- Số đơn đang chờ (pending)
- Số đơn đã hủy (cancelled)
- Tổng doanh thu (từ các đơn không bị hủy)

### 3.5 Quản lý Người dùng (Admin)

**Mô tả:** Quản trị viên có thể quản lý tất cả người dùng trong hệ thống.

**Chức năng:**
- Xem danh sách tất cả người dùng
- Xem chi tiết thông tin người dùng
- Cập nhật thông tin người dùng (tên, email, vai trò, mật khẩu)
- Xóa người dùng

---

## CHƯƠNG 4: TRIỂN KHAI HỆ THỐNG

### 4.1 Cấu trúc thư mục dự án

```
Dự Án LTMNM/
├── backend/
│   ├── config/
│   │   └── db.js                  # Cấu hình kết nối DB
│   ├── controllers/
│   │   ├── authController.js      # Controller xác thực
│   │   ├── roomController.js      # Controller phòng
│   │   └── bookingController.js   # Controller đặt phòng
│   ├── middleware/
│   │   └── authMiddleware.js      # Middleware xác thực
│   ├── models/
│   │   ├── User.js                # Model User
│   │   ├── Room.js                # Model Room
│   │   ├── Booking.js             # Model Booking
│   │   └── index.js               # Khởi tạo models &amp; relationships
│   ├── routes/
│   │   ├── authRoutes.js          # Routes xác thực
│   │   ├── roomRoutes.js          # Routes phòng
│   │   └── bookingRoutes.js       # Routes đặt phòng
│   ├── .env                       # Biến môi trường
│   ├── package.json               # Dependencies backend
│   └── server.js                  # Entry point backend
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Component thanh điều hướng
│   │   │   └── ProtectedRoute.jsx # Component bảo vệ route
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Context quản lý auth
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Trang chủ - Xem danh sách phòng
│   │   │   ├── Login.jsx          # Trang đăng nhập
│   │   │   ├── Register.jsx       # Trang đăng ký
│   │   │   ├── MyBookings.jsx     # Trang lịch sử đặt phòng
│   │   │   ├── AdminRooms.jsx     # Trang quản lý phòng (Admin)
│   │   │   └── AdminBookings.jsx  # Trang quản lý đặt phòng (Admin)
│   │   ├── styles/
│   │   │   ├── Home.css           # Style trang chủ
│   │   │   ├── Auth.css           # Style đăng nhập/đăng ký
│   │   │   ├── Bookings.css       # Style đặt phòng
│   │   │   ├── Admin.css          # Style trang admin
│   │   │   └── Navbar.css         # Style navbar
│   │   ├── App.jsx                # Component chính
│   │   ├── index.css              # Style toàn cục
│   │   └── main.jsx               # Entry point frontend
│   ├── index.html                 # Template HTML
│   ├── package.json               # Dependencies frontend
│   └── vite.config.js             # Cấu hình Vite
├── create-db.js                   # Script tạo database
├── add-users.js                   # Script thêm user mẫu
├── seed.js                        # Script tạo dữ liệu mẫu
└── package.json                   # Script chung
```

### 4.2 Backend

#### 4.2.1 Cấu hình Database (config/db.js)

File này chịu trách nhiệm:
- Kết nối đến MySQL server
- Tạo database nếu chưa tồn tại
- Khởi tạo Sequelize instance
- Import và đăng ký tất cả models
- Định nghĩa các mối quan hệ giữa các bảng
- Đồng bộ schema với database (Sequelize.sync())

#### 4.2.2 Models

Mỗi model được định nghĩa như một factory function nhận Sequelize instance làm tham số.

#### 4.2.3 Controllers

Controllers chịu trách nhiệm xử lý logic nghiệp vụ, tương tác với models và trả về response.

#### 4.2.4 Routes

Routes định nghĩa các API endpoint và liên kết với controller tương ứng.

#### 4.2.5 Middleware

**Auth Middleware (middleware/authMiddleware.js):**
- `protect`: Kiểm tra người dùng đã đăng nhập hay chưa
- `admin`: Kiểm tra người dùng có vai trò admin hay không

#### 4.2.6 Server Entry Point (server.js)

File này khởi tạo Express app, cấu hình middleware, đăng ký routes và khởi động server.

### 4.3 Frontend

#### 4.3.1 Component Chính (App.jsx)

Component chính quản lý routing của ứng dụng:
- Bao bọc toàn bộ app với `AuthProvider`
- Sử dụng `BrowserRouter` để quản lý routing
- Định nghĩa các route public và private
- Sử dụng `ProtectedRoute` để bảo vệ các route cần xác thực

**Routes:**
- `/`: Trang chủ (public)
- `/login`: Trang đăng nhập (public)
- `/register`: Trang đăng ký (public)
- `/my-bookings`: Lịch sử đặt phòng (private)
- `/admin/rooms`: Quản lý phòng (admin only)
- `/admin/bookings`: Quản lý đặt phòng (admin only)

#### 4.3.2 Auth Context (context/AuthContext.jsx)

Context quản lý trạng thái xác thực toàn cục:
- Lưu thông tin user và token
- Cung cấp các hàm login, logout
- Kiểm tra trạng thái đăng nhập khi load trang
- Truyền state xuống các component con

#### 4.3.3 Trang Chủ (pages/Home.jsx)

Trang chính hiển thị danh sách phòng với các tính năng:
- Sidebar lọc (loại phòng, giá, tiện ích, tìm kiếm)
- Grid hiển thị các phòng (room card)
- Modal đặt phòng (chọn ngày, phương thức thanh toán, QR code)
- Phần hiển thị tiện nghi khách sạn
- Phần liên hệ &amp; CSKH

#### 4.3.4 Trang Đăng Nhập/Đăng Ký

- Form nhập thông tin
- Validation cơ bản
- Hiển thị lỗi
- Chuyển hướng sau khi đăng nhập thành công

#### 4.3.5 Trang Lịch Sử Đặt Phòng (MyBookings.jsx)

- Hiển thị danh sách các đơn đặt phòng của người dùng
- Thông tin: phòng, ngày đến/đi, trạng thái, tổng giá
- Nút hủy đơn (nếu đơn chưa hoàn thành)

#### 4.3.6 Trang Quản Lý Phòng (AdminRooms.jsx)

- Table hiển thị tất cả phòng
- Form thêm/sửa phòng
- Nút xóa phòng
- Cập nhật trạng thái phòng

#### 4.3.7 Trang Quản Lý Đặt Phòng (AdminBookings.jsx)

- Table hiển thị tất cả đơn đặt phòng
- Thông tin chi tiết: khách hàng, phòng, ngày, giá, trạng thái
- Nút xác nhận, hoàn thành, hủy đơn
- Phần thống kê (tổng đơn, doanh thu)

### 4.4 Thiết kế giao diện (UI/UX Design System)

#### 4.4.1 Màu sắc chính

- **Màu chủ đạo:** Xanh dương (#003580) - đại diện cho sự tin cậy và chuyên nghiệp
- **Màu phụ:** Xanh lá, Cam, Đỏ - dùng cho các trạng thái và nút
- **Màu trung tính:** Trắng, Xám nhạt, Xám đậm - dùng cho nền và text

#### 4.4.2 Typography

- **Font chính:** System Fonts (Arial, sans-serif)
- **Heading:** Font đậm, kích thước lớn
- **Body:** Font bình thường, kích thước 14-16px
- **Price:** Font lớn, màu xanh dương, in đậm

#### 4.4.3 Responsive Design

Giao diện được thiết kế responsive, hỗ trợ:
- Desktop (≥ 1200px)
- Tablet (768px - 1199px)
- Mobile (&lt; 768px)

### 4.5 Hướng dẫn cài đặt và khởi chạy hệ thống

#### 4.5.1 Yêu cầu hệ thống

- Node.js ≥ 16.x
- MySQL ≥ 8.0
- npm hoặc yarn

#### 4.5.2 Cài đặt Backend

**Bước 1: Clone dự án**
```bash
cd "Dự Án LTMNM"
```

**Bước 2: Cài đặt dependencies**
```bash
npm install
```

**Bước 3: Cấu hình biến môi trường**

Tạo file `.env` trong thư mục gốc:
```env
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hotel_management
JWT_SECRET=your_jwt_secret_key_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_email_password
```

**Bước 4: Khởi động MySQL server**

Đảm bảo MySQL server đang chạy.

**Bước 5: Tạo database và dữ liệu mẫu**
```bash
node create-db.js
node seed.js
node add-users.js
```

**Bước 6: Khởi động backend server**
```bash
npm run dev
# hoặc
npm start
```

Backend sẽ chạy trên `http://localhost:5001`

#### 4.5.3 Cài đặt Frontend

**Bước 1: Di chuyển vào thư mục frontend**
```bash
cd frontend
```

**Bước 2: Cài đặt dependencies**
```bash
npm install
```

**Bước 3: Khởi động development server**
```bash
npm run dev
```

Frontend sẽ chạy trên `http://localhost:5173`

#### 4.5.4 Tài khoản thử nghiệm

Sau khi chạy `add-users.js`, hệ thống sẽ có các tài khoản sau:

**Admin:**
- Email: admin@tnhhotel.com
- Mật khẩu: admin123

**User:**
- Email: user1@example.com
- Mật khẩu: user123

- Email: user2@example.com
- Mật khẩu: user123

---

## CHƯƠNG 5: BẢO MẬT VÀ KIỂM THỬ

### 5.1 Bảo mật hệ thống

#### 5.1.1 Mã hóa mật khẩu

Hệ thống sử dụng `bcryptjs` để mã hóa mật khẩu với salt rounds = 10, đảm bảo mật khẩu được lưu trữ an toàn.

#### 5.1.2 JWT Authentication

- Token được ký với secret key
- Token có thời hạn (30 ngày)
- Token được gửi trong header Authorization
- Middleware kiểm tra token trước khi cho truy cập API bảo vệ

#### 5.1.3 Phân Quyền Người Dùng

- **Public Routes:** Đăng nhập, đăng ký, xem phòng
- **User Routes:** Đặt phòng, xem lịch sử, hủy đơn
- **Admin Routes:** Quản lý phòng, quản lý đơn, thống kê, quản lý user

### 5.2 Kiểm thử

#### 5.2.1 Kiểm thử chức năng chính

**Kiểm thử đăng ký/đăng nhập:**
- [x] Đăng ký email mới: Thành công
- [x] Đăng ký email đã tồn tại: Hiển thị lỗi
- [x] Đăng nhập đúng: Thành công
- [x] Đăng nhập sai: Hiển thị lỗi

**Kiểm thử quản lý phòng:**
- [x] Admin xem danh sách phòng: Thành công
- [x] Admin thêm phòng mới: Thành công
- [x] Admin sửa phòng: Thành công
- [x] Admin xóa phòng: Thành công

**Kiểm thử đặt phòng:**
- [x] Khách xem danh sách phòng: Thành công
- [x] Lọc/tìm kiếm phòng: Thành công
- [x] Đặt phòng chưa đăng nhập: Yêu cầu đăng nhập
- [x] Đặt phòng đã đăng nhập: Thành công
- [x] Chọn phương thức thanh toán: Hiển thị QR

**Kiểm thử lịch sử đặt phòng:**
- [x] Khách xem lịch sử: Thành công
- [x] Khách hủy đơn: Thành công
- [x] Admin xác nhận đơn: Thành công
- [x] Admin hoàn thành đơn: Thành công

**Kiểm thử thống kê:**
- [x] Admin xem thống kê: Hiển thị đúng dữ liệu
- [x] Thống kê tự động cập nhật: Thành công

---

## CHƯƠNG 6: ẢNH DEMO GIAO DIỆN

### 6.1 Trang Chủ (Home Page)

Trang chủ hiển thị danh sách phòng với sidebar bộ lọc bên trái, grid phòng ở trung tâm, và phần tiện nghi khách sạn ở dưới.

**Các phần chính:**
1. **Navbar:** Logo, menu điều hướng
2. **Filter Sidebar:** Tìm kiếm, lọc loại phòng, giá, tiện ích
3. **Rooms Grid:** Danh sách phòng dưới dạng card
4. **Hotel Amenities:** Các tiện nghi của khách sạn
5. **Contact Section:** Thông tin liên hệ và bản đồ
6. **Booking Modal:** Popup đặt phòng

### 6.2 Trang Đăng Nhập (Login Page)

Form đăng nhập đơn giản với các trường:
- Email
- Mật khẩu
- Nút Đăng nhập
- Link đến trang đăng ký

### 6.3 Trang Đăng Ký (Register Page)

Form đăng ký với các trường:
- Họ tên
- Email
- Mật khẩu
- Nút Đăng ký
- Link đến trang đăng nhập

### 6.4 Trang Lịch Sử Đặt Phòng (My Bookings)

Table hiển thị các đơn đặt phòng với các cột:
- Phòng
- Ngày đến
- Ngày đi
- Trạng thái
- Tổng giá
- Hành động (Hủy)

### 6.5 Trang Quản Lý Phòng (Admin - Rooms)

Table quản lý phòng với các cột:
- Số phòng
- Loại
- Giá
- Trạng thái
- Hành động (Sửa, Xóa)

### 6.6 Trang Quản Lý Đặt Phòng (Admin - Bookings)

Table quản lý đơn đặt phòng với các cột:
- ID đơn
- Khách hàng
- Phòng
- Ngày đến
- Ngày đi
- Trạng thái
- Tổng giá
- Hành động (Xác nhận, Hoàn thành, Hủy)

---

## CHƯƠNG 7: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 7.1 Kết quả đạt được

Hệ thống Website Quản Lý Phòng Khách Sạn đã được xây dựng hoàn chỉnh với các kết quả sau:

✅ **Hoàn thành 100% các yêu cầu chức năng:**
- Đăng ký/đăng nhập/quên mật khẩu
- Xem, tìm kiếm, lọc phòng
- Đặt phòng trực tuyến
- Quản lý phòng (Admin)
- Quản lý đơn đặt phòng (Admin)
- Thống kê doanh thu (Admin)
- Quản lý người dùng (Admin)

✅ **Đáp ứng các yêu cầu phi chức năng:**
- Giao diện thân thiện, dễ sử dụng
- Responsive trên mọi thiết bị
- Thời gian phản hồi nhanh
- Bảo mật với JWT và bcrypt
- Dễ bảo trì và mở rộng

✅ **Kết quả kiểm thử:**
- Tổng số chức năng kiểm thử: 18
- Số chức năng hoạt động đúng: 18
- Tỷ lệ thành công: 100%

### 7.2 Hướng phát triển tương lai

Dưới đây là một số hướng phát triển để nâng cấp hệ thống trong tương lai:

#### 7.2.1 Tính năng mới

1. **Đánh giá &amp; Bình luận:**
   - Khách hàng có thể đánh giá và bình luận về phòng sau khi trả phòng
   - Hiển thị rating trung bình trên room card

2. **Gửi email xác nhận:**
   - Gửi email xác nhận đơn đặt phòng
   - Gửi email nhắc nhở trước ngày đến

3. **Tích hợp thanh toán thực:**
   - Tích hợp MoMo/ZaloPay API
   - Xử lý thanh toán thực tế

4. **Chat trực tuyến:**
   - Tích hợp Socket.io để chat realtime giữa khách hàng và lễ tân

---

## PHỤ LỤC: DANH SÁCH API ENDPOINTS

### Authentication API

| Method | Endpoint | Request Body | Response |
|--------|----------|--------------|----------|
| POST | /api/auth/register | `{ name, email, password }` | `{ user, token }` |
| POST | /api/auth/login | `{ email, password }` | `{ user, token }` |
| GET | /api/auth/profile | - | `{ id, name, email, role }` |
| GET | /api/auth/ | - | `[ { id, name, email, role }, ... ]` |
| GET | /api/auth/:id | - | `{ id, name, email, role }` |
| PUT | /api/auth/:id | `{ name?, email?, role?, password? }` | `{ id, name, email, role }` |
| DELETE | /api/auth/:id | - | `{ message: "User removed" }` |

### Rooms API

| Method | Endpoint | Request Body/Query | Response |
|--------|----------|---------------------|----------|
| GET | /api/rooms | Query: `type?, status?, minPrice?, maxPrice?, search?` | `[ { id, roomNumber, type, price, ... }, ... ]` |
| GET | /api/rooms/:id | - | `{ id, roomNumber, type, price, ... }` |
| POST | /api/rooms | `{ roomNumber, type, price, description?, amenities?, status?, image? }` | `{ id, roomNumber, ... }` |
| PUT | /api/rooms/:id | `{ roomNumber?, type?, price?, description?, amenities?, status?, image? }` | `{ id, roomNumber, ... }` |
| DELETE | /api/rooms/:id | - | `{ message: "Room removed" }` |

### Bookings API

| Method | Endpoint | Request Body | Response |
|--------|----------|--------------|----------|
| POST | /api/bookings | `{ roomId, checkInDate, checkOutDate, paymentMethod? }` | `{ id, userId, roomId, ... }` |
| GET | /api/bookings | - | `[ { id, user, room, checkInDate, ... }, ... ]` |
| GET | /api/bookings/mybookings | - | `[ { id, room, checkInDate, ... }, ... ]` |
| GET | /api/bookings/statistics | - | `{ totalBookings, confirmedBookings, cancelledBookings, pendingBookings, completedBookings, totalRevenue }` |
| PUT | /api/bookings/:id/cancel | - | `{ message: "Booking cancelled" }` |
| PUT | /api/bookings/:id/confirm | - | `{ message: "Booking confirmed" }` |
| PUT | /api/bookings/:id/complete | - | `{ message: "Booking completed" }` |

---

## TÀI LIỆU THAM KHẢO

1. Node.js Documentation: https://nodejs.org/docs/
2. Express.js Documentation: https://expressjs.com/
3. React Documentation: https://react.dev/
4. Sequelize Documentation: https://sequelize.org/
5. MySQL Documentation: https://dev.mysql.com/doc/

---

**KẾT LUẬN CUỐI CÙNG:**

Hệ thống Website Quản Lý Phòng Khách Sạn đã được xây dựng thành công, đáp ứng đầy đủ các yêu cầu ban đầu. Hệ thống có giao diện thân thiện, dễ sử dụng, mã nguồn rõ ràng, dễ bảo trì và mở rộng.

---

*Hệ thống được phát triển bởi nhóm 7*
*Ngày hoàn thành: Tháng 6 năm 2024*
