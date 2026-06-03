import React, { useState } from "react";
import { X, Sparkles, AlertTriangle, Check, ShieldAlert, Image, ArrowRight } from "lucide-react";
import { Item, CategoryType, ConditionType, AiEvaluation } from "../types";

interface PostItemModalProps {
  onClose: () => void;
  onPostCreated: (newItem: any) => void;
  onPostUpdated?: (updatedItem: any) => void;
  currentUser: {
    id: string;
    name: string;
    avatar: string;
    isVerifiedStudent: boolean;
  };
  editingItem?: Item | null;
}

export default function PostItemModal({ onClose, onPostCreated, onPostUpdated, currentUser, editingItem }: PostItemModalProps) {
  const [title, setTitle] = useState(editingItem ? editingItem.title : "");
  const [description, setDescription] = useState(editingItem ? editingItem.description : "");
  const [price, setPrice] = useState<number>(editingItem ? editingItem.price : 0);
  const [originalPrice, setOriginalPrice] = useState<number>(editingItem ? editingItem.originalPrice : 0);
  const [category, setCategory] = useState<CategoryType>(editingItem ? editingItem.category : "technology");
  const [condition, setCondition] = useState<ConditionType>(editingItem ? editingItem.condition : "good");
  const [image, setImage] = useState(editingItem ? editingItem.image : "");
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AiEvaluation | null>(editingItem && editingItem.aiEvaluation ? editingItem.aiEvaluation : null);
  const [errorText, setErrorText] = useState("");

  // Preset sample image URLs based on category so that students don't have to upload hard assets
  const categoryImages: Record<CategoryType, string[]> = {
    technology: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=60", // laptop dell
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=60", // macbook screen
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60", // phone
    ],
    educational: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60", // textbooks
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=60", // book library
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&auto=format&fit=crop&q=60", // open studies
    ],
    household: [
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=60", // kettle
      "https://images.unsplash.com/photo-1618941743120-e41c42f026a7?w=600&auto=format&fit=crop&q=60", // desk fan
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=60", // kitchen utensils
    ],
    transport: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&auto=format&fit=crop&q=60", // bicycle
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&auto=format&fit=crop&q=60", // helmet moto
    ],
    other: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60", // casual watch
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60", // headphones
    ]
  };

  // Set default image based on selected category
  const selectRandomImageForCategory = (cat: CategoryType) => {
    const pool = categoryImages[cat];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setImage(picked);
  };

  // Trigger AI pricing and safe tags advisor
  const handleAiAudit = async () => {
    if (!title || price <= 0) {
      setErrorText("Vui lòng điền tiêu đề và giá bán để chạy Thẩm định AI.");
      return;
    }
    setErrorText("");
    setIsAuditing(true);
    setAuditResult(null);

    try {
      const response = await fetch("/api/items/ai-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || "Thanh lý đồ dùng sinh viên cũ giá rẻ học tập tốt.",
          price,
          originalPrice,
          category,
          condition
        })
      });

      if (!response.ok) {
        throw new Error("Lỗi API Audit");
      }

      const data = await response.json();
      setAuditResult(data);
    } catch (e) {
      console.error(e);
      setErrorText("Không thể kết nối đến Trợ lý AI lúc này. Vui lòng thử lại.");
    } finally {
      setIsAuditing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || price <= 0) {
      setErrorText("Vui lòng nhập tiêu đề sản phẩm và giá hợp lệ.");
      return;
    }

    // fallback image if not set
    let finalImg = image;
    if (!finalImg) {
      const pool = categoryImages[category];
      finalImg = pool[0];
    }

    const payload = {
      title,
      description,
      price,
      originalPrice,
      category,
      condition,
      image: finalImg,
      creatorId: editingItem ? editingItem.creatorId : currentUser.id,
      creatorName: editingItem ? editingItem.creatorName : `${currentUser.name}${currentUser.isVerifiedStudent ? " (Đã Xác Minh)" : ""}`,
      creatorAvatar: editingItem ? editingItem.creatorAvatar : currentUser.avatar,
      isVerifiedCreator: editingItem ? editingItem.isVerifiedCreator : currentUser.isVerifiedStudent,
      aiEvaluation: auditResult
    };

    try {
      if (editingItem) {
        // EDIT MODE: PUT request
        const response = await fetch(`/api/items/${editingItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const itemUpdated = await response.json();
          if (onPostUpdated) {
            onPostUpdated(itemUpdated);
          }
          onClose();
        } else {
          setErrorText("Cập nhật sản phẩm thất bại. Hãy thử lại.");
        }
      } else {
        // CREATE MODE: POST request
        const response = await fetch("/api/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const itemCreated = await response.json();
          onPostCreated(itemCreated);
          onClose();
        } else {
          setErrorText("Thêm sản phẩm thất bại. Hãy thử lại.");
        }
      }
    } catch (err) {
      console.error(err);
      setErrorText("Có lỗi hệ thống xảy ra.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header decoration */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600 animate-pulse" />
            <h2 className="text-lg font-black text-gray-900">
              {editingItem ? "Chỉnh sửa tin thanh lý đồ Sinh Viên" : "Đăng tin Thanh Lý Đồ Sinh Viên"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1 rounded-xl border border-gray-200 px-2.5 py-1.5 text-[10px] font-extrabold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all cursor-pointer"
            title="Quay lại chợ tìm đồ"
          >
            <X className="h-3.5 w-3.5" />
            <span>Trở về</span>
          </button>
        </div>

        {/* Scrollable form body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 max-h-[80vh] space-y-4">
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            
            {/* Title input */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Tiêu đề tin đăng *</label>
              <input
                id="post-title"
                type="text"
                required
                maxLength={70}
                placeholder="Ví dụ: Nồi cơm điện Sunhouse 1.8L còn bh 3 tháng, Giáo trình cao cấp..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Chi tiết tình trạng sản phẩm</label>
              <textarea
                id="post-desc"
                rows={3}
                placeholder="Mô tả tuổi thọ, khuyết điểm (nếu có), lý do thanh lý và bạn học trường nào để mua nhanh..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Price */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Giá bán lại sinh viên (đ) *</label>
              <input
                id="post-price"
                type="number"
                required
                placeholder="Nhập giá bán mong muốn"
                value={price || ""}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Original Price */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Giá khi mua mới ban đầu (đ)</label>
              <input
                id="post-original-price"
                type="number"
                placeholder="Nhập giá mới gốc để chứng minh độ tiết kiệm"
                value={originalPrice || ""}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Phân loại danh mục</label>
              <select
                value={category}
                onChange={(e) => {
                  const val = e.target.value as CategoryType;
                  setCategory(val);
                  selectRandomImageForCategory(val);
                }}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="technology">Laptop & Công nghệ</option>
                <option value="educational">Giáo trình & Sách học lý</option>
                <option value="household">Đồ phòng trọ / Gia dụng</option>
                <option value="transport">Xe cộ / Xe đạp đi học</option>
                <option value="other">Thiết bị khác</option>
              </select>
            </div>

            {/* Condition selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">Đánh giá độ mới thực tế</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ConditionType)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="new">Mới tinh 100% (Chưa khui hộp)</option>
                <option value="like_new">Lướt / Như mới (99% cực sướng)</option>
                <option value="good">Còn rất tốt (Dùng không lỗi lầm)</option>
                <option value="used">Đã sử dụng (Xước vỏ nhẹ không liệt)</option>
              </select>
            </div>

            {/* Image link simulator */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono flex items-center justify-between">
                <span>Hình ảnh mô tả sản phẩm (URL hoặc tự động tải chụp)</span>
                <button
                  type="button"
                  onClick={() => selectRandomImageForCategory(category)}
                  className="text-[10px] text-indigo-600 font-extrabold hover:underline"
                >
                  [⚡ Tự động gán ảnh minh họa phù hợp]
                </button>
              </label>
              <div className="flex gap-2">
                <input
                  id="post-image-url"
                  type="text"
                  placeholder="Dán link ảnh hoặc ấn nút bên phải để gán ảnh"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none"
                />
                {image && (
                  <div className="h-10 w-14 rounded-lg border overflow-hidden bg-gray-50 flex items-center justify-center">
                    <img src={image} className="h-full w-full object-cover" alt="Preview" referrerPolicy="no-referrer" />
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* AI Auditor Widget - Killer Feature! */}
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/45 p-4.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-indigo-900 uppercase tracking-wide">Trợ lý Định giá AI (Gemini 3.5)</h4>
                  <p className="text-[10px] text-indigo-500">Thẩm định giá bán của bạn để bán nhanh nhất trong trường</p>
                </div>
              </div>
              
              <button
                type="button"
                id="post-ai-audit-btn"
                disabled={isAuditing}
                onClick={handleAiAudit}
                className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isAuditing ? "Đang định giá AI..." : "⚡ Thẩm Định AI"}
              </button>
            </div>

            {/* Display AI assessment result */}
            {auditResult && (
              <div className="rounded-xl border border-indigo-200/50 bg-white p-3.5 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-700">Trạng thái giá:</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                      auditResult.isPriceReasonable
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {auditResult.isPriceReasonable ? "✅ CỰC KỲ HỢP LÝ CHO SINH VIÊN" : "⚠️ CÓ THỂ GIẢM THÊM ĐỂ BÁN NHANH QUAY VÒNG"}
                    </span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-gray-400">Điểm tối ưu</span>
                    <p className="text-sm font-black text-indigo-600">{auditResult.schoolSuitabilityScore}/100</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs border-t border-gray-150 pt-2.5">
                  <div>
                    <span className="text-gray-500">Giá trị thật cũ mong đợi:</span>
                    <p className="font-extrabold text-gray-900 font-mono">
                      {auditResult.estimatedMarketPrice.toLocaleString("vi-VN")} đ
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500">Học sinh tiết kiệm được:</span>
                    <p className="font-extrabold text-emerald-600 font-mono">
                      {originalPrice ? `${(originalPrice - price).toLocaleString("vi-VN")} đ` : "Chưa xác định"}
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-150 pt-2 text-xs text-gray-600 leading-relaxed italic bg-indigo-50/20 p-2 rounded-xl">
                  &ldquo;{auditResult.aiComments}&rdquo;
                </div>

                {auditResult.tags && auditResult.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 border-t border-gray-150 pt-2.5">
                    {auditResult.tags.map((tag, i) => (
                      <span key={i} className="rounded-md bg-gray-50 border border-gray-200 px-1.5 py-0.5 text-[9px] font-bold text-gray-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            )}
          </div>

          {errorText && (
            <div className="flex items-center gap-2 rounded-xl bg-orange-50 p-3 text-xs font-semibold text-orange-700">
              <AlertTriangle className="h-4 w-4" />
              <span>{errorText}</span>
            </div>
          )}

          {/* Action row */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              id="submit-product-btn"
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-black text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
            >
              Đăng tin thanh lý
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
