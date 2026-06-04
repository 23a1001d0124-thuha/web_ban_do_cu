import { ShieldCheck, Search, MessageSquare, Plus, GraduationCap, Coins, ShoppingCart, Camera } from "lucide-react";
import { UserProfile } from "../types";

interface HeaderProps {
  currentUser: UserProfile;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  onOpenPostModal: () => void;
  onOpenVerifyModal: () => void;
  onOpenChatList: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  chatsCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCameraModal?: () => void;
}

export default function Header({
  currentUser,
  searchTerm,
  setSearchTerm,
  onOpenPostModal,
  onOpenVerifyModal,
  onOpenChatList,
  activeTab,
  setActiveTab,
  chatsCount,
  cartCount,
  onOpenCart,
  onOpenCameraModal
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("products")}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white shadow-md shadow-indigo-100">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
              Chợ Cũ <span className="text-indigo-600">Sinh Viên</span>
            </h1>
            <p className="hidden text-xs text-gray-500 sm:block font-mono">Xác thực • Tiết kiệm • Tin cậy</p>
          </div>
        </div>

        {/* Central Search Bar (only shown when in Marketplace browse tab) */}
        <div className="hidden max-w-md flex-1 px-8 md:block animate-fade-in">
          {activeTab === "products" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Smooth scroll to advanced filters / products
                const el = document.getElementById("advanced-filter-header");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  id="header-search-input"
                  type="text"
                  placeholder="Tìm giáo trình, laptop, quạt, bàn học..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-2 pl-10 pr-16 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-2">
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="text-gray-400 hover:text-gray-700 transition-all cursor-pointer font-bold text-sm px-1 animate-fade-in"
                      title="Xóa tìm kiếm"
                    >
                      ×
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenCameraModal}
                    className="text-gray-400 hover:text-indigo-600 transition-colors cursor-pointer p-1"
                    title="Tìm kiếm bằng hình ảnh (AI)"
                  >
                    <Camera className="h-5 w-5 text-indigo-500 hover:scale-115 transition-transform" />
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-black text-white hover:text-white transition-all cursor-pointer shadow-md shadow-indigo-100 flex items-center justify-center gap-1 h-[38px] active:scale-95"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Tìm kiếm</span>
              </button>
            </form>
          )}
        </div>

        {/* Action Items */}
        <div className="flex items-center gap-3">
          
          {/* Navigation Tabs */}
          <nav className="mr-2 hidden space-x-1 lg:flex bg-gray-100 p-1 rounded-xl">
            <button
              id="tab-btn-marketplace"
              onClick={() => setActiveTab("products")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === "products"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Chợ Đồ Cũ
            </button>
            <button
              id="tab-btn-wanted"
              onClick={() => setActiveTab("wanted")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === "wanted"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Góc Tìm Đồ (Cần Mua)
            </button>
          </nav>

          {/* Student Verify Banner */}
          <button
            id="header-verify-account-btn"
            onClick={onOpenVerifyModal}
            className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium border transition-all ${
              currentUser.isVerifiedStudent
                ? "bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
                : "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span className="hidden sm:inline">
              {currentUser.isVerifiedStudent ? "Đăng ký bởi SV Đã Xác Minh" : "Chưa xác minh SV"}
            </span>
            <span className="sm:hidden">
              {currentUser.isVerifiedStudent ? "Verified" : "Xác thực"}
            </span>
          </button>

          {/* Shopping Cart Button */}
          <button
            id="header-cart-btn"
            onClick={onOpenCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 border border-gray-100 text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
            title="Giỏ hàng của bạn"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-black text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Chats Toggle Button */}
          <button
            id="header-messages-btn"
            onClick={onOpenChatList}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 border border-gray-100 text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
            title="Trò chuyện mua bán"
          >
            <MessageSquare className="h-5 w-5" />
            {chatsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ring-2 ring-white">
                {chatsCount}
              </span>
            )}
          </button>

          {/* Post item button */}
          <button
            id="header-post-item-btn"
            onClick={onOpenPostModal}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Đăng thanh lý</span>
          </button>

          {/* User profile dropdown avatar */}
          <div className="flex items-center gap-2 border-l border-gray-150 pl-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-8 w-8 rounded-xl object-cover ring-2 ring-indigo-50"
              referrerPolicy="no-referrer"
            />
            <div className="hidden text-left xl:block">
              <div className="text-xs font-semibold text-gray-900 flex items-center gap-1">
                {currentUser.name}
              </div>
              <p className="text-[10px] text-gray-500 font-mono">
                {currentUser.studentInfo?.university || "Khách vãng lai"}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Sub-Search and tabs */}
      <div className="border-t border-gray-100 p-3 md:hidden bg-white/70">
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex-1 rounded-xl py-2 text-center text-xs font-semibold ${
              activeTab === "products" ? "bg-indigo-50 text-indigo-700" : "bg-gray-50 text-gray-600"
            }`}
          >
            Chợ Đồ Cũ
          </button>
          <button
            onClick={() => setActiveTab("wanted")}
            className={`flex-1 rounded-xl py-2 text-center text-xs font-semibold ${
              activeTab === "wanted" ? "bg-indigo-50 text-indigo-700" : "bg-gray-50 text-gray-600"
            }`}
          >
            Góc Tìm Đồ (Cần Mua)
          </button>
        </div>
        
        {activeTab === "products" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const el = document.getElementById("advanced-filter-header");
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                id="header-mobile-search-input"
                type="text"
                placeholder="Bạn cần tìm laptop, đồ phòng trọ, sách..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-14 text-xs font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 gap-2">
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="text-gray-400 hover:text-gray-700 transition-all cursor-pointer font-bold px-1"
                    title="Xóa"
                  >
                    ×
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenCameraModal}
                  className="text-gray-400 hover:text-indigo-500 transition-colors cursor-pointer p-0.5"
                  title="Tìm kiếm bằng hình ảnh (AI)"
                >
                  <Camera className="h-4.5 w-4.5 text-indigo-500" />
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3 py-2 text-xs font-black text-white active:scale-95 transition-all text-center flex items-center justify-center cursor-pointer"
            >
              Tìm
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
