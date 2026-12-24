# Fmovie

- Đọc [phạm vi](docs/SCOPE.md) và [kiến trúc](docs/ARCHITECTURE.md) trước khi sửa. Giữ các quyết định còn mở cho nhóm.
- Dùng React với JSX. Trong `client/src/`, giữ `pages/`, `features/` và `components/` cùng cấp. Page ráp màn hình, feature chứa xử lý và UI riêng, components chứa UI dùng chung.
- Dùng class Tailwind CSS trong JSX làm mặc định cho UI mới. Chỉ viết CSS riêng khi thực sự cần.
- Dùng một app Express cho mọi vai trò. Tách cấu hình app trong `app.js` khỏi việc mở cổng trong `server.js`. Mỗi module đi theo route → controller → service → repository và chỉ gọi module khác qua `index.js`.
- Chỉ tạo thư mục khi có code. Dùng một MySQL local. Giữ thông tin kết nối trong `server/.env`, chỉ đưa mẫu không có bí mật vào Git.
- Chạy client và server ở hai terminal riêng theo [README](README.md).
