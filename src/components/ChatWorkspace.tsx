import React, { useState, useRef, useEffect } from "react";
import { Chat, Message, UserProfile } from "../types";
import { Send, ShieldAlert, Sparkles, AlertCircle, TrendingDown, Clock, HelpCircle, X, ChevronLeft, ArrowLeft } from "lucide-react";

interface ChatWorkspaceProps {
  chats: Chat[];
  onSendMessage: (chatId: string, text: string) => Promise<any>;
  currentUser: UserProfile;
  onClose: () => void;
}

export default function ChatWorkspace({ chats, onSendMessage, currentUser, onClose }: ChatWorkspaceProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(chats[0]?.id || null);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find(c => c.id === selectedChatId) || chats[0];

  useEffect(() => {
    // Scroll chats to bottom when active chat updates
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChatId, activeChat?.messages?.length]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !activeChat) return;

    setIsSending(true);
    const msgText = inputText;
    setInputText("");

    try {
      await onSendMessage(activeChat.id, msgText);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  // Custom pre-made student quick negotiation buttons
  const quickNegotiations = [
    { text: "Bớt giá xăng xe 20K nha bạn?", prompt: "Chào bạn, món này fix nhẹ mình xin bớt tiền xăng xe đi lại tầm 20.000₫ được không ạ?" },
    { text: "Gặp trực tiếp ở Giảng Đường trường", prompt: "Sản phẩm này mình có thể hẹn gặp trực tiếp tại sảnh tòa nhà chính trường đại học để xem kỹ rồi thanh toán không?" },
    { text: "Cọc bảo hành 3 ngày", prompt: "Món này có bao test hay bảo hành trách nhiệm tầm 3 ngày lỗi gì mình trả lại được không bạn?" },
    { text: "Có bớt thêm cho SV Năm Nhất không?", prompt: "Mình là sinh viên năm nhất tiền nong hơi eo hẹp chút, không biết bạn có bớt thêm một chút hỗ trợ bạn học không ạ?" }
  ];

  const applyQuickMessage = (text: string) => {
    setInputText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-xs">
      <div className="relative flex h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Left column: Chats list (hidden on mobile if chat is opened) */}
        <div className={`w-full border-r border-gray-100 md:flex md:w-80 flex-col bg-gray-50/50 ${selectedChatId ? "hidden md:flex" : "flex"}`}>
          <div className="flex items-center justify-between border-b border-gray-100 bg-white p-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wide">Trò chuyện mua bán</h3>
            <button
              onClick={onClose}
              className="flex items-center gap-1 rounded-xl border border-gray-200 px-2.5 py-1.5 text-[10px] font-extrabold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all cursor-pointer"
              title="Quay về Chợ đồ cũ"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Trở về Chợ</span>
            </button>
          </div>

          {/* List scroll */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {chats.length > 0 ? (
              chats.map((chat) => {
                const isActive = chat.id === selectedChatId;
                return (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    className={`w-full rounded-2xl p-3.5 text-left transition-all flex gap-3 ${
                      isActive ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white hover:bg-gray-100 text-gray-900"
                    }`}
                  >
                    <img
                      src={chat.itemImage}
                      alt={chat.itemTitle}
                      className="h-10 w-10 rounded-xl object-cover border"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${isActive ? "text-white" : "text-gray-900"}`}>
                        {chat.itemTitle}
                      </p>
                      <p className={`text-[10px] items-center gap-1 mt-0.5 truncate flex ${isActive ? "text-indigo-100" : "text-gray-500"}`}>
                        Đối tác: <strong>{currentUser.id === chat.buyerId ? chat.sellerName : chat.buyerName}</strong>
                      </p>
                      <p className={`text-[9px] mt-1 truncate italic ${isActive ? "text-indigo-200" : "text-gray-400"}`}>
                        {chat.lastMessageText}
                      </p>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="text-center py-10 text-xs text-gray-400 font-medium">
                Chưa có cuộc hội thoại nào. Chọn sản phẩm bất kỳ và bấm &ldquo;Mua ngay&rdquo; để mặc cả mặc định!
              </div>
            )}
          </div>
        </div>

        {/* Right column: Active conversation thread */}
        <div className={`flex-1 flex flex-col bg-white ${!selectedChatId ? "hidden md:flex" : "flex"}`}>
          {activeChat ? (
            <>
              {/* Active Conversation Header */}
              <div className="flex items-center justify-between border-b border-gray-100 bg-white p-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => setSelectedChatId(null)} className="rounded-xl p-1 text-gray-400 hover:bg-gray-150 md:hidden">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <img
                    src={activeChat.itemImage}
                    alt={activeChat.itemTitle}
                    className="h-9 w-9 rounded-lg object-cover border"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{activeChat.itemTitle}</h4>
                    <p className="text-[10px] font-black text-indigo-600 font-mono">
                      Giá đàm phán: {activeChat.itemPrice.toLocaleString("vi-VN")} đ
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="flex items-center gap-1 rounded-xl border border-gray-200 px-2.5 py-1.5 text-[10px] font-extrabold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all cursor-pointer"
                  title="Quay về Chợ đồ cũ"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Trở về Chợ</span>
                </button>
              </div>

              {/* Safe Guard Guarddog Active Announcement Bar */}
              <div className="bg-amber-50/65 border-b border-amber-100 px-4 py-2.5 flex items-start gap-2.5">
                <ShieldAlert className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-[10.5px] leading-relaxed text-amber-800">
                  <strong>Cố vấn An Toàn AI Đang Khởi Động:</strong> Mọi tin nhắn sẽ được quét tự động bằng Gemini để ngăn chặn lừa đảo cọc trước, giả mạo bill ngân hàng, hoặctriệt tiêu các đường dẫn phishing đánh cắp nick định danh sinh viên.
                </div>
              </div>

              {/* Message Streams log container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30">
                {activeChat.messages.map((msg) => {
                  const isMe = msg.senderId === currentUser.id;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"} space-y-1`}>
                      
                      {/* Name card */}
                      <span className="text-[9px] font-bold text-gray-400 font-mono">
                        {isMe ? "Bạn" : (currentUser.id === activeChat.buyerId ? activeChat.sellerName : activeChat.buyerName)}
                      </span>

                      {/* Message Bubble text content */}
                      <div className={`rounded-2xl p-3 max-w-[80%] text-xs leading-relaxed ${
                        isMe
                          ? "bg-indigo-600 text-white shadow-sm rounded-tr-none"
                          : "bg-white border text-gray-900 shadow-xs rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>

                      {/* AI Guard Scanner Red Alarm Alert Bubble! - Super detail features */}
                      {msg.aiGuardAlert && (
                        <div className="max-w-[85%] rounded-xl bg-rose-50 border border-rose-200 p-2.5 flex items-start gap-2 text-[10px] text-rose-700 animate-bounce duration-1000 mt-1">
                          <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-extrabold uppercase tracking-wider text-[9px] block text-rose-800">CẢNH BÁO AN TOÀN AI:</span>
                            {msg.aiGuardAlert}
                          </div>
                        </div>
                      )}

                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              {/* Quick trade helper text triggers */}
              <div className="border-t border-gray-100 bg-white p-2.5 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
                {quickNegotiations.map((negotiation, index) => (
                  <button
                    key={index}
                    onClick={() => applyQuickMessage(negotiation.prompt)}
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-[10px] font-semibold text-indigo-700 hover:bg-indigo-100 transition-all cursor-pointer"
                  >
                    <TrendingDown className="h-3 w-3" />
                    {negotiation.text}
                  </button>
                ))}
              </div>

              {/* User inputs typing boundary */}
              <form onSubmit={handleSend} className="border-t border-gray-150 p-4 bg-white flex gap-2 items-center">
                <input
                  id="chat-user-message-input"
                  type="text"
                  placeholder="Gõ tin nhắn trao đổi mặc cả hoặc hẹn điểm gặp trường..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-950 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  id="chat-send-msg-btn"
                  disabled={isSending || !inputText.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 disabled:opacity-40 transition-all cursor-pointer"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <Sparkles className="h-10 w-10 text-indigo-200 mb-2" />
              <p className="text-xs">Chưa có phòng chat hoạt động. Hãy nhấp mua hàng để bắt đầu thương thảo!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
