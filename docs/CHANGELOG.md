# PROJECT CHANGELOG (CHANGELOG.md)

Nhật ký ghi nhận lịch sử thay đổi dự án và hoàn thiện năng lực ứng dụng qua các Sprint.

---

## [Sprint 3] - 2026-06-03 (Sprint Hiện tại)
### Thêm mới (Added)
- Bổ sung dữ liệu mô phỏng lớn gồm 14+ sản phẩm thanh lý quốc dân đa dạng (Sony headphones, tủ lạnh Aqua, máy sấy tóc Panasonic, giáo trình Triết học/Kinh tế chính trị, Pebble mouse, quạt tích điện, bàn gấp gỗ thông, sách cày đề thi Cambridge IELTS, đèn học chống cận Rạng Đông).
- Thiết kế thanh bộ lọc nâng cao **Active Search & Filter Banner** hiển thị chính xác mọi tiêu chí đang chọn cùng nút "Hủy lọc" (Clear filter) nhanh chóng cho người dùng.
- Thêm phím "Trở về Chợ" và cải tiến UI trên nút tắt giúp thanh điều hướng luôn mượt mà.
- **Tính năng tìm kiếm bằng hình ảnh (AI Smart Lens Visual Search):** Giới thiệu nút quét Camera ngay trên thanh công cụ Header, cho phép tải lên hoặc nhấp nhanh file ảnh giả lập. Tích hợp thanh quét laser và phần trăm tin cậy tăng dần, tự phân tích bóc tách từ khóa bằng Gemini để tự động điền vào thanh tìm kiếm.
- **Tính năng Smart Gom Mua (Co-Buy Groups):** Xây dựng trạm gom sỉ tiết kiệm tối đa cho sinh viên mua chung giáo trình hoặc đồ dùng phòng ở. Có thanh tiến độ đồng bộ, nút tham gia bảo mật và bắn coupon phần thưởng tự phát khi hoàn tất mục tiêu.
- **Tính năng AI Ghép Nối Nhu Cầu (AI Tinder Matching):** Thiết kế giao diện quẹt thẻ đối chiếu 2 chiều thời gian thực giữa người dùng cần mua (Wanted) và bài đăng chào bán (Products). Trình bày điểm số % trùng khớp và phân tích chuyên gia sắc sảo từ AI, hỗ trợ trực tiếp liên kết Live Chat và cấp mã giảm giá 20k.

### Cải tiến (Improved)
- Tối ưu hóa chức năng tìm kiếm nâng cao: Phát triển bộ lọc tách và khử toàn bộ dấu tiếng Việt (`normalize("NFD")`) ở cả đầu Frontend và Backend giúp sinh viên tìm kiếm không bị lỗi kể cả khi gõ không dấu (`triet hoc`, `ban hoc`, `dien thoai`, `quat`).
- Gắn hành động click từ các thẻ giới thiệu nổi bật (Hero Banner metrics) để chuyển đổi nhanh sang các danh mục mục tiêu (Sách giáo trình, Bản tin gom mua, Người bán uy tín,...).

---

## [Sprint 2] - 2026-05-20
### Thêm mới (Added)
- Tích hợp mô-đun Trò chuyện thương lượng mua bán thời gian thực trực tuyến giữa sinh viên mua và sinh viên bán hàng.
- Bổ sung form khai báo thông tin ảnh sinh viên chụp cùng mã thẻ sinh viên nhằm kích hoạt tính năng **Đã Xác Thực Thẻ Sinh Viên - Thẻ Uy Tín**.
- Tích hợp dịch vụ Gemini AI trợ lý đằng sau máy chủ hỗ trợ chấm điểm mức độ thân thiện và đề xuất tầm giá tương xứng thích hợp.

---

## [Sprint 1] - 2026-05-02
### Thêm mới (Added)
- Khởi tạo khung xương ứng dụng bằng React, Vite, TSX Express.
- Khóa toàn bộ định hướng cấu hình CSS Utility Tailwind 4 cùng bộ bảng màu hiện đại.
- Thực hiện thiết kế cấu trúc UI Chợ Đồ Cũ Sinh Viên cơ bản.
