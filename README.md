# Fmovie (WDP301)

Bản hiện tại có một trang kiểm tra kết nối giữa React, Express và MySQL trên máy local. Bạn có thể chạy trang và kiểm tra API trước khi cấu hình MySQL.

## 1. Chuẩn bị

- Dùng Node.js 24 kèm npm. Kiểm tra bằng `node -v` và `npm -v`.
- Để kiểm tra được cả MySQL, cần một MySQL Server đang chạy trên máy và tài khoản có quyền truy cập cơ sở dữ liệu của dự án.
- Vite mặc định chạy tại `http://localhost:5173`, Express tại `http://127.0.0.1:4000`. Nếu cổng đã bận, Vite báo lỗi và dừng.
- Client chạy được mà không cần `client/.env`. Nếu muốn đổi địa chỉ hoặc cổng, sao chép [client/.env.example](client/.env.example) thành `client/.env`, chỉnh `DEV_HOST` hoặc `DEV_PORT` (1–65535) rồi khởi động lại Vite.

## 2. Cài thư viện lần đầu

Mở terminal tại thư mục gốc `f-movie/`. Cài thư viện riêng cho client và server. Không cần cài thư viện ở thư mục gốc.

```sh
cd client
npm ci
cd ../server
npm ci
cd ..
```

## 3. Cấu hình MySQL lần đầu

1. Đảm bảo dịch vụ MySQL trên máy đang chạy.
2. Sao chép [server/.env.example](server/.env.example) thành `server/.env` nếu chưa có file này.
3. Điền thông tin kết nối trong `server/.env`. Giữ mật khẩu trong file này, không đưa vào Git hay cấu hình client.

| Biến | Giá trị cần điền |
| --- | --- |
| `DB_HOST` | Mặc định `127.0.0.1`. Có thể dùng `localhost` (IPv4) hoặc `::1` (IPv6) |
| `DB_PORT` | Cổng MySQL local, mặc định `3306` |
| `DB_NAME` | Giữ đúng `fmovie` (chữ thường) |
| `DB_USER` | Tài khoản MySQL local có quyền truy cập `fmovie` và quyền tạo database nếu chưa có |
| `DB_PASSWORD` | Mật khẩu của tài khoản đó. Đặt trong dấu nháy nếu chứa dấu `#` hoặc khoảng trắng |

## 4. Chuẩn bị database

Sau khi cài thư viện server và điền `server/.env`, chạy lệnh sau từ thư mục gốc `f-movie/`.

```sh
npm run db:setup
```

Lệnh tạo `fmovie` với bộ ký tự `utf8mb4` nếu chưa có, sau đó kiểm tra bằng `SELECT 1`. Nếu database đã có và truy cập được, chạy lại sẽ báo **Database fmovie đã sẵn sàng** và giữ nguyên dữ liệu. Express không tự chạy bước này khi khởi động.

Nếu thiếu quyền tạo, nhờ quản trị viên MySQL local chạy `CREATE DATABASE IF NOT EXISTS fmovie CHARACTER SET utf8mb4;` và kiểm tra quyền truy cập của tài khoản dự án. Sau đó chạy lại `npm run db:setup`.

Hiện lệnh chưa tạo bảng, nạp dữ liệu mẫu hay chạy migration. Khi có schema nghiệp vụ, nhóm sẽ thêm bước chạy migration vào chính lệnh này.

## 5. Chạy bằng hai terminal

Mở **hai terminal**, mỗi terminal bắt đầu tại thư mục gốc `f-movie/`. Giữ cả hai chạy trong lúc kiểm tra.

### Terminal 1 · Client

```sh
cd client
npm run dev
```

### Terminal 2 · Server

```sh
cd server
npm run dev
```

Mở [trang kiểm tra kết nối](http://localhost:5173/). Vite chuyển các yêu cầu `/api` tới Express. Trang tự kiểm tra khi mở. Bấm **Kiểm tra lại** để gửi lại cả hai yêu cầu.

## 6. Đọc kết quả

| Kiểm tra trực tiếp | Khi hoạt động | Khi gặp lỗi |
| --- | --- | --- |
| [API Express](http://127.0.0.1:4000/api/health) | HTTP 200, `{"status":"ok"}` | Nếu không mở được URL, xem lỗi ở terminal 2 và kiểm tra cổng 4000. |
| [MySQL](http://127.0.0.1:4000/api/health/db) | HTTP 200 sau khi `SELECT 1` thành công | HTTP 503, `{"status":"unavailable"}` nếu thiếu cấu hình hoặc không truy vấn được. |

- **API đã kết nối, MySQL không kết nối được** — Kiểm tra dịch vụ MySQL, cổng, tên database và quyền đăng nhập. Sau khi sửa `server/.env`, dừng server bằng `Ctrl+C` rồi chạy lại `npm run dev` trong terminal 2.
- **Chưa xác định** — Trang chưa nhận được phản hồi hợp lệ từ API. Kiểm tra Express trước khi kết luận về MySQL.
- **Không mở được trang** — Kiểm tra terminal 1 và xem cổng 5173 có đang được ứng dụng khác sử dụng không.

Để kiểm tra bản build frontend, chạy `npm run build` trong thư mục `client/`. Vite ghi kết quả vào `client/dist/`.

Xem thêm [phạm vi bản đầu](docs/SCOPE.md) và [kiến trúc dự án](docs/ARCHITECTURE.md).
