import React, { useState } from "react";
import { WantedItem, CategoryType } from "../types";
import { MessageSquare, Plus, Check, GraduationCap, Clock, AlertTriangle, Sparkles, Tag } from "lucide-react";

interface WantedItemsFeedProps {
  wantedItems: WantedItem[];
  onPostWanted: (newWanted: any) => void;
  onOfferItem: (wanted: WantedItem) => void;
  currentUser: {
    id: string;
    name: string;
    isVerifiedStudent: boolean;
  };
}

export default function WantedItemsFeed({
  wantedItems,
  onPostWanted,
  onOfferItem,
  currentUser
}: WantedItemsFeedProps) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budgetMin, setBudgetMin] = useState<number>(0);
  const [budgetMax, setBudgetMax] = useState<number>(0);
  const [category, setCategory] = useState<CategoryType>("educational");
  const [errorText, setErrorText] = useState("");

  const formatPrice = (num: number) => {
    return num.toLocaleString("vi-VN") + " đ";
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "technology": return "Laptop & Đồ điện tử";
      case "educational": return "Giáo trình & Sách học";
      case "household": return "Đồ gia dụng phòng trọ";
      case "transport": return "Phương tiện đi học (Xe đạp/xe máy)";
      default: return "Đồ đạc khác";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || budgetMax <= 0) {
      setErrorText("Vui lòng điền tiêu đề tin tìm kiếm và ngân sách tối đa mong muốn.");
      return;
    }
    setErrorText("");

    const payload = {
      title,
      description: description || "Mình là sinh viên cần tìm đồ này giá sinh viên còn dùng tốt.",
      budgetMin: budgetMin || 0,
      budgetMax,
      category,
      studentId: currentUser.id,
      studentName: currentUser.name,
      isVerifiedStudent: currentUser.isVerifiedStudent
    };

    try {
      const response = await fetch("/api/wanted", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const createdWanted = await response.json();
        onPostWanted(createdWanted);
        setTitle("");
        setDescription("");
        setBudgetMin(0);
        setBudgetMax(0);
        setShowForm(false);
      } else {
        setErrorText("Đăng tin tìm đồ thất bại. Vui lòng kết nối lại.");
      }
    } catch (e) {
      console.error(e);
      setErrorText("Gặp lỗi đường truyền hệ thống.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl py-6 px-4">
      
      {/* Feed heading with actions */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-indigo-600" />
            Nhu cầu Sinh viên đang tìm mua &ldquo;Góc Tìm Đồ&rdquo;
          </h2>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Bạn có đồ cũ không dùng tới? Xem danh sách sinh viên dưới đây đang cần tìm mua và bán trực tiếp cho họ để giải phóng phòng trọ trong vòng 3 ngày!
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all cursor-pointer select-none"
        >
          <Plus className="h-4 w-4" />
          <span>{showForm ? "Đóng form" : "Đăng nhu cầu tìm đồ"}</span>
        </button>
      </div>

      {/* Wanted Post Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-indigo-100 bg-indigo-50/20 p-5 space-y-4 animate-in fade-in slide-in-from-top-3 duration-250">
          
          <h3 className="text-sm font-black text-indigo-900 uppercase tracking-wide">Đăng tin tìm đồ mua (Khớp lệnh nhanh trong trường)</h3>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            {/* Title */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">Bạn cần tìm mua món đồ gì? *</label>
              <input
                id="wanted-form-title"
                type="text"
                required
                maxLength={80}
                placeholder="Ví dụ: Cần mua lại xe đạp mini hoặc xe đạp điện để đi học gấp..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">Mô tả chi tiết mong muốn (thương hiệu, khu vực nhận hàng...)</label>
              <textarea
                id="wanted-form-desc"
                rows={2}
                placeholder="Ví dụ: Mình ở Ký túc xá Bách Khoa, cần tìm sách Toán cao cấp 1 và đại số bản cũ học kỳ trước, sách vẽ bậy chút cũng được..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Budget Min */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">Giá tối thiểu sàn sẵn sàng chi (đ)</label>
              <input
                id="wanted-form-budget-min"
                type="number"
                placeholder="Ngân sách thấp nhất (0 nếu không quan trọng)"
                value={budgetMin || ""}
                onChange={(e) => setBudgetMin(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500"
              />
            </div>

            {/* Budget Max */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">Giá tối đa trần có thể chi (đ) *</label>
              <input
                id="wanted-form-budget-max"
                type="number"
                required
                placeholder="Ngân sách tối đa bạn sinh viên chi trả nổi"
                value={budgetMax || ""}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500"
              />
            </div>

            {/* Phân loại */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">Nhóm phân loại đồ dùng</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-950 focus:border-indigo-500"
              >
                <option value="educational">Giáo trình & Sách học lý</option>
                <option value="technology">Laptop & Công nghệ</option>
                <option value="household">Đồ phòng trọ / Gia dụng</option>
                <option value="transport">Xe cộ / Xe đạp đi học</option>
                <option value="other">Thiết bị khác</option>
              </select>
            </div>

          </div>

          {errorText && (
            <div className="flex items-center gap-2 rounded-xl bg-orange-100 p-2 text-xs text-orange-850">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <span>{errorText}</span>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              id="wanted-form-submit-btn"
              className="rounded-xl bg-indigo-600 px-5 py-1.5 text-xs font-black text-white hover:bg-indigo-700 shadow-sm"
            >
              Đăng lên bảng tin
            </button>
          </div>

        </form>
      )}

      {/* Wanted items listings */}
      <div className="space-y-4">
        {wantedItems.length > 0 ? (
          wantedItems.map((wanted) => (
            <div
              key={wanted.id}
              className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:border-indigo-200 hover:shadow-xs transition-all duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-2 flex-1">
                  
                  {/* Metadata and Badge indicator */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider font-mono">
                      {getCategoryLabel(wanted.category)}
                    </span>
                    <span className="text-[11px] text-gray-550 flex items-center gap-1 font-semibold">
                      Đăng bởi: <strong>{wanted.studentName}</strong>
                      {wanted.isVerifiedStudent && (
                        <Check className="h-3 w-3 bg-emerald-500 rounded-full text-white p-0.5" title="SV Bách khoa/Tài chính đã xác thực" />
                      )}
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 font-mono">
                      <Clock className="h-3 w-3" />
                      {new Date(wanted.createdAt).toLocaleDateString("vi-VN")}
                    </span>
                  </div>

                  {/* Title of need */}
                  <h4 className="text-base font-black text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {wanted.title}
                  </h4>

                  {/* Description details */}
                  <p className="text-xs text-gray-650 leading-relaxed max-w-2xl">
                    {wanted.description}
                  </p>
                </div>

                {/* Budget visual */}
                <div className="flex flex-col sm:items-end justify-between self-stretch mt-1.5 sm:mt-0 min-w-[150px]">
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-1.5 text-center">
                    <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-emerald-500">Ngân sách sẵn có:</span>
                    <p className="text-sm font-black text-emerald-700 font-mono">
                      {wanted.budgetMin > 0 ? `${formatPrice(wanted.budgetMin)} - ` : ""}
                      {formatPrice(wanted.budgetMax)}
                    </p>
                  </div>

                  {/* Button action: Let's offer a trade product from items! */}
                  <button
                    onClick={() => onOfferItem(wanted)}
                    className="mt-3 w-full sm:w-auto flex items-center justify-center gap-1 rounded-xl bg-gray-900 hover:bg-gray-950 px-3 py-2 text-[11px] font-bold text-white transition-all focus:outline-none"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Tôi có món này!</span>
                  </button>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">
            Không có tin tìm đồ nào đang treo.
          </div>
        )}
      </div>

    </div>
  );
}
