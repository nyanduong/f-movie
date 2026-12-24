# Fmovie · Phạm vi bản đầu (WDP301)

Fmovie thu gọn LoraFilm để demo cách rạp chuẩn bị suất chiếu, bán vé và xử lý đơn. Bản đầu có hai vai trò là **Customer** và **Admin**. **Guest** chỉ là cách gọi khách chưa đăng nhập.

## Khách hàng (Customer)

### Chọn phim và đặt vé

- Khách chưa đăng nhập có thể xem phim, rạp, lịch chiếu và giá vé. Khi đăng ký, khách nhập mã OTP nhận qua email để xác nhận tài khoản. Khách có thể đăng nhập hoặc đặt lại mật khẩu nếu quên.
- Khách chọn suất chiếu, chọn ghế rồi có thể thêm từng món hoặc combo bắp nước.
- **Ghế Couple** gồm hai ghế riêng có cùng mã nhóm. Khi khách chọn một ghế, hệ thống chọn cả cặp. Rạp luôn giữ và bán cả cặp, không bán lẻ.

### Dùng ưu đãi và thanh toán

- Trước khi trả tiền, khách xem các ưu đãi áp dụng cho đơn. Tùy từng ưu đãi, mức giảm áp dụng cho phần tiền vé hoặc cho cả đơn, gồm cả bắp nước.
- Khách có thể dùng thêm **tối đa một voucher** cùng với khoản giảm tự động. Chỉ tài khoản được cấp voucher cá nhân mới dùng được voucher đó.
- Sau khi thanh toán mô phỏng thành công, khách nhận vé và có thể xem lại đơn trong lịch sử đặt vé.

### Hủy đơn và nhận tiền hoàn

Khách có thể tự hủy **toàn bộ đơn đặt online** khi còn ít nhất **2 tiếng** trước giờ chiếu. Với suất 19:00, khách vẫn hủy được lúc 17:00. Đến 17:01 thì đã quá hạn. Khách không thể hủy và nhận tiền hoàn cho từng ghế.

Sau khi hủy, hệ thống tự động hoàn đúng số tiền khách đã trả qua luồng mô phỏng. Hệ thống chỉ báo **đã hoàn tiền** khi nhận được kết quả hoàn tiền thành công.

## Quản trị viên (Admin)

### Chuẩn bị phim, phòng chiếu và giá vé

- **Phim.** Admin tìm phim trên TMDB, nhập về dưới dạng bản nháp, xem lại, chỉnh sửa rồi duyệt. Admin cũng có thể tự nhập phim nếu cần.
- **Rạp và phòng.** Admin quản lý rạp, phòng chiếu và tự chỉnh sơ đồ ghế trên lưới bằng cách kéo chọn hàng hoặc cột. Có bốn loại ghế gồm Thường, VIP, Couple và Ưu tiên. Admin không bắt buộc phải dùng mẫu. Bản đầu không hỗ trợ thiết kế hay kiểm tra sơ đồ theo quy chuẩn PCCC.
- **Giá vé.** Admin đặt giá theo nhóm ngày và loại ghế. Giá đầu tuần thấp hơn cuối tuần. Hệ thống tính giá theo **ngày chiếu**, nên khách mua vé vào đầu tuần cho suất cuối tuần vẫn trả giá cuối tuần.

### Lên lịch và mở bán

1. Admin chọn phim, phòng, ngày chiếu và số suất muốn xếp.
2. Hệ thống tự tạo lịch nháp, tính cả thời lượng phim và thời gian dọn phòng để các suất trong cùng phòng không trùng nhau. Nếu không xếp đủ số suất, hệ thống báo cho Admin.
3. Admin xem lại lịch, chỉnh nếu cần rồi mới mở bán.

### Quản lý bắp nước, ưu đãi và email

- Admin quản lý từng món và combo bắp nước. Bản đầu không quản lý tồn kho, nhập hàng hay công thức.
- Admin quản lý các chương trình giảm giá tự động (campaign), mã giảm giá công khai và voucher cá nhân.
- Admin có màn hình quản lý mẫu cho ba loại email gồm OTP đăng ký, đặt lại mật khẩu và thông báo cấp voucher. Các mẫu nằm trong một repo GitHub riêng, không chứa mã thật hay thông tin gửi email.

## Những việc còn để mở

- Nhóm muốn giữ cả bán vé tại quầy và soát vé. Chưa chốt Admin sẽ làm các việc này ngay trong bản đầu hay để sang đợt sau. Nhóm không thêm vai trò Nhân viên. Nếu có bán tại quầy, quầy và web sẽ dùng chung kho ghế và mã giảm giá.
- Nhóm chưa chốt phạm vi báo cáo chi tiết, việc gửi vé qua email hay việc có vai trò quản lý riêng cho từng rạp.
- Nhóm cũng chưa chốt liệu màn hình quản lý mẫu email có ghi thay đổi ngược lên GitHub hay không.
