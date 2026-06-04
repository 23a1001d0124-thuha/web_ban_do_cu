import React, { useState, useEffect } from "react";
import { WantedItem, CategoryType, CoBuyItem, MatchResult } from "../types";
import { 
  MessageSquare, Plus, Check, GraduationCap, Clock, AlertTriangle, 
  Sparkles, Tag, Users, Heart, X, Star, ArrowRight, Compass, Bell, 
  ShieldCheck, ArrowUpRight, CheckCircle2, ChevronRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WantedItemsFeedProps {
  wantedItems: WantedItem[];
  onPostWanted: (newWanted: any) => void;
  onOfferItem: (wanted: WantedItem) => void;
  onStartMatchChat?: (itemId: string) => void;
  currentUser: {
    id: string;
    name: string;
    isVerifiedStudent: boolean;
  };
}

const INITIAL_MATCH_ITEMS: MatchResult[] = [
  {
    id: "match-1",
    buyerName: "Trần Anh Quân (ĐH Bách Khoa)",
    buyerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=QuanQuan",
    buyerId: "user-10",
    sellerName: "Nguyễn Thùy Linh (ĐH Ngoại Thương)",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=LinhKute",
    sellerId: "user-3",
    wantedItemTitle: "Cần mua sách Giáo trình Giải tích 1 & Đại số tuyến tính ĐHBK",
    wantedItemDesc: "Chào mọi người, mình là sinh viên năm nhất trường Bách Khoa. Kỳ tới mình học Giải tích 1 và Đại số tuyến tính. Bạn nào khóa trước đã học xong nhượng lại.",
    sellingItemId: "item-2",
    sellingItemTitle: "Bộ Giáo trình Kinh tế Vĩ mô + Sách bài tập NEU",
    sellingItemImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60",
    sellingItemPrice: 45000,
    category: "educational",
    matchScore: 92,
    aiReason: "Sách Kinh tế vĩ mô tương đồng cao với nhóm giáo trình đại học đại cương năm nhất cần mua, giúp trang bị nền tảng kiến thức nhanh chóng."
  },
  {
    id: "match-2",
    buyerName: "Lê Thị Hồng (Khu trọ Xuân Thủy)",
    buyerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=HongHong",
    buyerId: "user-11",
    sellerName: "Đỗ Hải Yến (Đại học Quốc gia)",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=YenYen",
    sellerId: "user-8",
    wantedItemTitle: "Tìm tủ quần áo nhựa lắp ghép thanh lý gọn nhẹ",
    wantedItemDesc: "Dọn phòng trọ nhỏ khu vực Cầu Giấy cần mua lại tủ đựng quần áo gọn bằng nhựa giá hạt dẻ.",
    sellingItemId: "item-7",
    sellingItemTitle: "Tủ lạnh mini Aqua 90L chạy êm sấm sét",
    sellingItemImage: "https://images.unsplash.com/photo-1571175486667-5a77071d541a?w=600&auto=format&fit=crop&q=60",
    sellingItemPrice: 1200000,
    category: "household",
    matchScore: 89,
    aiReason: "Gần địa bàn Cầu Giấy (1.2km) và cùng ở trọ sinh viên, thanh lý tủ lạnh mini Aqua cực hợp cho người dọn phòng trọ sắm đồ mới."
  },
  {
    id: "match-3",
    buyerName: "Nguyễn Trung Đức (ĐH Công Nghệ)",
    buyerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=KeyboardKing",
    buyerId: "user-4",
    sellerName: "Hồ Quốc Đạt (ĐH FPT)",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=DatMouse",
    sellerId: "user-11",
    wantedItemTitle: "Cần mua chuột không dây kết nối Bluetooth dẹt",
    wantedItemDesc: "Mình hay ngồi ở thư viện trường gõ tiểu luận, cần loại chuột silent thiết kế mỏng dẹt dễ luồn lách vào balo du lịch.",
    sellingItemId: "item-10",
    sellingItemTitle: "Chuột không dây quốc dân Logitech Pebble M350 mỏng nhẹ",
    sellingItemImage: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=60",
    sellingItemPrice: 170000,
    category: "technology",
    matchScore: 97,
    aiReason: "Tìm thấy chuột Logitech Pebble M350 dẹt mỏng, nút gõ im lặng câm nín tuyệt đối thích hợp lủi thủi ngồi rúc ở góc giảng đường / thư viện!"
  },
  {
    id: "match-4",
    buyerName: "Hoàng Văn Nam (ĐH Quốc Gia)",
    buyerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Nam99",
    buyerId: "user-4",
    sellerName: "Phạm Minh Hoàng (Đại học Bách Khoa)",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Rider99",
    sellerId: "user-5",
    wantedItemTitle: "Tìm xe máy đi học xa giá mềm chính chủ có giấy tờ",
    wantedItemDesc: "Cần tìm Wave Alpha màu trung tính đi học từ xa, động cơ nguyên bản không độ đẽo bốc khói.",
    sellingItemId: "item-e2",
    sellingItemTitle: "Xe máy Wave Alpha 110cc có giấy tờ chính chủ Ký túc xá",
    sellingItemImage: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=60",
    sellingItemPrice: 8900000,
    category: "transport",
    matchScore: 96,
    aiReason: "Wave Alpha chính chủ của SV Bách Khoa, bảo dưỡng định kỳ xe chạy êm ru, tiết kiệm xăng tột độ, cực kỳ ăn khớp với nhu cầu đi học từ ngoại ô."
  }
];

const INITIAL_CO_BUY_ITEMS: CoBuyItem[] = [
  {
    id: "cobuy-1",
    title: "Mua chung giáo trình Marketing căn bản (Đại học Ngoại Thương - FTU)",
    description: "Nhóm mình tuyển gấp 10 bạn sinh viên cùng mua chung sỉ cuốn Giáo trình Nguyên lý Marketing bản chuẩn NEU/FTU từ nhà in Hải Phòng để nhận mức chiết khấu sỉ cực đại lên tới 43%.",
    price: 80000,
    originalPrice: 155000,
    discountPrice: 45000,
    targetMembers: 10,
    currentMembers: 7,
    joinedUserIds: ["user-2", "user-3", "user-5", "user-6", "user-7", "user-8", "user-9"],
    category: "educational",
    creatorName: "Nguyễn Thùy Linh (FTU)",
    creatorAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=LinhKute",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60",
    createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
    status: "active"
  },
  {
    id: "cobuy-2",
    title: "Nhóm mua chung Quạt đứng làm mát công suất lớn Senko",
    description: "Ký túc xá mùa hè nóng nực, tụi mình gom mua chung quạt lửng Senko chất lượng siêu tốt bảo hành 12 tháng tại đại lý để được giá sỉ và free ship tận cửa phòng KTX trường bớt vất vả bê đồ.",
    price: 360000,
    originalPrice: 490000,
    discountPrice: 280000,
    targetMembers: 5,
    currentMembers: 4,
    joinedUserIds: ["user-3", "user-4", "user-10", "user-11"],
    category: "household",
    creatorName: "Mai Phương Thảo (Sư phạm)",
    creatorAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=ThaoYeu",
    image: "https://images.unsplash.com/photo-1618941743120-e41c42f026a7?w=600&auto=format&fit=crop&q=60",
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    status: "active"
  },
  {
    id: "cobuy-3",
    title: "Mua chung trọn bộ Giáo trình Kinh tế lượng + Bộ đề cương ôn thi học kỳ",
    description: "Nhóm gánh tạ môn Kinh tế lượng kinh hoàng, gom in chung slide thầy cô và đáp án lời giải mẫu đề thi các năm. Đã đủ người tham gia gom thành công mĩ mãn!",
    price: 50000,
    originalPrice: 100000,
    discountPrice: 35000,
    targetMembers: 8,
    currentMembers: 8,
    joinedUserIds: ["user-x1", "user-x2", "user-x3", "user-x4", "user-x5", "user-x6", "user-x7", "user-x8"],
    category: "educational",
    creatorName: "Nguyễn Trung Đức (ĐH Công Nghệ)",
    creatorAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=KeyboardKing",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop&q=60",
    createdAt: new Date(Date.now() - 72 * 3600000).toISOString(),
    status: "completed"
  }
];

export default function WantedItemsFeed({
  wantedItems,
  onPostWanted,
  onOfferItem,
  onStartMatchChat,
  currentUser
}: WantedItemsFeedProps) {
  // Tabs: 'wanted' (procurements), 'match' (Tinder matchmaking), 'cobuy' (group buy)
  const [innerTab, setInnerTab] = useState<"wanted" | "match" | "cobuy">("wanted");
  
  // States of standard Wanted Feed
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budgetMin, setBudgetMin] = useState<number>(0);
  const [budgetMax, setBudgetMax] = useState<number>(0);
  const [category, setCategory] = useState<CategoryType>("educational");
  const [errorText, setErrorText] = useState("");

  // States of Matchmaker
  const [matches, setMatches] = useState<MatchResult[]>(INITIAL_MATCH_ITEMS);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [likedMatches, setLikedMatches] = useState<string[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);

  // States of Co-Buy Hub
  const [coBuyItems, setCoBuyItems] = useState<CoBuyItem[]>(INITIAL_CO_BUY_ITEMS);
  const [showCoBuyForm, setShowCoBuyForm] = useState(false);
  const [loadingCoBuy, setLoadingCoBuy] = useState(false);
  
  // Co-buy Form fields
  const [coBuyTitle, setCoBuyTitle] = useState("");
  const [coBuyDesc, setCoBuyDesc] = useState("");
  const [coBuyPrice, setCoBuyPrice] = useState<number>(0);
  const [coBuyOriginalPrice, setCoBuyOriginalPrice] = useState<number>(0);
  const [coBuyDiscountPrice, setCoBuyDiscountPrice] = useState<number>(0);
  const [coBuyTarget, setCoBuyTarget] = useState<number>(5);
  const [coBuyCategory, setCoBuyCategory] = useState<CategoryType>("educational");
  const [coBuyImage, setCoBuyImage] = useState("");
  const [coBuyError, setCoBuyError] = useState("");

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([]);

  // Fetch match and co-buy items
  useEffect(() => {
    fetchMatches();
    fetchCoBuys();
  }, []);

  const fetchMatches = async () => {
    setLoadingMatches(true);
    try {
      const res = await fetch("/api/matchmaking");
      if (res.ok) {
        const data = await res.json();
        setMatches(data && data.length > 0 ? data : INITIAL_MATCH_ITEMS);
      } else {
        setMatches(INITIAL_MATCH_ITEMS);
      }
    } catch (e) {
      console.error("Match fetch failed:", e);
      setMatches(INITIAL_MATCH_ITEMS);
    } finally {
      setLoadingMatches(false);
    }
  };

  const fetchCoBuys = async () => {
    setLoadingCoBuy(true);
    try {
      const res = await fetch("/api/cobuy");
      if (res.ok) {
        const data = await res.json();
        setCoBuyItems(data && data.length > 0 ? data : INITIAL_CO_BUY_ITEMS);
      } else {
        setCoBuyItems(INITIAL_CO_BUY_ITEMS);
      }
    } catch (e) {
      console.error("CoBuy fetch failed:", e);
      setCoBuyItems(INITIAL_CO_BUY_ITEMS);
    } finally {
      setLoadingCoBuy(false);
    }
  };

  const formatPrice = (num: number) => {
    return num.toLocaleString("vi-VN") + " đ";
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "technology": return "Laptop & Đồ điện tử";
      case "educational": return "Giáo trình & Sách học";
      case "household": return "Đồ gia dụng phòng trọ";
      case "transport": return "Phương tiện đi lại";
      default: return "Đồ đạc khác";
    }
  };

  const triggerToast = (msg: string) => {
    setNotifications((prev) => [msg, ...prev]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n !== msg));
    }, 8500);
  };

  // Submit Standard Wanted Item
  const handleSubmitWanted = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || budgetMax <= 0) {
      setErrorText("Vui lòng điền tiêu đề tin tìm đồ và ngân sách tối đa mong muốn.");
      return;
    }
    setErrorText("");

    const payload = {
      title,
      description: description || "Mình là sinh viên cần tìm mua món đồ cũ này giá cả hạt dẻ nhen.",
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
        triggerToast(`🎉 Đăng nhu cầu tìm kiếm sách/đồ dùng: [${payload.title}] thành công! AI đang lập tức ghép nối.`);
        
        // Boost simulation of matches
        setTimeout(() => {
          triggerToast(`🤖 AI Gợi Ý Matching: Có 5 người đang bán các sản phẩm có từ khóa trùng khớp với nhu cầu đồ dùng mới đăng của bạn sinh viên.`);
        }, 1500);
      } else {
        setErrorText("Đăng tin tìm đồ thất bại. Vui lòng kiểm tra kết nối.");
      }
    } catch (e) {
      console.error(e);
      setErrorText("Gặp lỗi đường truyền hệ thống.");
    }
  };

  // Submit Co-Buy Group
  const handleSubmitCoBuy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coBuyTitle || coBuyPrice <= 0 || coBuyDiscountPrice <= 0 || coBuyTarget <= 1) {
      setCoBuyError("Vui lòng điền đủ tiêu đề, giá bán hiện tại, giá giảm khi mua chung sỉ, và số người tối thiểu gom.");
      return;
    }
    if (coBuyDiscountPrice >= coBuyPrice) {
      setCoBuyError("Giá gom mua sỉ bắt buộc phải rẻ hơn mức giá bán lẻ của một người.");
      return;
    }
    setCoBuyError("");

    const payload = {
      title: coBuyTitle,
      description: coBuyDesc || "Tìm mọi người cùng mua quyển sách giáo trình này hoặc chia hóa đơn phòng trọ tiết kiệm 30-50%.",
      price: coBuyPrice,
      originalPrice: coBuyOriginalPrice || coBuyPrice * 1.5,
      discountPrice: coBuyDiscountPrice,
      targetMembers: coBuyTarget,
      category: coBuyCategory,
      creatorName: currentUser.name,
      creatorAvatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${currentUser.name.replace(/\s+/g, "")}`,
      image: coBuyImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60"
    };

    try {
      const response = await fetch("/api/cobuy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const newGroup = await response.json();
        setCoBuyItems((prev) => [newGroup, ...prev]);
        setCoBuyTitle("");
        setCoBuyDesc("");
        setCoBuyPrice(0);
        setCoBuyOriginalPrice(0);
        setCoBuyDiscountPrice(0);
        setCoBuyTarget(5);
        setCoBuyImage("");
        setShowCoBuyForm(false);
        triggerToast(`🔔 Thành công: Trạm gom mua sắm chung [${payload.title}] đã xuất kích! Bạn là thành viên số 1 tham gia.`);
      } else {
        setCoBuyError("Không thể khởi động nhóm mua chung. Vui lòng điền đủ thông tin.");
      }
    } catch (e) {
      console.error(e);
      setCoBuyError("Lỗi kết nối máy chủ khi tạo.");
    }
  };

  // Join Co-Buy Campaign
  const handleJoinCoBuy = async (id: string, itemTitle: string, current: number, target: number) => {
    try {
      const response = await fetch(`/api/cobuy/${id}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id })
      });

      const resData = await response.json();
      if (!response.ok) {
        triggerToast(`⚠️ ${resData.error || "Gia nhập nhóm gom mua thất bại."}`);
        return;
      }

      // Update locally
      setCoBuyItems((prev) => 
        prev.map((cobuy) => (cobuy.id === id ? resData.group : cobuy))
      );

      // Check if this join completes the campaign!
      const finalCount = current + 1;
      if (finalCount >= target) {
        triggerToast(`🔔 CHÚC MỪNG GOM MUA THÀNH CÔNG!`);
        setTimeout(() => {
          triggerToast(`💸 Nhóm mua cuốn [${itemTitle}] đã gom đủ quả ngọt ${finalCount}/${target} học viên! Toàn bộ 100% thành viên được giảm đặc cách về mức hạt dẻ ${formatPrice(resData.group.discountPrice)} và nhận Voucher COBUYXINH25! Hãy mở tin nhắn trao đổi nhận hàng.`);
        }, 1200);
      } else {
        triggerToast(`✨ Hoan nghênh! Bạn đã gia nhập nhóm gom mua [${itemTitle}]. Hiện tại đã được ${finalCount}/${target} sinh viên tham gia.`);
      }
    } catch (e) {
      console.error(e);
      triggerToast("Lỗi kết nối máy chủ khi gia nhập gom mua.");
    }
  };

  // Swipe Action on Matchmaker Tinder
  const handleSwipeMatch = (action: "dislike" | "like", match: MatchResult) => {
    if (action === "like") {
      setLikedMatches((prev) => [...prev, match.id]);
      
      triggerToast(`🍀 KHỚP Nhu Cầu Thành Công (AI Match)!`);
      setTimeout(() => {
        triggerToast(`🔔 AI đã thông báo liên kết ghép cặp: Người cần [${match.wantedItemTitle}] và Người bán [${match.sellingItemTitle}]. Đã chiết khấu voucher trà sữa 20k cho hai bạn!`);
      }, 1000);

      // If callback sets up
      if (onStartMatchChat && match.sellingItemId) {
        onStartMatchChat(match.sellingItemId);
      }
    }

    // Scroll to next card
    if (currentMatchIndex < matches.length - 1) {
      setCurrentMatchIndex((prev) => prev + 1);
    } else {
      setCurrentMatchIndex(0); // wrap around for loop demo
    }
  };

  return (
    <div className="mx-auto max-w-4xl py-2 px-1 relative">
      
      {/* Toast Notification Container */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2.5 max-w-sm pointer-events-none">
        <AnimatePresence>
          {notifications.map((note, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-gray-900/95 text-white p-4 shadow-xl border border-indigo-500/30 backdrop-blur-md"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white mt-0.5">
                <Bell className="h-4 w-4 animate-swing" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold leading-relaxed text-indigo-200">HỘI CHỢ SINH VIÊN 🔔</p>
                <p className="text-[11px] leading-relaxed text-gray-200 font-medium">{note}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Feature Tabs bar */}
      <div className="mb-8 rounded-2xl bg-indigo-500 p-1.5 flex flex-wrap gap-1 shadow-md shadow-indigo-100">
        
        {/* Tab 1 */}
        <button
          onClick={() => setInnerTab("wanted")}
          className={`flex-1 min-w-[120px] rounded-xl py-3 px-2 text-center text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            innerTab === "wanted" 
              ? "bg-white text-indigo-700 shadow-xs scale-[1.02]" 
              : "text-indigo-100 hover:bg-indigo-600"
          }`}
        >
          <GraduationCap className="h-4 w-4" />
          <span>Góc Tìm Đồ (Cần Mua)</span>
        </button>

        {/* Tab 2 */}
        <button
          onClick={() => setInnerTab("match")}
          className={`flex-1 min-w-[124px] rounded-xl py-3 px-2 text-center text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            innerTab === "match" 
              ? "bg-white text-pink-600 shadow-xs scale-[1.02]" 
              : "text-indigo-100 hover:bg-indigo-600"
          }`}
        >
          <Sparkles className="h-4 w-4 text-pink-300 animate-pulse" />
          <span>AI Ghép Nối Nhu Cầu</span>
          <span className="rounded-full bg-pink-100 text-pink-600 text-[9px] px-1.5 py-0.2 animate-bounce">Tinder</span>
        </button>

        {/* Tab 3 */}
        <button
          onClick={() => {
            setInnerTab("cobuy");
            fetchCoBuys();
          }}
          className={`flex-1 min-w-[124px] rounded-xl py-3 px-2 text-center text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            innerTab === "cobuy" 
              ? "bg-white text-emerald-600 shadow-xs scale-[1.02]" 
              : "text-indigo-100 hover:bg-indigo-600"
          }`}
        >
          <Users className="h-4 w-4 text-emerald-500" />
          <span>Smart Gom Mua</span>
          <span className="rounded-full bg-emerald-100 text-emerald-600 text-[9px] px-1.5 py-0.2">Điểm Vàng</span>
        </button>

      </div>

      {/* RENDER INNER TAB 1: procurement query board */}
      <AnimatePresence mode="wait">
        {innerTab === "wanted" && (
          <motion.div
            key="wanted-feed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Header intro & control */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-1.5">
                  <GraduationCap className="h-5 w-5 text-indigo-600" />
                  Bản tin tìm đồ của Sinh Viên toàn quốc
                </h3>
                <p className="text-xs text-gray-500 max-w-2xl leading-relaxed">
                  Bạn có đồ cũ nhàn rỗi trong phòng trọ? Hãy lướt xem các tin tìm mua của bạn bè dưới đây và trực tiếp click bán cho họ, giải phóng khoảng trống phòng trọ nhận tiền ngay!
                </p>
              </div>

              <button
                onClick={() => setShowForm(!showForm)}
                className="shrink-0 flex items-center justify-center gap-1.5 rounded-xl bg-indigo-650 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{showForm ? "Đóng form" : "Báo nhu cầu tìm đồ"}</span>
              </button>
            </div>

            {/* Wanted Form Post */}
            {showForm && (
              <form 
                onSubmit={handleSubmitWanted} 
                className="rounded-2xl border-2 border-indigo-200/60 bg-indigo-50/20 p-5 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200"
              >
                <h4 className="text-xs font-black text-indigo-900 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  Bạn cần tìm món đồ gì? AI sẽ tức tốc khớp nối
                </h4>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Tiêu đề nhu cầu *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Cần mua lại xe máy Wave Alpha hoặc Sirius có giấy đi học xa..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-950 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Mô tả chi tiết (Tình trạng đồ dùng, cơ sở giảng đường/khu vực cần nhận)</label>
                    <textarea
                      rows={2}
                      placeholder="Mô tả chi tiết giúp người thanh lý tự tìm đến bạn nhanh hơn. Ví dụ: Cần giáo trình kinh tế vĩ mô NEU bản màu k64 trở đi, mình ở khu vực Xuân Thủy Cầu Giấy..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Ngân sách thấp nhất bạn trả nổi (đ)</label>
                    <input
                      type="number"
                      placeholder="0 nếu không quan trọng"
                      value={budgetMin || ""}
                      onChange={(e) => setBudgetMin(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Ngân sách tối đa trần chi *</label>
                    <input
                      type="number"
                      required
                      placeholder="Mức kịch trần bạn mua được (ví dụ: 150000)"
                      value={budgetMax || ""}
                      onChange={(e) => setBudgetMax(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider font-mono">Danh mục đồ đạc</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategoryType)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-950 focus:border-indigo-500"
                    >
                      <option value="educational">Giáo trình & Sách học tập</option>
                      <option value="technology">Laptop & Đồ công nghệ</option>
                      <option value="household">Đồ gia dụng & Phòng trọ</option>
                      <option value="transport">Xe cộ & Xe đạp sinh viên</option>
                      <option value="other">Thanh lý khác</option>
                    </select>
                  </div>
                </div>

                {errorText && (
                  <div className="flex items-center gap-2 rounded-xl bg-orange-50 p-3 text-xs text-orange-800 border border-orange-100">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <span>{errorText}</span>
                  </div>
                )}

                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs text-gray-600 hover:bg-gray-50 font-medium"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2 text-xs font-black text-white shadow-md shadow-indigo-150 active:scale-95 transition-all"
                  >
                    Phát tán tin tìm đồ
                  </button>
                </div>
              </form>
            )}

            {/* List wanted items */}
            <div className="space-y-4">
              {wantedItems.length > 0 ? (
                wantedItems.map((wanted) => (
                  <div
                    key={wanted.id}
                    className="group relative rounded-2xl border border-gray-150/70 bg-white p-5 shadow-xs hover:border-indigo-300 hover:shadow-xs transition-all duration-200"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider font-mono">
                            {getCategoryLabel(wanted.category)}
                          </span>
                          <span className="text-[11px] text-gray-650 flex items-center gap-1">
                            Người cần: <strong className="text-gray-900 font-bold">{wanted.studentName}</strong>
                            {wanted.isVerifiedStudent && (
                              <Check className="h-3 w-3 bg-emerald-500 rounded-full text-white p-0.5" title="Sinh viên đã duyệt" />
                            )}
                          </span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1 font-mono">
                            <Clock className="h-3 w-3" />
                            {new Date(wanted.createdAt).toLocaleDateString("vi-VN")}
                          </span>
                        </div>

                        <h4 className="text-base font-black text-gray-950 group-hover:text-indigo-650 transition-colors">
                          {wanted.title}
                        </h4>

                        <p className="text-xs text-gray-600 leading-relaxed max-w-2xl font-normal">
                          {wanted.description}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end justify-between self-stretch shrink-0 min-w-[170px] mt-2 sm:mt-0">
                        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5 text-center sm:text-right">
                          <span className="text-[8.5px] uppercase tracking-wider font-mono font-bold text-emerald-600 block mb-0.5">NGÂN SÁCH TRẦN SẴN SÀNG:</span>
                          <p className="text-sm font-black text-emerald-800 font-mono">
                            {wanted.budgetMin > 0 ? `${formatPrice(wanted.budgetMin)} - ` : ""}
                            {formatPrice(wanted.budgetMax)}
                          </p>
                        </div>

                        <button
                          onClick={() => onOfferItem(wanted)}
                          className="mt-3 flex items-center justify-center gap-1 rounded-xl bg-gray-950 hover:bg-gray-900 px-4 py-2.5 text-[11px] font-bold text-white shadow-xs hover:shadow-md transition-all active:scale-97 cursor-pointer"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                          <span>Tôi có món này thanh lý!</span>
                        </button>
                      </div>

                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 rounded-2xl bg-white border border-gray-100 text-gray-400">
                  <Compass className="h-8 w-8 mx-auto text-gray-300 animate-spin" />
                  <p className="mt-2 text-xs">Chưa có tin cần đồ nào đang treo.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* RENDER INNER TAB 2: AI Matchmaker Tinder Cards */}
        {innerTab === "match" && (
          <motion.div
            key="matchmaker-feed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Summary details */}
            <div className="bg-gradient-to-r from-pink-500/10 to-indigo-500/10 rounded-2xl border-2 border-pink-200/50 p-5 shadow-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-mono">
                🔥 AI CO-MATCHING SYSTEM
              </span>
              <h3 className="text-base font-black text-gray-950 mt-2">
                Trình Ghép Nối Tinder Nhu Cầu Mua & Bán của Sinh Viên
              </h3>
              <p className="text-xs text-gray-650 mt-1 leading-relaxed max-w-2xl">
                Hệ thống AI tự động quét dữ liệu, phân loại mác tin cần tìm của bạn và đối chiếu thời gian thực với sản phẩm đang có của các sinh viên khác trong cùng giảng đường. Thích thì quẹt phải làm quen giao dịch ngay!
              </p>
            </div>

            {loadingMatches ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <Sparkles className="h-8 w-8 mx-auto text-pink-500 animate-spin" />
                <p className="text-xs text-gray-400 mt-2">AI đang rà soát dữ liệu đối ứng...</p>
              </div>
            ) : matches.length > 0 && currentMatchIndex < matches.length ? (
              <div className="flex flex-col items-center justify-center py-4">
                
                {/* Swipeable cards holder */}
                <div className="w-full max-w-md relative h-[480px]">
                  
                  {/* Card item */}
                  {matches.slice(currentMatchIndex, currentMatchIndex + 1).map((match) => (
                    <motion.div
                      key={match.id}
                      layoutId={`match-card-${match.id}`}
                      initial={{ scale: 0.95, opacity: 0, rotate: 1 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.9, opacity: 0, x: -100 }}
                      className="absolute inset-0 bg-white rounded-3xl border-3 border-indigo-100 shadow-xl p-5 flex flex-col justify-between overflow-hidden"
                    >
                      {/* Match percentage circular badge */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-indigo-600 text-white rounded-2xl px-3 py-1 shadow-md flex items-center gap-1 scale-105">
                        <Sparkles className="h-3 w-3 text-yellow-300" />
                        <span className="text-xs font-mono font-black">{match.matchScore}% TRÙNG KHỚP IP</span>
                      </div>

                      <div className="space-y-4">
                        
                        {/* 2-way Connection Visualization */}
                        <div className="flex items-center justify-between bg-violet-50/50 p-3 rounded-2xl border border-indigo-100/40">
                          
                          {/* Buyer Side */}
                          <div className="flex items-center gap-2 max-w-[45%] text-left">
                            <img 
                              src={match.buyerAvatar} 
                              alt={match.buyerName} 
                              className="h-8 w-8 rounded-full border-2 border-indigo-400 shrink-0 bg-white"
                            />
                            <div className="overflow-hidden">
                              <p className="text-[10px] font-black leading-tight text-indigo-700 uppercase tracking-wider font-mono">Người Cần</p>
                              <p className="text-[11px] font-bold text-gray-905 truncate">{match.buyerName.split(" ")[0]} ({match.buyerName.split("(")[1]?.replace(")", "") || "SV"})</p>
                            </div>
                          </div>

                          <div className="h-[1px] flex-1 bg-gradient-to-r from-indigo-500 to-pink-500 relative flex items-center justify-center">
                            <span className="absolute text-[9px] bg-indigo-50 border border-indigo-100 rounded-full px-1.5 text-indigo-700 font-bold font-mono">AI</span>
                          </div>

                          {/* Seller Side */}
                          <div className="flex items-center gap-2 max-w-[45%] text-right justify-end ml-auto">
                            <div className="overflow-hidden">
                              <p className="text-[10px] font-black leading-tight text-pink-600 uppercase tracking-wider font-mono">Người Bán</p>
                              <p className="text-[11px] font-bold text-gray-905 truncate">{match.sellerName.split(" ")[0]} ({match.sellerName.split("(")[1]?.replace(")", "") || "SV"})</p>
                            </div>
                            <img 
                              src={match.sellerAvatar} 
                              alt={match.sellerName} 
                              className="h-8 w-8 rounded-full border-2 border-pink-400 shrink-0 bg-white"
                            />
                          </div>

                        </div>

                        {/* Matching product & wanted descriptions */}
                        <div className="space-y-2 mt-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Nhu cầu đã tìm kiếm:</p>
                          <h4 className="text-xs font-black text-indigo-800 line-clamp-1">{match.wantedItemTitle}</h4>
                          <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed bg-gray-50 p-2.5 rounded-xl border border-gray-100">{match.wantedItemDesc}</p>
                        </div>

                        {/* Seller corresponding asset card */}
                        <div className="p-3 border border-pink-100 bg-pink-50/10 rounded-2xl flex items-center gap-3">
                          <img 
                            src={match.sellingItemImage} 
                            alt={match.sellingItemTitle} 
                            className="h-14 w-14 rounded-xl object-cover shrink-0 border border-pink-200"
                          />
                          <div className="overflow-hidden flex-1">
                            <p className="text-[9px] font-bold text-pink-600 uppercase tracking-widest font-mono">Bài đăng có sẵn</p>
                            <h5 className="text-xs font-black text-gray-900 truncate">{match.sellingItemTitle}</h5>
                            <p className="text-xs font-black text-emerald-700 font-mono mt-0.5">{formatPrice(match.sellingItemPrice)}</p>
                          </div>
                        </div>

                      </div>

                      {/* AI logic rationale description */}
                      <div className="my-3 p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                        <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">
                          <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-spin" />
                          <span>Thẩm Định Khớp Nhu Cầu AI:</span>
                        </div>
                        <p className="text-[10.5px] text-indigo-950 mt-1.5 leading-relaxed font-semibold">
                          &ldquo;{match.aiReason}&rdquo;
                        </p>
                      </div>

                      {/* Controls Tinder */}
                      <div className="flex items-center justify-around gap-4 pt-2">
                        
                        {/* Skip */}
                        <button
                          onClick={() => handleSwipeMatch("dislike", match)}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-205 hover:text-gray-700 transition-all shadow-md active:scale-90 cursor-pointer"
                          title="Bỏ qua"
                        >
                          <X className="h-5 w-5" />
                        </button>

                        {/* Match Chat and Connect */}
                        <button
                          onClick={() => handleSwipeMatch("like", match)}
                          className="flex-1 flex h-11 shrink-0 items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-pink-500 to-indigo-600 font-bold text-xs text-white shadow-lg shadow-pink-100 active:scale-95 transition-all cursor-pointer"
                          title="Kết nối Match!"
                        >
                          <Heart className="h-4 w-4 fill-white text-white animate-pulse" />
                          <span>KHỚP NHU CẦU NGAY</span>
                        </button>

                      </div>

                    </motion.div>
                  ))}

                </div>

                <p className="text-xs text-gray-400 mt-6 font-mono">
                  Mẹo: Quẹt đắc chí tìm thêm nhiều cơ hội khớp cặp đại học khác.
                </p>

              </div>
            ) : (
              <div className="text-center py-12 rounded-2xl bg-white border border-gray-100 text-gray-400">
                <Sparkles className="h-8 w-8 mx-auto text-pink-400 animate-bounce" />
                <p className="mt-2 text-xs">Chưa có gợi ý khớp đôi nhu cầu nào hoàn chỉnh. Hãy đăng thêm nhu cầu tìm kiếm để AI học tập!</p>
              </div>
            )}
          </motion.div>
        )}

        {/* RENDER INNER TAB 3: Smart Co-buy / Group Buy Hub */}
        {innerTab === "cobuy" && (
          <motion.div
            key="cobuy-feed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Intro layout */}
            <div className="bg-gradient-to-r from-emerald-500/10 via-emerald-600/5 to-white rounded-2xl border-2 border-emerald-200/40 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider font-mono">
                  💸 GIẢM GIÁ SỈ TIẾT KIỆM TỐI ĐA
                </span>
                <h3 className="text-base font-black text-gray-950 mt-1">
                  Trạm Gom Mua Thông Minh - Sinh Viên Đoàn Kết
                </h3>
                <p className="text-xs text-gray-650 leading-relaxed max-w-2xl font-semibold">
                  Mua lẻ đắt đỏ? Cùng rủ rê gom nhóm mua sỉ giáo trình, sắm quạt điện, bếp gas du lịch giá gốc đại lý chiết khấu sỉ lên tới 40% cực dã man! Đủ số thành viên 🔔 Chuông reo phát mã voucher đặc quyền.
                </p>
              </div>

              <button
                onClick={() => setShowCoBuyForm(!showCoBuyForm)}
                className="shrink-0 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-black text-white hover:bg-emerald-700 shadow-md shadow-emerald-100 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{showCoBuyForm ? "Đóng form" : "Gom mua chung mới"}</span>
              </button>
            </div>

            {/* Co Buy Form Post */}
            {showCoBuyForm && (
              <form 
                onSubmit={handleSubmitCoBuy} 
                className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/10 p-5 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200"
              >
                <h4 className="text-xs font-black text-emerald-900 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-emerald-600" />
                  Phát tin kêu gọi gom mua chung sỉ
                </h4>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Quyết tâm gom sản phẩm gì? *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Gom nhóm mua Giáo trình Nguyên lý Marketing sỉ nxb..."
                      value={coBuyTitle}
                      onChange={(e) => setCoBuyTitle(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-950 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Mô tả và Đàm phán giảm bớt ntn?</label>
                    <textarea
                      rows={2}
                      placeholder="Nhà sách chiết khấu 30% khi đủ 10 người in chung, quạt Xiaomi giảm sỉ đại lý Cầu Giấy khi đủ 5 người..."
                      value={coBuyDesc}
                      onChange={(e) => setCoBuyDesc(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Giá khi mua 1 mình lẻ (đ) *</label>
                    <input
                      type="number"
                      required
                      placeholder="Ví dụ: 150000"
                      value={coBuyPrice || ""}
                      onChange={(e) => setCoBuyPrice(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Giá GIẢM SĨ khi ĐỦ người (đ) *</label>
                    <input
                      type="number"
                      required
                      placeholder="Ví dụ: 95000"
                      value={coBuyDiscountPrice || ""}
                      onChange={(e) => setCoBuyDiscountPrice(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Số sinh viên tối thiểu cần có gom sỉ *</label>
                    <input
                      type="number"
                      required
                      min={2}
                      max={100}
                      placeholder="Ví dụ: 10"
                      value={coBuyTarget || ""}
                      onChange={(e) => setCoBuyTarget(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider font-mono">Danh mục chính</label>
                    <select
                      value={coBuyCategory}
                      onChange={(e) => setCoBuyCategory(e.target.value as CategoryType)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-950 focus:border-emerald-500"
                    >
                      <option value="educational">Giáo trình & Sách ôn thi</option>
                      <option value="technology">Laptop & Kỹ thuật điện tử</option>
                      <option value="household">Đồ phòng ở & Gia dụng trọ</option>
                      <option value="transport">Xe máy & Xe đạp đi học</option>
                      <option value="other">Thiết bị mảng khác</option>
                    </select>
                  </div>
                </div>

                {coBuyError && (
                  <div className="flex items-center gap-2 rounded-xl bg-orange-50 p-3 text-xs text-orange-850 border border-orange-100">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <span>{coBuyError}</span>
                  </div>
                )}

                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowCoBuyForm(false)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs text-gray-600 font-medium hover:bg-gray-50"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2 text-xs font-black text-white shadow-md active:scale-95 transition-all"
                  >
                    Kích hoạt Gom Mua
                  </button>
                </div>
              </form>
            )}

            {/* CoBuy List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {coBuyItems.map((group) => {
                const percent = Math.min(Math.round((group.currentMembers / group.targetMembers) * 100), 100);
                const isCompleted = group.status === "completed" || percent >= 100;
                const hasJoined = group.joinedUserIds.includes(currentUser.id);

                return (
                  <div 
                    key={group.id}
                    className={`rounded-2xl border-2 p-5 bg-white shadow-xs relative flex flex-col justify-between transition-all duration-200 ${
                      isCompleted 
                        ? "border-emerald-250 bg-emerald-50/5/30 hover:border-emerald-400" 
                        : "border-gray-100 hover:border-indigo-300"
                    }`}
                  >
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                      {isCompleted ? (
                        <span className="rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 uppercase tracking-wider font-mono flex items-center gap-1 animate-pulse">
                          <CheckCircle2 className="h-3 w-3" />
                          GOM THÀNH CÔNG 🔔
                        </span>
                      ) : (
                        <span className="rounded-full bg-orange-100 border border-indigo-200 text-indigo-700 text-[10px] font-black px-2.5 py-0.5 uppercase tracking-wider font-mono flex items-center gap-1">
                          ĐANG PHÁT ĐỘNG
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      {/* Product display */}
                      <div className="flex gap-3">
                        <img 
                          src={group.image} 
                          alt={group.title} 
                          className="h-16 w-16 rounded-xl object-cover shrink-0 border border-gray-100 shadow-inner"
                        />
                        <div className="overflow-hidden space-y-1">
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                            {getCategoryLabel(group.category)}
                          </span>
                          <h4 className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                            {group.title}
                          </h4>
                        </div>
                      </div>

                      {/* Organizer Details */}
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                        <img 
                          src={group.creatorAvatar} 
                          alt={group.creatorName} 
                          className="w-4 h-4 rounded-full"
                        />
                        <span>Khởi xướng bởi: <strong>{group.creatorName}</strong></span>
                      </div>

                      <p className="text-xs text-gray-650 leading-relaxed font-normal line-clamp-3">
                        {group.description}
                      </p>

                      {/* Price tag comparisons */}
                      <div className="bg-gray-50 rounded-xl p-2.5 border border-gray-100 flex items-center justify-around text-center gap-2">
                        <div>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono">Mua 1 mình</p>
                          <p className="text-[11px] font-serif line-through text-gray-450">{formatPrice(group.price)}</p>
                        </div>
                        <div className="h-5 w-[1px] bg-gray-200" />
                        <div>
                          <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest font-mono">Gom Mua Sỉ </p>
                          <p className="text-sm font-black text-emerald-700 font-mono scale-110">{formatPrice(group.discountPrice)}</p>
                        </div>
                        <div className="h-5 w-[1px] bg-gray-200" />
                        <div>
                          <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest font-mono">Tiết kiệm</p>
                          <p className="text-[11px] font-black text-indigo-700 font-mono">-{Math.round(((group.price - group.discountPrice) / group.price) * 100)}%</p>
                        </div>
                      </div>

                      {/* Progression limits */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-gray-500 font-bold font-mono">
                          <span>Tiến độ nhóm:</span>
                          <span className={isCompleted ? "text-emerald-600" : "text-indigo-600"}>
                            {group.currentMembers} / {group.targetMembers} sinh viên ({percent}%)
                          </span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-150">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${percent}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              isCompleted 
                                ? "bg-gradient-to-r from-emerald-400 to-emerald-600" 
                                : "bg-gradient-to-r from-indigo-500 to-indigo-700"
                            }`}
                          />
                        </div>
                      </div>

                    </div>

                    <div className="pt-4 flex self-stretch justify-end">
                      {isCompleted ? (
                        <div className="w-full text-center py-2 bg-emerald-50 border border-emerald-100 rounded-xl text-[10.5px] font-black text-emerald-800">
                          🎉 NHÓM HOÀN THÀNH - MỨC GIÁ GIẢM ĐÃ KHÓA !
                        </div>
                      ) : hasJoined ? (
                        <div className="w-full text-center py-2 border-2 border-indigo-150 rounded-xl text-[11px] font-bold text-indigo-700 bg-indigo-50/20">
                          ✓ ĐÃ THAM GIA (Chờ thêm sinh viên khác quẹt bớt)
                        </div>
                      ) : (
                        <button
                          onClick={() => handleJoinCoBuy(group.id, group.title, group.currentMembers, group.targetMembers)}
                          className="w-full flex items-center justify-center gap-1 rounded-xl bg-indigo-650 hover:bg-indigo-700 py-2.5 text-xs font-black text-white hover:text-white shadow-md active:scale-95 transition-all cursor-pointer select-none"
                        >
                          <Users className="h-4 w-4 text-indigo-300" />
                          <span>MUA CHUNG SĨ CÙNG ANH EM</span>
                        </button>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
