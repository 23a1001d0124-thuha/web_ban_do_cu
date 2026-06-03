# PROJECT SPECIFICATION (SPEC.md)

Chào mừng bạn đến với tài liệu đặc tả dự án **Chợ Đồ Cũ Sinh Viên (UNI-SHARE) - Nền tảng trao đổi và gom mua đồ nội bộ trường học**.

---

## 1. Tầm nhìn dự án (Project Vision)
Dự án nhằm giải quyết nhu cầu thanh lý và tìm kiếm đồ cũ, sách giáo trình, thiết bị công nghệ và đồ dùng phòng trọ giữa các sinh viên trong cùng một trường Đại học hoặc khu vực lân cận. Dự án mang tính kinh tế, trực tiếp, bảo mật và thân thiện với đời sống sinh viên.

---

## 2. Các tính năng cốt lõi (Core Features)

### A. Chợ đồ cũ sinh viên (Product Marketplace)
- **Danh mục sản phẩm:** Phân loại rõ ràng thành *Sách & Giáo trình*, *Thiết bị công nghệ*, *Đồ dùng phòng trọ*, *Đồ dùng cá nhân khác*.
- **Hệ thống lọc thông minh:** 
  - Lọc theo danh mục.
  - Lọc độ mới (Mới 100%, Lướt 99%, Còn tốt 85-95%, Đã qua sử dụng).
  - Lọc đồ giảm giá sâu (>20%).
  - Lọc sản phẩm từ người bán đã xác thực là Sinh viên (Đạt điểm tin cậy cao).
- **Bộ máy tìm kiếm thông minh:** Tìm kiếm không dấu tiếng Việt linh hoạt (Fuzzy search), khớp chính xác tiêu đề, nội dung mô tả hoặc nhãn AI gán cho sản phẩm.

### B. Robot phân tích giá và độ phù hợp (AI Assistant Evaluation)
- Mỗi sản phẩm khi cấu hình hoặc đăng bán sẽ được phân tích tự động:
  - So sánh giá bán với giá thị trường gốc để đưa ra tư vấn.
  - Chấm điểm độ phù hợp học đường (School Suitability Score).
  - Tự động gợi ý thẻ học tập (AI tags) giúp tăng khả năng tìm thấy.

### C. Bản tin Gom mua & Ở ghép (Wanted / Group-Buy Board)
- Nơi sinh viên đăng tin tìm bạn ở ghép phòng trọ, đặt chung đồ dùng giá rẻ học tập hoặc tìm mua gấp giáo trình cụ thể để kịp ôn thi.

### D. Xác thực thẻ sinh viên (Student ID Verification)
- Cho phép sinh viên tải ảnh thẻ sinh viên hoặc nhập mã số sinh viên kèm tên trường để nhận dấu tích xanh lá "Người bán uy tín", xây dựng cộng đồng mua bán an toàn không lừa đảo.

### E. Trực tiếp trò chuyện đàm phán (Chat Live Workspace)
- Trò chuyện trực tuyến tức thời để thỏa thuận giá cả, trao đổi địa điểm giao dịch ngay trong khuôn viên trường học mà không cần lộ thông tin cá nhân hay số điện thoại.

---

## 3. Câu chuyện người dùng (User Stories) & Tiêu chí nghiệm thu (Acceptance Criteria)

### **User Story 1: Tìm kiếm tài liệu học tập dễ dàng**
*Là một sinh viên năm nhất vừa nhập học,*  
*Tôi muốn tìm mua sách giáo trình Triết học cũ với giá rẻ nhất và gần trường,*  
*Để tôi có thể học tập và kịp tiến độ thi cử mà không tốn kém quá nhiều chi phí mua sách mới.*

* **Tiêu chí nghiệm thu (AC):**
  - Tìm kiếm cụm từ `"triet hoc"` hoặc `"triết học"` đều ra chung một kết quả chuẩn xác nhờ bộ lọc tách dấu tiếng Việt.
  - Sách giáo trình hiển thị rõ giá gốc kèm giá thanh lý và có gắn nhãn đánh giá độ uy tín từ AI.
  - Có nút liên hệ trò chuyện trực tiếp để hẹn gặp lấy sách ngay tại giảng đường.

### **User Story 2: Đăng bán đồ nội thất phòng trọ khi chuyển đi**
*Là một sinh viên sắp ra trường dọn phòng,*  
*Tôi muốn đăng thanh lý nhanh tủ lạnh mini và quạt máy,*  
*Để thu hồi một chút vốn và gọn nhẹ hành lý chuyển đồ.*

* **Tiêu chí nghiệm thu (AC):**
  - Form đăng tin nhận ảnh, mô tả, độ mới, và gợi ý giá thanh lý.
  - Sản phẩm ngay lập tức xuất hiện trên giao diện Marketplace mà không bị lag.

### **User Story 3: Tìm bạn ở ghép giảm bớt gánh nặng tiền trọ**
*Là một sinh viên trọ xa nhà ở khu vực Bách Khoa,*  
*Tôi muốn đăng tin gom phòng ở ghép trong kỳ học mới,*  
*Để san sẻ chi phí tiền phòng và tìm được người bạn cùng chí hướng học tập.*

* **Tiêu chí nghiệm thu (AC):**
  - Người dùng có thể nhấn vào "Bản Tin Gom" để xem các tin đăng gom.
  - Có đầy đủ thông tin mô tả nhu cầu và nút "Nhắn tin thương lượng" trực tiếp.
