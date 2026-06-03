import { useState, useEffect } from "react";
import { Item, WantedItem, Chat, UserProfile, StudentInfo, CategoryType } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import WantedItemsFeed from "./components/WantedItemsFeed";
import PostItemModal from "./components/PostItemModal";
import StudentVerifyModal from "./components/StudentVerifyModal";
import ChatWorkspace from "./components/ChatWorkspace";
import CartModal from "./components/CartModal";
import InvoiceModal from "./components/InvoiceModal";
import { HelpCircle, Star, ShieldCheck, Sparkles, MessageSquare, Tag, LayoutGrid, Eye, ArrowLeft, X, Heart } from "lucide-react";

export default function App() {
  // State elements
  const [items, setItems] = useState<Item[]>([]);
  const [wantedItems, setWantedItems] = useState<WantedItem[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<string>("products"); // 'products' | 'wanted'

  // Cart & Invoice states
  const [cart, setCart] = useState<Item[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [invoiceItems, setInvoiceItems] = useState<Item[] | null>(null);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  // Lifted product filters
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | "all">("all");
  const [conditionFilter, setConditionFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc" | "suitability">("newest");
  const [onlyDiscountFilter, setOnlyDiscountFilter] = useState(false);
  const [onlyVerifiedFilter, setOnlyVerifiedFilter] = useState(false);

  // Current session user details
  const [currentUser, setCurrentUser] = useState<UserProfile>({
    id: "user-1",
    name: "Lê Tuấn Tú",
    avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=TuTu99",
    email: "tu.lt194512@sis.hust.edu.vn",
    role: "student",
    isVerifiedStudent: false, // Starts false to let the student execute verification!
    studentInfo: null,
    ratings: 4.9,
    listingsCount: 2
  });

  // Modal open controls
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isChatWorkspaceOpen, setIsChatWorkspaceOpen] = useState(false);
  const [selectedDetailItem, setSelectedDetailItem] = useState<Item | null>(null);

  // Load backend states
  const fetchItems = async () => {
    try {
      const res = await fetch("/api/items");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (e) {
      console.error("Failed to load used listings:", e);
    }
  };

  const fetchWanted = async () => {
    try {
      const res = await fetch("/api/wanted");
      if (res.ok) {
        const data = await res.json();
        setWantedItems(data);
      }
    } catch (e) {
      console.error("Failed to load search listings:", e);
    }
  };

  const fetchChats = async () => {
    try {
      const res = await fetch("/api/chats");
      if (res.ok) {
        const data = await res.json();
        setChats(data);
      }
    } catch (e) {
      console.error("Failed to load conversations:", e);
    }
  };

  useEffect(() => {
    fetchItems();
    fetchWanted();
    fetchChats();
  }, []);

  // Creation call handlers
  const handlePostCreated = (newItem: Item) => {
    setItems((prev) => [newItem, ...prev]);
    // update current user statistics
    setCurrentUser((prev) => ({
      ...prev,
      listingsCount: prev.listingsCount + 1
    }));
  };

  const handlePostUpdated = (updatedItem: Item) => {
    setItems((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    setEditingItem(null);
    setIsPostModalOpen(false);
  };

  const handleDeleteItem = async (id: string) => {
    try {
      const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
        setCart((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete used listing:", err);
    }
  };

  const handleAddToCart = (item: Item) => {
    setCart((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        window.alert(`Món đồ "${item.title}" đã nằm sẵn tuyển tập giỏ học tập của cậu rồi!`);
        return prev;
      }
      window.alert(`Đã thêm thành công món đồ "${item.title}" vào giỏ đồ cũ của cậu!`);
      return [...prev, item];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleBuyNow = (item: Item) => {
    setInvoiceItems([item]);
  };

  const handlePaymentSuccess = async (purchasedItems: Item[]) => {
    // Clean each item up from the server to guarantee consistency
    for (const item of purchasedItems) {
      try {
        await fetch(`/api/items/${item.id}`, { method: "DELETE" });
      } catch (e) {
        console.error("Error confirming matching purchase removal:", e);
      }
    }
    const idsToRemove = purchasedItems.map(p => p.id);
    setItems((prev) => prev.filter(i => !idsToRemove.includes(i.id)));
    setCart((prev) => prev.filter(i => !idsToRemove.includes(i.id)));
    setInvoiceItems(null);
    setIsCartOpen(false);
  };

  const handleWantedCreated = (newWanted: WantedItem) => {
    setWantedItems((prev) => [newWanted, ...prev]);
  };

  // Student verification flow completed
  const handleVerificationSuccess = (studentInfo: StudentInfo) => {
    setCurrentUser((prev) => ({
      ...prev,
      isVerifiedStudent: true,
      studentInfo
    }));
    // Re-verify existing products for the newly verified student in front-end
    setItems((prev) =>
      prev.map((item) =>
        item.creatorId === currentUser.id
          ? { ...item, isVerifiedCreator: true }
          : item
      )
    );
    setIsVerifyModalOpen(false);
  };

  // Initiate custom negotiation channel between buyer and seller
  const handleStartChat = async (item: Item) => {
    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: item.id,
          buyerId: currentUser.id,
          buyerName: currentUser.name
        })
      });

      if (res.ok) {
        const activeRoom = await res.json();
        // Check if room and update local state list
        setChats((prev) => {
          const exists = prev.some((c) => c.id === activeRoom.id);
          return exists ? prev : [activeRoom, ...prev];
        });
        setIsChatWorkspaceOpen(true);
      }
    } catch (err) {
      console.error("Cannot start chat negotiation:", err);
    }
  };

  // Send message with Safe Guard AI scan
  const handleSendMessage = async (chatId: string, text: string) => {
    try {
      const res = await fetch(`/api/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: currentUser.id,
          text
        })
      });

      if (res.ok) {
        const data = await res.json();
        // Update local chats with the returned parsed room information
        setChats((prev) =>
          prev.map((c) => (c.id === chatId ? data.chat : c))
        );
        return data.message;
      }
    } catch (e) {
      console.error("Failed to post message:", e);
    }
  };

  // Helper formattings
  const formatPrice = (num: number) => {
    return num.toLocaleString("vi-VN") + " đ";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col font-sans">
      
      {/* Header bar component */}
      <Header
        currentUser={currentUser}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onOpenPostModal={() => setIsPostModalOpen(true)}
        onOpenVerifyModal={() => setIsVerifyModalOpen(true)}
        onOpenChatList={() => setIsChatWorkspaceOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        chatsCount={chats.length}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main app grid content area */}
      <main className="flex-1 pb-16">
        {activeTab === "products" ? (
          /* Marketplace View */
          <>
            <Hero
              onSavingsClick={() => {
                setOnlyDiscountFilter(true);
                const btn = document.getElementById("header-cart-btn");
                if (btn) btn.scrollIntoView({ behavior: "smooth" });
              }}
              onWantedTabClick={() => {
                setActiveTab("wanted");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onQuickSellClick={() => {
                setSelectedCategory("educational");
                const btn = document.getElementById("header-cart-btn");
                if (btn) btn.scrollIntoView({ behavior: "smooth" });
              }}
              onVerifiedClick={() => {
                setOnlyVerifiedFilter(true);
                const btn = document.getElementById("header-cart-btn");
                if (btn) btn.scrollIntoView({ behavior: "smooth" });
              }}
            />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ProductSection
                items={items}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onViewDetails={(item) => setSelectedDetailItem(item)}
                onStartChat={handleStartChat}
                onEditItem={(item) => {
                  setEditingItem(item);
                  setIsPostModalOpen(true);
                }}
                onDeleteItem={(id) => handleDeleteItem(id)}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
                currentUserId={currentUser.id}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                conditionFilter={conditionFilter}
                setConditionFilter={setConditionFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onlyDiscountFilter={onlyDiscountFilter}
                setOnlyDiscountFilter={setOnlyDiscountFilter}
                onlyVerifiedFilter={onlyVerifiedFilter}
                setOnlyVerifiedFilter={setOnlyVerifiedFilter}
              />
            </div>
          </>
        ) : (
          /* Wanted / Procurement requested view feed */
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
            <WantedItemsFeed
              wantedItems={wantedItems}
              onPostWanted={handleWantedCreated}
              onOfferItem={(wanted) => {
                // To response with offer, let's create a simulated offer prompt in chat to seller!
                // We find or spawn a custom room instantly for cooperation
                setIsChatWorkspaceOpen(true);
              }}
              currentUser={currentUser}
            />
          </div>
        )}
      </main>

      {/* FOOTER - Professional informative and aesthetic markup */}
      <footer className="border-t border-gray-150 bg-white py-8 block">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest">
            SÀN THƯƠNG MẠI ĐỒ CŨ SINH VIÊN QUỐC GIA - ĐÁNH GIÁ THỦ CÔNG & AI
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-6 text-xs text-gray-500 font-semibold">
            <span>Đại học Bách Khoa Hà Nội</span>
            <span>Đại học Kinh tế Quốc dân</span>
            <span>Đại học Quốc gia Hà Nội</span>
            <span>Đại học Ngoại Thương</span>
          </div>
          <p className="mt-4 text-[10px] text-gray-400 leading-relaxed font-mono">
            Nền tảng được tối ưu hóa giao tế trong trường học. Phát triển cho mục tiêu công ích giảm áp lực chi têu.
          </p>
        </div>
      </footer>

      {/* 1. SELLER FLOW - Post Item Modal */}
      {isPostModalOpen && (
        <PostItemModal
          onClose={() => {
            setIsPostModalOpen(false);
            setEditingItem(null);
          }}
          onPostCreated={handlePostCreated}
          onPostUpdated={handlePostUpdated}
          editingItem={editingItem}
          currentUser={currentUser}
        />
      )}

      {/* 2. SECURITY FLOW - Student ID Verify Modal */}
      {isVerifyModalOpen && (
        <StudentVerifyModal
          onClose={() => setIsVerifyModalOpen(false)}
          onVerificationSuccess={handleVerificationSuccess}
          currentUser={currentUser}
        />
      )}

      {/* 3. CONVERSATION FLOW - Chat messages layout modal list */}
      {isChatWorkspaceOpen && (
        <ChatWorkspace
          chats={chats}
          onSendMessage={handleSendMessage}
          currentUser={currentUser}
          onClose={() => setIsChatWorkspaceOpen(false)}
        />
      )}

      {/* 4. DETAIL HUB - Product detail page overlay (A masterpiece view) */}
      {selectedDetailItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col md:flex-row max-h-[90vh]">
            
            {/* Close detail button */}
            <button
              onClick={() => setSelectedDetailItem(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/75 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Hand: Gorgeous Product imagery & Price indicators */}
            <div className="w-full md:w-1/2 bg-gray-50 aspect-16/10 md:aspect-auto relative">
              <img
                src={selectedDetailItem.image}
                alt={selectedDetailItem.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* condition tag overlay inside detail */}
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="rounded-xl bg-gray-900/85 px-3 py-1 text-xs font-black text-white shadow-sm font-mono tracking-wide uppercase">
                  {selectedDetailItem.category}
                </span>
                <span className="rounded-xl bg-indigo-600 px-3 py-1 text-xs font-black text-white shadow-sm font-mono tracking-wide">
                  ĐỘ MỚI: {selectedDetailItem.condition.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Right Hand: Detailed textual statistics & Core AI pricing evaluations */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                
                {/* Seller profile overview */}
                <div className="flex items-center gap-2">
                  <img
                    src={selectedDetailItem.creatorAvatar}
                    alt={selectedDetailItem.creatorName}
                    className="h-7 w-7 rounded-xl object-cover border"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <span className="text-xs font-black text-gray-900 flex items-center gap-1">
                      {selectedDetailItem.creatorName}
                      {selectedDetailItem.isVerifiedCreator && (
                        <ShieldCheck className="h-4 w-4 text-emerald-500 fill-emerald-50" title="Sinh viên đã xác minh danh tính" />
                      )}
                    </span>
                    <p className="text-[10px] text-gray-400 font-mono">Đánh giá người bán: 4.9 ★ • Giao phó 3 ngày</p>
                  </div>
                </div>

                {/* Main Title heading of the ad block */}
                <h3 className="text-lg font-black text-gray-950 sm:text-xl leading-tight">
                  {selectedDetailItem.title}
                </h3>

                {/* Price metrics */}
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-black text-indigo-600">{formatPrice(selectedDetailItem.price)}</span>
                  {selectedDetailItem.originalPrice > 0 && (
                    <span className="text-sm text-gray-400 line-through font-mono">
                      {formatPrice(selectedDetailItem.originalPrice)}
                    </span>
                  )}
                  {selectedDetailItem.originalPrice > selectedDetailItem.price && (
                    <span className="rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 text-[10px] font-bold font-mono">
                      Tiết kiệm {Math.round(((selectedDetailItem.originalPrice - selectedDetailItem.price) / selectedDetailItem.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                {/* Paragraph Description */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Thông tin chi tiết tin rao</span>
                  <p className="text-xs text-gray-650 leading-relaxed bg-gray-50 p-3.5 rounded-2xl border border-gray-100 italic">
                    &ldquo;{selectedDetailItem.description}&rdquo;
                  </p>
                </div>

                {/* THE MASTERPIECE AI EVALUATION CARD */}
                {selectedDetailItem.aiEvaluation && (
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
                        <span className="font-extrabold uppercase tracking-wide text-indigo-900 text-xs">KẾT QUẢ ĐỊNH GIÁ AI THÔNG MINH</span>
                      </div>
                      <span className="rounded-full bg-indigo-100 text-indigo-700 px-2 py-0.5 text-[9px] font-black font-mono">
                        Điểm thiết thực: {selectedDetailItem.aiEvaluation.schoolSuitabilityScore}/100
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-700 leading-relaxed italic border-t pt-2 border-indigo-100/55">
                      &ldquo;{selectedDetailItem.aiEvaluation.aiComments}&rdquo;
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-indigo-100/55 pt-2 font-semibold">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Thẩm định giá:</span>
                        <span className={selectedDetailItem.aiEvaluation.isPriceReasonable ? "text-emerald-600 font-extrabold" : "text-indigo-600 font-extrabold"}>
                          {selectedDetailItem.aiEvaluation.isPriceReasonable ? "HỢP LÝ / RẤT MỀM" : "BÌNH THƯỜNG"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Giá trị thị trường:</span>
                        <span className="text-gray-900 font-bold font-mono">~ {formatPrice(selectedDetailItem.aiEvaluation.estimatedMarketPrice)}</span>
                      </div>
                    </div>

                    {selectedDetailItem.aiEvaluation.tags && (
                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {selectedDetailItem.aiEvaluation.tags.map((tg, key) => (
                          <span key={key} className="rounded-md bg-white border border-gray-250/50 px-1.5 py-0.5 text-[9px] text-gray-500 font-bold font-mono">
                            #{tg}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
              </div>

              {/* Action negotiation workspace options inside detail overlay */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4 mt-6">
                <button
                  onClick={() => setSelectedDetailItem(null)}
                  className="w-1/3 rounded-xl border border-gray-250/55 bg-white py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
                >
                  Đóng lại
                </button>
                <button
                  onClick={() => {
                    handleStartChat(selectedDetailItem);
                    setSelectedDetailItem(null);
                  }}
                  className="flex-1 flex justify-center items-center gap-1.5 rounded-xl bg-indigo-600 py-3 text-xs font-black text-white hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4" />
                  Mở Trò Chuyện & Mặc Cả Nhận Đồ
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* 5. SHOPPING CART OVERLAY */}
      {isCartOpen && (
        <CartModal
          cartItems={cart}
          onClose={() => setIsCartOpen(false)}
          onRemoveItem={handleRemoveFromCart}
          onCheckout={() => {
            setInvoiceItems(cart);
            setIsCartOpen(false);
          }}
        />
      )}

      {/* 6. INVOICE CHECKOUT OVERLAY */}
      {invoiceItems && invoiceItems.length > 0 && (
        <InvoiceModal
          invoiceItems={invoiceItems}
          onClose={() => setInvoiceItems(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
}
