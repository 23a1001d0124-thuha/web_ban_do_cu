import React from "react";
import { X, Trash2, ShoppingCart, ArrowRight } from "lucide-react";
import { Item } from "../types";

interface CartModalProps {
  cartItems: Item[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartModal({ cartItems, onClose, onRemoveItem, onCheckout }: CartModalProps) {
  const formatPrice = (num: number) => {
    return num.toLocaleString("vi-VN") + " ₫";
  };

  const totalOriginal = cartItems.reduce((acc, curr) => acc + (curr.originalPrice || curr.price), 0);
  const totalCurrent = cartItems.reduce((acc, curr) => acc + curr.price, 0);
  const totalSavings = totalOriginal > totalCurrent ? totalOriginal - totalCurrent : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-black text-gray-900">Giỏ Hàng Thanh Lý ({cartItems.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="py-12 text-center text-gray-550">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold">Giỏ hàng của cậu đang trống</p>
              <p className="mt-1 text-xs text-gray-400">Hãy dạo quanh chợ và thêm vài món đồ ưng ý nhé!</p>
              <button
                onClick={onClose}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition-all cursor-pointer"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* List of items */}
              <div className="max-h-[50vh] overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                {cartItems.map((item) => {
                  const saved = item.originalPrice && item.originalPrice > item.price
                    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                    : null;
                  return (
                    <div key={item.id} className="flex gap-3 rounded-2xl border border-gray-100 p-3 hover:border-gray-200 transition-all">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-50 border">
                        <img src={item.image} alt={item.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate text-xs font-extrabold text-gray-900" title={item.title}>
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-[10px] text-gray-550 truncate font-mono">
                          Người bán: {item.creatorName}
                        </p>
                        <div className="mt-2 flex items-end justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-black text-indigo-600">{formatPrice(item.price)}</span>
                            {item.originalPrice > 0 && (
                              <span className="text-[9px] text-gray-450 line-through font-mono">
                                {formatPrice(item.originalPrice)}
                              </span>
                            )}
                          </div>
                          {saved && (
                            <span className="rounded bg-rose-50 px-1 py-0.5 text-[9px] font-black text-rose-600 font-mono">
                              -{saved}%
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="self-center rounded-xl p-2 text-gray-400 hover:bg-rose-50 hover:text-rose-600 transition-all cursor-pointer"
                        title="Xóa khỏi giỏ hàng"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Total calculations */}
              <div className="rounded-2xl bg-gray-50 p-4 space-y-2 border">
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>Giá trị mua mới gốc ban đầu:</span>
                  <span className="font-semibold text-gray-900 font-mono">{formatPrice(totalOriginal)}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex items-center justify-between text-xs text-emerald-700 font-bold">
                    <span>Đã tiết kiệm được sách vở:</span>
                    <span className="font-mono">-{formatPrice(totalSavings)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200/60 pt-2 flex items-center justify-between text-sm font-black text-gray-900">
                  <span>Tổng thanh toán thực tế:</span>
                  <span className="text-base text-indigo-600 font-mono">{formatPrice(totalCurrent)}</span>
                </div>
              </div>

              {/* Action row */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="button"
                  onClick={onCheckout}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-black text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
                >
                  Xuất hóa đơn mua ngay
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
