# Sổ thu chi cá nhân – Final Project
Họ tên: Ngô Gia Kiệt  –  Lớp: ...
## Chức năng
### Giai đoạn 1 – Giao diện và khung JavaScript
- Giao diện gồm 4 khu vực: Thêm giao dịch, Danh sách giao dịch, Tổng quan, Chi tiêu theo danh mục.
- Tách mã thành 3 file (`utils.js`, `models.js`, `app.js`), nạp bằng `defer`.
- Có hằng số dùng chung và hàm định dạng tiền, ngày, tháng.
### Giai đoạn 2 – Các lớp giao dịch
- Lớp `Transaction` và hai lớp con `Income`, `Expense` (kế thừa, đa hình).
- Khoản thu có số tiền dương, khoản chi có số tiền âm khi tính số dư và hiển thị.
### Giai đoạn 3 – Ví tiền và thêm giao dịch
- Thêm khoản thu / khoản chi với nội dung, số tiền, danh mục, ngày.
- Kiểm tra dữ liệu nhập và không cho chi quá số dư.
- Lớp `Wallet` bao gói danh sách giao dịch bằng thuộc tính riêng tư `#`.
- Hiển thị tổng thu, tổng chi, số dư; nạp sẵn 9 giao dịch mẫu.
### Giai đoạn 5 – Thống kê và biểu đồ
- Hiển thị chi tiêu theo tháng đang chọn (hoặc mọi tháng) và danh mục chi nhiều nhất.
- Vẽ biểu đồ cột chi tiêu theo danh mục bằng Canvas, cột cao nhất tô màu cam.