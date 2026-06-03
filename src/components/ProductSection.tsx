import React, { useState } from "react";
import { Item, CategoryType } from "../types";
import ProductCard from "./ProductCard";
import { BookOpen, Laptop, Home, Bike, Grid, Layers, SlidersHorizontal, ArrowUpDown } from "lucide-react";

interface ProductSectionProps {
  items: Item[];
  searchTerm: string;
  setSearchTerm?: (val: string) => void;
  onViewDetails: (item: Item) => void;
  onStartChat: (item: Item) => void;
  onEditItem?: (item: Item) => void;
  onDeleteItem?: (id: string) => void;
  onAddToCart?: (item: Item) => void;
  onBuyNow?: (item: Item) => void;
  currentUserId?: string;
  
  selectedCategory: CategoryType | "all";
  setSelectedCategory: (cat: CategoryType | "all") => void;
  conditionFilter: string;
  setConditionFilter: (cond: string) => void;
  sortBy: "newest" | "price-asc" | "price-desc" | "suitability";
  setSortBy: (sort: "newest" | "price-asc" | "price-desc" | "suitability") => void;
  onlyDiscountFilter: boolean;
  setOnlyDiscountFilter: (val: boolean) => void;
  onlyVerifiedFilter: boolean;
  setOnlyVerifiedFilter: (val: boolean) => void;
}

// Helper to remove Vietnamese accents for fuzzy accent-insensitive search matching
const removeAccents = (str: string): string => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d");
};

export default function ProductSection({
  items,
  searchTerm,
  setSearchTerm,
  onViewDetails,
  onStartChat,
  onEditItem,
  onDeleteItem,
  onAddToCart,
  onBuyNow,
  currentUserId,
  selectedCategory,
  setSelectedCategory,
  conditionFilter,
  setConditionFilter,
  sortBy,
  setSortBy,
  onlyDiscountFilter,
  setOnlyDiscountFilter,
  onlyVerifiedFilter,
  setOnlyVerifiedFilter
}: ProductSectionProps) {
  // Multi-tier filtering
  let displayedItems = [...items];

  // 1. Text search (Accent-insensitive Vietnamese fuzzy matching)
  if (searchTerm) {
    const searchLower = removeAccents(searchTerm.trim().toLowerCase());
    displayedItems = displayedItems.filter(item => {
      const cleanTitle = removeAccents(item.title.toLowerCase());
      const cleanDesc = removeAccents(item.description.toLowerCase());
      const tagMatch = item.aiEvaluation?.tags?.some(tag => 
        removeAccents(tag.toLowerCase()).includes(searchLower)
      ) || false;
      return cleanTitle.includes(searchLower) || cleanDesc.includes(searchLower) || tagMatch;
    });
  }

  // 1.5. Filter by 20%+ discounts
  if (onlyDiscountFilter) {
    displayedItems = displayedItems.filter(item => {
      if (!item.originalPrice || item.originalPrice <= item.price) return false;
      const savedPercent = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
      return savedPercent >= 20;
    });
  }

  // 1.6. Filter by verified creators only
  if (onlyVerifiedFilter) {
    displayedItems = displayedItems.filter(item => item.isVerifiedCreator);
  }

  // 2. Category selection
  if (selectedCategory !== "all") {
    displayedItems = displayedItems.filter(item => item.category === selectedCategory);
  }

  // 3. Condition filter
  if (conditionFilter !== "all") {
    displayedItems = displayedItems.filter(item => item.condition === conditionFilter);
  }

  // 4. Sorting logic
  displayedItems.sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else if (sortBy === "price-asc") {
      return a.price - b.price;
    } else if (sortBy === "price-desc") {
      return b.price - a.price;
    } else if (sortBy === "suitability") {
      const scoreA = a.aiEvaluation?.schoolSuitabilityScore || 0;
      const scoreB = b.aiEvaluation?.schoolSuitabilityScore || 0;
      return scoreB - scoreA;
    }
    return 0;
  });

  const categories: { id: CategoryType | "all"; label: string; icon: any }[] = [
    { id: "all", label: "Tất cả đồ cũ", icon: Grid },
    { id: "technology", label: "Laptop & Điện tử", icon: Laptop },
    { id: "educational", label: "Giáo trình & Sách", icon: BookOpen },
    { id: "household", label: "Đồ phòng trọ", icon: Home },
    { id: "transport", label: "Xe cộ đi học", icon: Bike },
    { id: "other", label: "Khác", icon: Layers },
  ];

  return (
    <div className="py-8">
      
      {/* Search and Category navigation header */}
      <div className="mb-8 overflow-x-auto sm:overflow-visible pb-2 scrollbar-none">
        
        {/* Category horizontal tab selectors with nice dynamic stylings */}
        <div className="flex space-x-2 min-w-max md:min-w-0 md:justify-center">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 scale-102"
                    : "bg-gray-50 text-gray-650 hover:bg-gray-100 hover:text-gray-950"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Search & Filter Banner */}
      {(searchTerm || selectedCategory !== "all" || onlyDiscountFilter || onlyVerifiedFilter || conditionFilter !== "all") && (
        <div id="advanced-filter-header" className="mb-6 rounded-2xl bg-indigo-50/40 border border-indigo-100/50 p-4 animate-fade-in">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-700">
              <span className="font-extrabold text-indigo-600 uppercase tracking-wide mr-1 font-mono">ĐANG LỌC THEO:</span>
              
              {searchTerm && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-indigo-150 px-3 py-1 text-xs font-black text-indigo-700 shadow-sm shadow-indigo-100/30">
                  Từ khóa: <span className="underline">"{searchTerm}"</span>
                  {setSearchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="text-gray-400 hover:text-rose-600 font-extrabold focus:outline-none ml-1 cursor-pointer"
                      title="Hủy từ khóa"
                    >
                      ×
                    </button>
                  )}
                </span>
              )}

              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-indigo-150 px-3 py-1 text-xs font-black text-indigo-700 shadow-sm shadow-indigo-100/30">
                  Danh mục: <span>{categories.find(c => c.id === selectedCategory)?.label || selectedCategory}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className="text-gray-400 hover:text-rose-600 font-extrabold focus:outline-none ml-1 cursor-pointer"
                    title="Bỏ danh mục"
                  >
                    ×
                  </button>
                </span>
              )}

              {conditionFilter !== "all" && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-indigo-150 px-3 py-1 text-xs font-black text-indigo-700 shadow-sm shadow-indigo-100/30">
                  Độ mới: <span>{
                    conditionFilter === "new" ? "Mới tinh 100%" :
                    conditionFilter === "like_new" ? "Lướt / 99%" :
                    conditionFilter === "good" ? "Còn tốt (85%-95%)" : "Đã qua sử dụng"
                  }</span>
                  <button
                    type="button"
                    onClick={() => setConditionFilter("all")}
                    className="text-gray-400 hover:text-rose-600 font-extrabold focus:outline-none ml-1 cursor-pointer"
                    title="Bỏ lọc độ mới"
                  >
                    ×
                  </button>
                </span>
              )}

              {onlyDiscountFilter && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-250 px-3 py-1 text-xs font-black text-rose-700 shadow-sm shadow-rose-100/30 animate-pulse">
                  🔥 Giảm sâu &gt;20%
                  <button
                    type="button"
                    onClick={() => setOnlyDiscountFilter(false)}
                    className="text-rose-400 hover:text-rose-950 font-extrabold focus:outline-none ml-1 cursor-pointer"
                    title="Bỏ giảm sâu"
                  >
                    ×
                  </button>
                </span>
              )}

              {onlyVerifiedFilter && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-250 px-3 py-1 text-xs font-black text-emerald-700 shadow-sm shadow-emerald-100/30">
                  🛡️ Người bán có thẻ SV
                  <button
                    type="button"
                    onClick={() => setOnlyVerifiedFilter(false)}
                    className="text-emerald-400 hover:text-emerald-950 font-extrabold focus:outline-none ml-1 cursor-pointer"
                    title="Bỏ lọc người bán"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>

            <div className="flex items-center justify-end">
              <button
                onClick={() => {
                  if (setSearchTerm) setSearchTerm("");
                  setSelectedCategory("all");
                  setConditionFilter("all");
                  setOnlyDiscountFilter(false);
                  setOnlyVerifiedFilter(false);
                }}
                className="text-xs font-bold text-indigo-600 hover:text-rose-600 transition-all cursor-pointer underline hover:no-underline font-mono"
              >
                Xóa tất cả bộ lọc ({displayedItems.length} kết quả)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Advanced sub-filters line */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-4">
        
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-gray-500" />
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest font-mono mr-2">Bộ lọc nâng cao</span>
          
          {onlyDiscountFilter && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-700 animate-pulse">
              🔥 Giảm hời &gt;20%
              <button onClick={() => setOnlyDiscountFilter(false)} className="ml-1 text-xs hover:text-rose-950 font-black cursor-pointer" title="Xóa lọc">×</button>
            </span>
          )}

          {onlyVerifiedFilter && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
              🛡️ TV Đã Xác Minh
              <button onClick={() => setOnlyVerifiedFilter(false)} className="ml-1 text-xs hover:text-emerald-950 font-black cursor-pointer" title="Xóa lọc">×</button>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          
          {/* Condition selector filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500">Độ mới:</span>
            <select
              value={conditionFilter}
              onChange={(e) => setConditionFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 outline-none focus:border-indigo-500"
            >
              <option value="all">Tất cả độ mới</option>
              <option value="new">Mới tinh 100%</option>
              <option value="like_new">Lướt / Như mới (99%)</option>
              <option value="good">Còn tốt (85%-95%)</option>
              <option value="used">Đã xước xát/sử dụng</option>
            </select>
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-gray-500" />
            <span className="text-xs font-medium text-gray-500">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 outline-none focus:border-indigo-500"
            >
              <option value="newest">Đăng mới nhất</option>
              <option value="suitability">Khuyên dùng (Điểm AI cao)</option>
              <option value="price-asc">Giá từ thấp đến cao</option>
              <option value="price-desc">Giá từ cao đến thấp</option>
            </select>
          </div>

        </div>
      </div>

      {/* Products Grid display */}
      {displayedItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayedItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onViewDetails={onViewDetails}
              onStartChat={onStartChat}
              onEditItem={onEditItem}
              onDeleteItem={onDeleteItem}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 py-16 px-4 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-sm font-black text-gray-900">Không tìm thấy món đồ phù hợp</h3>
          <p className="mt-2 text-xs text-gray-500 max-w-sm">
            Hiện chưa có sinh viên nào đăng thanh lý sản phẩm đúng với bộ lọc hiện tại của bạn. Bạn hãy thử gõ từ khóa khác nhé!
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setConditionFilter("all");
              setSortBy("newest");
            }}
            className="mt-6 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all focus:outline-none"
          >
            Reset toàn bộ lọc
          </button>
        </div>
      )}

    </div>
  );
}
