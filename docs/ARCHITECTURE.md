# Fmovie · Kiến trúc (WDP301)

Fmovie chạy trên máy local. Giao diện ReactJS (JSX) gọi API của một ứng dụng Express. Ứng dụng này chia theo nghiệp vụ và dùng chung một cơ sở dữ liệu MySQL cho cả Customer và Admin. Bản đầu không dùng microservices, Docker, Redis hay hosting.

## Cây thư mục đích

Cây này giúp cả nhóm thống nhất chỗ đặt code. Chỉ tạo thư mục khi có code thật. Nhánh `booking/` minh họa cách tổ chức bên trong mỗi module.

```text
f-movie/
├── client/
│   └── src/
│       ├── app/          # Router và layout
│       ├── pages/        # Màn hình gắn với URL
│       │   ├── public/   # Màn hình khách chưa đăng nhập; không phải role
│       │   ├── customer/ # Màn hình khách đã đăng nhập
│       │   └── admin/    # Màn hình quản trị
│       ├── features/     # API, hook và UI riêng theo tính năng
│       ├── components/   # UI dùng chung nhiều tính năng
│       └── shared/       # API client, tiện ích và hằng số dùng chung
├── server/
│   ├── src/
│   │   ├── app.js         # Tạo app, gắn middleware và routes
│   │   ├── server.js      # Khởi động HTTP server
│   │   ├── config/        # Đọc và kiểm tra cấu hình môi trường
│   │   ├── database/      # Kết nối MySQL và quản lý giao dịch DB
│   │   ├── middlewares/   # Xác thực, phân quyền, xử lý lỗi chung
│   │   └── modules/       # Chia theo từng nghiệp vụ
│   │       ├── auth/          # Đăng ký, OTP, đăng nhập, đặt lại mật khẩu
│   │       ├── customers/     # Hồ sơ khách hàng
│   │       ├── movies/        # Danh mục phim, nhập TMDB, duyệt phim
│   │       ├── cinemas/       # Rạp, phòng, sơ đồ và loại ghế
│   │       ├── pricing/       # Chính sách giá theo nhóm ngày và loại ghế
│   │       ├── showtimes/     # Sinh lịch nháp, kiểm trùng, mở bán suất
│   │       ├── concessions/   # Bắp nước và combo
│   │       ├── promotions/    # Campaign, mã công khai, voucher cá nhân
│   │       ├── payments/      # Thanh toán và hoàn tiền
│   │       ├── notifications/ # Gửi email và quản lý mẫu email
│   │       └── booking/       # Giữ ghế, đơn và phát vé; module mẫu
│   │           ├── index.js      # Điểm vào công khai của module
│   │           ├── routes/       # Khai báo đường dẫn và gắn middleware
│   │           ├── controllers/  # Nhận yêu cầu HTTP, trả kết quả
│   │           ├── services/     # Luồng xử lý và luật nghiệp vụ
│   │           ├── repositories/ # Truy cập MySQL
│   │           ├── models/       # Mô tả dữ liệu thuộc module
│   │           ├── middlewares/  # Middleware riêng của module
│   │           └── validators/   # Kiểm tra đầu vào
│   ├── migrations/        # Thay đổi schema MySQL theo thứ tự
│   ├── seeds/             # Dữ liệu mẫu để chạy và demo local
│   └── tests/             # Kiểm thử backend
├── docs/                  # Scope và kiến trúc
└── README.md              # Hướng dẫn chạy sẽ bổ sung ở task dựng nền
```

## Client

`pages/`, `features/` và `components/` nằm cùng cấp trong `client/src/`. Không đặt `pages/` bên trong `features/`.

- `pages/` ráp các phần của màn hình tương ứng với từng URL.
- `features/` chứa phần gọi API, hook, logic xử lý và UI riêng của từng tính năng.
- `components/` chỉ chứa UI dùng chung cho nhiều tính năng.

Mặc định dùng class Tailwind CSS trong JSX để định dạng UI mới. Vite tích hợp Tailwind qua `@tailwindcss/vite`. File `client/src/index.css` nạp Tailwind và chứa các thiết lập dùng chung. Chỉ viết CSS riêng khi thực sự cần.

## Server

Mỗi module tổ chức theo mẫu `booking/`. Luồng xử lý đi theo thứ tự **route → controller → service → repository**. Route gắn đường dẫn và middleware. Controller nhận yêu cầu HTTP và trả kết quả. Service xử lý nghiệp vụ. Repository đọc và ghi dữ liệu trong MySQL.

- Middleware dùng chung nằm ở `server/src/middlewares/`. Middleware chỉ dùng trong một module nằm ở `middlewares/` của module đó.
- Các module gọi nhau qua điểm vào công khai `index.js` của module đích. Không truy cập trực tiếp repository của module khác.
- Customer và Admin dùng chung backend. Middleware kiểm tra quyền truy cập cho từng yêu cầu.
