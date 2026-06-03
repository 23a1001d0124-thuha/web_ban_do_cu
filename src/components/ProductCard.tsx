import React, { useState } from "react";
import { ShieldCheck, MessageSquare, Tag, Eye, Heart, Star, Sparkles, Edit, Trash2, ShoppingCart } from "lucide-react";
import { Item } from "../types";

interface ProductCardProps {
  key?: string;
  item: Item;
  onViewDetails: (item: Item) => void;
  onStartChat: (item: Item) => void;
  onEditItem?: (item: Item) => void;
  onDeleteItem?: (id: string) => void;
  onAddToCart?: (item: Item) => void;
  onBuyNow?: (item: Item) => void;
  currentUserId?: string;
}

export default function ProductCard({
  item,
  onViewDetails,
  onStartChat,
  onEditItem,
  onDeleteItem,
  onAddToCart,
  onBuyNow,
  currentUserId
}: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isMyItem = currentUserId && item.creatorId === currentUserId;

  // Helper format price in Vietnam Dong (VND)
  const formatPrice = (num: number) => {
    return num.toLocaleString("vi-VN") + " ₫";
  };

  const getConditionLabel = (cond: string) => {
    switch (cond) {
      case "new":
        return { text: "Mới tinh 100%", style: "bg-emerald-50 text-emerald-700 border-emerald-200" };
      case "like_new":
        return { text: "Như mới (99%)", style: "bg-indigo-50 text-indigo-700 border-indigo-200" };
      case "good":
        return { text: "Còn tốt (85% - 95%)", style: "bg-blue-50 text-blue-700 border-blue-200" };
      case "used":
        return { text: "Đã sử dụng", style: "bg-gray-50 text-gray-700 border-gray-200" };
      default:
        return { text: "Độ mới vừa phải", style: "bg-gray-50 text-gray-700 border-gray-200" };
    }
  };

  const condition = getConditionLabel(item.condition);

  // Price saved compared to original
  const savedPercent = item.originalPrice && item.originalPrice > item.price
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : null;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:translate-y-[-4px] hover:border-indigo-200 hover:shadow-md transition-all duration-300">
      
      {/* Product Image section with badges */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-gray-50">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />

        {/* Saved cost percentage badge */}
        {savedPercent && (
          <span className="absolute top-3 left-3 rounded-xl bg-rose-500 px-2.5 py-1 text-xs font-black text-white shadow-sm font-mono flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            -{savedPercent}%
          </span>
        )}

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl bg-white/90 shadow-sm backdrop-blur-sm transition-all focus:outline-none ${
            liked ? "text-rose-500" : "text-gray-400 hover:text-rose-500 hover:bg-white"
          }`}
        >
          <Heart className="h-4 w-4" fill={liked ? "currentColor" : "none"} />
        </button>

        {/* Category sticker */}
        <div className="absolute bottom-3 left-3 flex gap-1.5 flex-wrap">
          <span className="rounded-lg bg-gray-900/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm uppercase tracking-wide">
            {item.category === "technology" ? "Thiết bị số" :
             item.category === "educational" ? "Giáo Trình" :
             item.category === "household" ? "Đồ Gia Dụng" :
             item.category === "transport" ? "Xe Cộ" : "Khác"}
          </span>
        </div>

        {/* Condition tag */}
        <div className="absolute bottom-3 right-3">
          <span className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold border backdrop-blur-sm shadow-sm ${condition.style}`}>
            {condition.text}
          </span>
        </div>
      </div>

      {/* Item Body details */}
      <div className="flex flex-1 flex-col p-4">
        
        {/* Seller identity and school */}
        <div className="flex items-center gap-2 mb-2">
          <img
            src={item.creatorAvatar}
            alt={item.creatorName}
            className="h-6 w-6 rounded-lg object-cover ring-1 ring-gray-100"
            referrerPolicy="no-referrer"
          />
          <span className="text-[11px] font-semibold text-gray-600 line-clamp-1 flex-1 flex items-center gap-1">
            {item.creatorName}
            {item.isVerifiedCreator && (
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 inline-block fill-emerald-100" title="Sinh viên đã xác minh danh tính" />
            )}
          </span>
        </div>

        {/* Item Title */}
        <h3 className="line-clamp-2 text-sm font-bold text-gray-900 leading-snug group-hover:text-indigo-600 transition-colors h-10">
          {item.title}
        </h3>

        {/* AI Valuation Rating Banner (Helps build trust in prices!) */}
        {item.aiEvaluation && (
          <div className="mt-2 flex items-center justify-between rounded-xl bg-indigo-50/50 border border-indigo-100/30 p-2 text-indigo-700">
            <span className="text-[10px] font-semibold flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-indigo-500 animate-pulse" />
              Định giá AI: {item.aiEvaluation.isPriceReasonable ? "Rất Hời" : "An Toàn"}
            </span>
            <span className="text-[10px] font-mono bg-indigo-100/60 px-1.5 py-0.5 rounded-lg font-bold">
              Điểm: {item.aiEvaluation.schoolSuitabilityScore}/100
            </span>
          </div>
        )}

        {/* Pricing tag */}
        <div className="mt-4 flex items-end justify-between border-t border-gray-100 pt-3">
          <div>
            <span className="text-base font-black text-indigo-600">{formatPrice(item.price)}</span>
            {item.originalPrice > 0 && (
              <span className="ml-1.5 text-[10px] text-gray-400 line-through font-mono">
                {formatPrice(item.originalPrice)}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-1.5">
            {isMyItem ? (
              <div className="flex gap-1">
                <button
                  onClick={() => onEditItem && onEditItem(item)}
                  className="flex h-7 px-2.5 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-[10px] font-bold text-amber-700 hover:bg-amber-100 focus:outline-none transition-all cursor-pointer"
                  title="Sửa tin đăng này"
                >
                  <Edit className="h-3.5 w-3.5 mr-1" />
                  Sửa
                </button>
                <button
                  onClick={async () => {
                    if (window.confirm("Cậu chắc chắn muốn xóa tin thanh lý này chứ?")) {
                      setIsDeleting(true);
                      if (onDeleteItem) await onDeleteItem(item.id);
                      setIsDeleting(false);
                    }
                  }}
                  disabled={isDeleting}
                  className="flex h-7 px-2.5 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-[10px] font-bold text-rose-700 hover:bg-rose-100 focus:outline-none transition-all cursor-pointer disabled:opacity-50"
                  title="Xóa tin đăng khỏi chợ"
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1" />
                  {isDeleting ? "Xóa..." : "Xóa"}
                </button>
              </div>
            ) : (
              <div className="flex gap-1 items-center">
                <button
                  onClick={() => onViewDetails(item)}
                  className="flex h-7 px-2 items-center justify-center rounded-lg border border-gray-200 text-[10px] font-bold text-gray-650 hover:border-gray-300 hover:bg-gray-50 focus:outline-none transition-all cursor-pointer"
                  title="Xem Chi Tiết Thẩm Định"
                >
                  <Eye className="h-3.5 w-3.5 mr-0.5" />
                  <span>Chi tiết</span>
                </button>
                
                <button
                  onClick={() => onAddToCart && onAddToCart(item)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-150 focus:outline-none transition-all cursor-pointer"
                  title="Thêm vào giỏ hàng"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => onBuyNow && onBuyNow(item)}
                  className="flex h-7 px-2.5 items-center justify-center rounded-lg bg-indigo-600 text-[10px] font-extrabold text-white hover:bg-indigo-700 focus:outline-none transition-all cursor-pointer"
                  title="Mua ngay xuất hóa đơn"
                >
                  <MessageSquare className="h-3.5 w-3.5 mr-1" />
                  Mua ngay
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
