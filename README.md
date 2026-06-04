# 🛒 UNI-SHARE - Chợ Đồ Cũ & Bản Tin Gom Mua Sinh Viên

Nền tảng Full-stack hiện đại hỗ trợ sinh viên trao đổi giáo trình, thanh lý đồ phòng trọ, thiết bị công nghệ cũ và đăng tin tìm bạn trọ / gom mua chung giá rẻ ngay trong khuôn viên trường học học đường.

---

## 🚀 Tính Năng Chính
- **Chợ Đồ Cũ Đa Dạng (Marketplace):** Xem và thanh lý giáo trình đại cương, điện tử, bàn ghế, quạt máy...
- **Bộ Lọc Siêu Thông Minh:** Tìm kiếm thông minh tiếng Việt không dấu tự động chuẩn hóa; Lọc sản phẩm người bán uy tín đã xác thực thẻ sinh viên; Lọc giảm giá sâu >20%.
- **Bản Tin Gom Mua (Wanted Board):** Tìm đồ mua học tập, tìm người ghép nhóm trọ cực kỳ đơn giản và nhanh chóng.
- **Trò Chuyện Trực Tuyến (Live Chat):** Trao đổi thương thảo giá cả tức thì, đặt lịch hẹn trực tiếp không rủi ro bảo mật.
- **Tích Hợp Trí Tuệ Nhân Tạo (Gemini AI Companion):** Trợ lý thông minh tự động gợi ý giá thị trường, độ phù hợp của món hàng với lối sống sinh viên và gắn thẻ đề xuất bổ trợ.
- **Tìm Kiếm Bằng Hình Ảnh (AI Smart Lens):** Đóng vai trò là ống dẫn thông minh giúp sinh viên chụp ảnh một món đồ, hệ thống sẽ tự nhận diện bóc tách từ khóa rà soát và lọc sản phẩm chuẩn xác ngay lập tức.
- **Smart Gom Mua (Co-Buy Hub):** Gom sỉ sinh viên cùng chung sở thích, cùng sắm sửa sỉ đại lý giúp giảm gánh nặng hóa đơn lên đến 40% có kèm tracking thanh tiến độ hấp dẫn.
- **AI Ghép Nối Nhu Cầu (AI Tinder Matchmaking):** Trải nghiệm "quẹt thẻ" Tinder để rà soát sự đồng điệu giữa nhu cầu tìm đồ mua và các bài đăng có sẵn từ sinh viên gần bên trường, tự động đàm phán gán chat trực tiếp và cấp Coupon 20k.

---

## 🛠️ Cấu Trúc Dự Án (Folder Structure)

Như sơ đồ thiết kế dự án:
```
project-name/
├── docs/
│   ├── SPEC.md          # Đặc tả sản phẩm, câu chuyện người dùng & tiêu chí nghiệm thu (AC)
│   ├── ARCHITECTURE.md  # Sơ đồ tổng quan luồng đi, kiến trúc thiết kế & quyết định kỹ thuật (ADR)
│   └── CHANGELOG.md     # Nhật ký ghi nhận tiến trình cải tiến tính năng theo sprint
├── src/
│   ├── components/      # Các thành phần giao diện chuyên biệt (Header, Marketplace, Chat, Modals)
│   ├── types.ts         # Khai báo kiểu dữ liệu dùng chung toàn hệ thống
│   ├── App.tsx          # Trình điều phối trạng thái hiển thị
│   └── main.tsx         # Điểm khởi tạo ứng dụng React
├── tests/
│   └── marketplace.test.ts # Các tập tin viết kịch bản kiểm thử logic hệ thống
├── .env.example         # Định nghĩa các biến môi trường mẫu (KHÔNG chứa mã bí mật thật)
├── server.ts            # Server Express làm nhiệm vụ API proxy, tích hợp an toàn Gemini AI
└── README.md            # Tài liệu hướng dẫn sử dụng và khởi động dự án này
```

---

## 💻 Hướng Dẫn Cấu Hình & Cài Đặt (Setup & Run Guide)

### 1. Cài đặt các gói phụ thuộc (Dependencies)
```bash
npm install
```

### 2. Thiết lập Biến Môi trường (Environment Variables)
Sao chép tập tin biến môi trường mẫu ra tập tin chính thức:
```bash
cp .env.example .env
```
Mở `.env` và điền khóa bí mật của bạn:
- `GEMINI_API_KEY`: Mã API khóa của Google AI Studio để hệ thống phân tích giá vật dụng đăng lên.

### 3. Chạy môi trường Phát triển (Development Mode)
```bash
npm run dev
```
Giao diện dev server sẽ chạy tải mượt mà tại cổng: **`http://localhost:3000`**

### 4. Biên dịch Dự án (Build & Production Mode)
Biên dịch cả Frontend SPA và Backend Express Server thành mã tối ưu:
```bash
npm run build
```
Khởi động máy chủ dưới chế độ Vận hành sản xuất ổn định:
```bash
npm run start
```

---

## 🛡️ Đảm Bảo Chất Lượng (Quality Assurance)
Chạy linter để rà soát lỗi cú pháp mã nguồn nhanh:
```bash
npm run lint
```
