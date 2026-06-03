import { ShieldCheck, Flame, Layers, Clock, TrendingUp, Sparkles } from "lucide-react";

interface HeroProps {
  onSavingsClick?: () => void;
  onWantedTabClick?: () => void;
  onQuickSellClick?: () => void;
  onVerifiedClick?: () => void;
}

export default function Hero({ onSavingsClick, onWantedTabClick, onQuickSellClick, onVerifiedClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-white py-10 sm:py-14 sm:px-6 lg:px-8 border-b border-gray-100">
      
      {/* Decorative gradient blur elements */}
      <div className="absolute top-0 left-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 -z-10 h-60 w-60 rounded-full bg-pink-100/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 text-center">
        
        {/* Intro Badge */}
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
          <span>Hệ thống Định giá và Thẩm định Thẻ Sinh viên bằng Trí tuệ Nhân tạo AI</span>
        </div>

        {/* Title */}
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Giải quyết gánh nặng tài chính với <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">Chợ Đồ Cũ Sinh Viên</span>
        </h2>
        
        {/* Brief statement summarizing frustrations and values */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
          Môi trường giao dịch an toàn, minh bạch, được xây dựng dành riêng cho sinh viên Việt Nam. 
          Giành lại ngân sách sinh hoạt, tránh bẫy lừa đảo mua phải đồ rách hỏng nhờ quy trình <strong>Định giá AI thông minh</strong> và hệ thống <strong>Xác thực Thẻ sinh viên bảo mật</strong>.
        </p>

        {/* Target metrics grid as requested in 2.3 of spec */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Metric 1 */}
          <button
            onClick={onSavingsClick}
            className="flex flex-col items-center justify-between rounded-2xl border border-indigo-100/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm hover:border-indigo-300 hover:bg-white transition-all cursor-pointer text-center"
            title="Nhấn để lọc các tin giảm sâu >20%"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div className="mt-4">
              <p className="text-2xl font-black text-gray-950 sm:text-3xl">🔥 Giảm &gt;20%</p>
              <h3 className="mt-1 text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">Tiết Kiệm</h3>
              <p className="mt-2 text-xs text-gray-500">Giảm tối đa chi phí mua mới máy tính, sách giáo trình, quạt điện phòng trọ. Nhấn để tìm!</p>
            </div>
          </button>

          {/* Metric 2 */}
          <button
            onClick={onWantedTabClick}
            className="flex flex-col items-center justify-between rounded-2xl border border-indigo-100/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm hover:border-indigo-300 hover:bg-white transition-all cursor-pointer text-center"
            title="Nhấn để xem tin gom mua và gom hàng của các sinh viên khác"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Clock className="h-5 w-5" />
            </div>
            <div className="mt-4">
              <p className="text-2xl font-black text-gray-950 sm:text-3xl">👥 Tìm Đồ Mua</p>
              <h3 className="mt-1 text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">Bản Tin Gom</h3>
              <p className="mt-2 text-xs text-gray-500">Nhu cầu gom đồ học tập, giáo trình, tìm phòng ở chung khớp nhanh &lt; 3 ngày. Nhấn xem ngay!</p>
            </div>
          </button>

          {/* Metric 3 */}
          <button
            onClick={onQuickSellClick}
            className="flex flex-col items-center justify-between rounded-2xl border border-indigo-100/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm hover:border-indigo-300 hover:bg-white transition-all cursor-pointer text-center"
            title="Nhấn để lọc nhanh danh mục Sách & Giáo trình học tập"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Flame className="h-5 w-5" />
            </div>
            <div className="mt-4">
              <p className="text-2xl font-black text-gray-950 sm:text-3xl">📚 Sách Giáo Trình</p>
              <h3 className="mt-1 text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">Thanh lý nhanh</h3>
              <p className="mt-2 text-xs text-gray-500">Giáo án, sách đề cương, đồ học thuật bán nhanh và rẻ cho lứa em khóa dưới. Nhấn xem ngay!</p>
            </div>
          </button>

          {/* Metric 4 */}
          <button
            onClick={onVerifiedClick}
            className="flex flex-col items-center justify-between rounded-2xl border border-emerald-100/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm hover:border-emerald-300 hover:bg-white transition-all cursor-pointer text-center"
            title="Nhấn để lọc tin rao của người dùng đã xác minh"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="mt-4">
              <p className="text-2xl font-black text-gray-950 sm:text-3xl">🛡️ 100%</p>
              <h3 className="mt-1 text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">Xác thực Thẻ</h3>
              <p className="mt-2 text-xs text-gray-500">Giảm thiểu hoàn toàn nguy cơ lừa đảo nhờ kiểm tra mã SV và email trường. Nhấn để tìm!</p>
            </div>
          </button>

        </div>

      </div>
    </div>
  );
}
