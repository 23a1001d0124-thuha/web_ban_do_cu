import React, { useState, useEffect } from "react";
import { X, CheckCircle, ShieldCheck, CreditCard, Sparkles, AlertCircle, Copy, Check } from "lucide-react";
import { Item } from "../types";

interface InvoiceModalProps {
  invoiceItems: Item[];
  onClose: () => void;
  onPaymentSuccess: (items: Item[]) => void;
}

export default function InvoiceModal({ invoiceItems, onClose, onPaymentSuccess }: InvoiceModalProps) {
  const [paymentFinished, setPaymentFinished] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const invoiceId = `INV-${Date.now().toString().substring(7)}`;

  const totalOriginal = invoiceItems.reduce((acc, curr) => acc + (curr.originalPrice || curr.price), 0);
  const totalAmount = invoiceItems.reduce((acc, curr) => acc + curr.price, 0);
  const totalSavings = totalOriginal > totalAmount ? totalOriginal - totalAmount : 0;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    // Simulate real bank checking latency
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentFinished(true);
    }, 1800);
  };

  const handleFinish = () => {
    onPaymentSuccess(invoiceItems);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-black text-gray-900">Hóa Đơn Thanh Toán Giao Dịch</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Body */}
        <div className="p-6 overflow-y-auto max-h-[80vh]">
          {!paymentFinished ? (
            <div className="space-y-5">
              
              {/* Alert Warning */}
              <div className="flex gap-2.5 rounded-2xl bg-amber-50 border border-amber-200/50 p-4 text-xs text-amber-800 leading-relaxed">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5 animate-pulse" />
                <div>
                  <span className="font-extrabold text-amber-950 uppercase tracking-wider block mb-1">Cảnh báo bảo mật AI scam guardian:</span>
                  Hệ thống khuyên khích thanh toán qua QR để giữ lại bằng chứng chuyển khoản. Không bấm vào bất kỳ link lạ nào ngoài biên lai chính thống. Bạn học có thể quét mã QR mô phỏng phía dưới để khớp lệnh.
                </div>
              </div>

              {/* Bill Details */}
              <div className="rounded-2xl border border-gray-150 p-4 space-y-3 bg-gray-50/50">
                <div className="flex justify-between items-center pb-2.5 border-b border-gray-150 text-xs">
                  <div>
                    <span className="text-gray-400 font-mono">Mã hóa đơn:</span>
                    <p className="font-extrabold text-gray-900 font-mono text-xs">{invoiceId}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400">Ngày tạo:</span>
                    <p className="font-semibold text-gray-950">{new Date().toLocaleDateString("vi-VN")}</p>
                  </div>
                </div>

                {/* Items detailed counts */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-black tracking-wider text-gray-450 block font-mono">Vật phẩm giao lịch ({invoiceItems.length})</span>
                  {invoiceItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs">
                      <span className="text-gray-800 font-bold truncate max-w-[70%]">{item.title}</span>
                      <span className="font-semibold text-gray-950 font-mono shrink-0">{(item.price).toLocaleString("vi-VN")} đ</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-150 pt-3 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-500 font-mono">
                    <span>Giá trị gốc khi mua mới:</span>
                    <span className="line-through">{(totalOriginal).toLocaleString("vi-VN")} đ</span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="flex justify-between text-emerald-700 font-extrabold">
                      <span>Tiết kiệm ngân sách sinh viên:</span>
                      <span>-{(totalSavings).toLocaleString("vi-VN")} đ</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-gray-900 pt-1.5 border-t border-dashed border-gray-200">
                    <span>Tổng khớp lệnh chuyển khoản:</span>
                    <span className="text-indigo-600 font-mono">{(totalAmount).toLocaleString("vi-VN")} đ</span>
                  </div>
                </div>
              </div>

              {/* VietQR Bank Transfer Simulator Widget - Highly Visual & Craft! */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-3xl border border-indigo-100 bg-indigo-50/15 p-4 items-center">
                
                {/* Simulated VietQR graphic with SVG */}
                <div className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-bl-lg font-mono">
                    VietQR simulator
                  </div>
                  
                  {/* Custom cute QR SVG image simulator */}
                  <svg viewBox="0 0 100 100" className="h-32 w-32 text-gray-900" fill="currentColor">
                    {/* Corners */}
                    <path d="M5,5 h20 v20 h-20 z M9,9 h12 v12 h-12 z" />
                    <path d="M75,5 h20 v20 h-20 z M79,9 h12 v12 h-12 z" />
                    <path d="M5,75 h20 v20 h-20 z M9,79 h12 v12 h-12 z" />
                    {/* Pattern noise */}
                    <rect x="15" y="30" width="8" height="8" />
                    <rect x="40" y="10" width="12" height="12" />
                    <rect x="60" y="40" width="10" height="15" />
                    <rect x="30" y="60" width="15" height="15" />
                    <rect x="60" y="70" width="20" height="8" />
                    <rect x="80" y="40" width="15" height="15" />
                    <rect x="45" y="40" width="8" height="8" />
                    <circle cx="50" cy="50" r="8" className="text-indigo-600" />
                  </svg>
                  
                  <span className="mt-2 text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono">Quét để nạp tiền nhanh</span>
                </div>

                {/* Bank account details and text fields */}
                <div className="space-y-2.5 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-mono">Ngân hàng thụ hưởng:</span>
                    <strong className="text-gray-850">MB BANK (Ngân hàng Quân Đội)</strong>
                  </div>

                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-mono">Số tài khoản:</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <strong className="text-gray-900 font-mono text-sm leading-none">2026112299</strong>
                      <button
                        onClick={() => copyToClipboard("2026112299", "stk")}
                        className="rounded-lg p-1 hover:bg-indigo-100 text-indigo-600 transition-all cursor-pointer"
                        title="Sao chép số tài khoản"
                      >
                        {copiedKey === "stk" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-mono">Chủ tài khoản:</span>
                    <strong className="text-gray-900">LÊ TUẤN TÚ</strong>
                  </div>

                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-mono">Nội dung chuyển khoản (Memo):</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <strong className="text-indigo-700 font-mono text-xs bg-indigo-50 border border-indigo-200/50 px-2 py-0.5 rounded-lg leading-none">
                        CHOCU {invoiceId} TT
                      </strong>
                      <button
                        onClick={() => copyToClipboard(`CHOCU ${invoiceId} TT`, "memo")}
                        className="rounded-lg p-1 hover:bg-indigo-100 text-indigo-600 transition-all cursor-pointer"
                        title="Sao chép nội dung chuyển khoản"
                      >
                        {copiedKey === "memo" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Submit panel */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <p className="text-[10px] text-gray-500 max-w-[60%] leading-relaxed">
                  * <strong>Khớp lệnh tự động</strong>: Tiền sẽ được giữ ở trung gian đảm bảo, bao test 3 ngày mới gửi cho người bán để chống lừa đảo.
                </p>
                
                <button
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-black text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-150 cursor-pointer disabled:opacity-50 flex items-center gap-1.5 shrink-0"
                >
                  {isProcessing && (
                    <svg className="animate-spin -ml-1 mr-1 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {isProcessing ? "Đang xác thực GD..." : "Tôi đã chuyển khoản"}
                </button>
              </div>

            </div>
          ) : (
            
            /* SUCCESS VIEW */
            <div className="py-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-md">
                <CheckCircle className="h-10 w-10" />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-xl font-black text-gray-900">Giao dịch thành công!</h3>
                <p className="text-xs text-gray-500 font-mono">Hóa đơn {invoiceId} • Đã thanh toán</p>
              </div>

              <div className="max-w-md mx-auto rounded-3xl border border-emerald-150 bg-emerald-50/20 p-5 space-y-3.5 text-xs text-left text-gray-700 leading-relaxed">
                <div className="flex gap-2 text-emerald-800 font-extrabold items-center">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                  <span>Cổng bảo đảm sinh viên an toàn:</span>
                </div>
                <p className="pl-6 text-gray-650">
                  - Hệ thống <strong>Trực tuyến AI</strong> đã khóa món đồ thanh lý này và xóa khỏi giao diện chính. Đảm bảo không có bạn học khác mua chồng loại.<br />
                  - Số tiền đã được tạm giữ an toàn. Vui lòng bấm hoàn tất, người bán sẽ chủ động nhắn tin hẹn giao hàng trực tiếp ngay lập tức tại giảng đường.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-center">
                <button
                  onClick={handleFinish}
                  className="rounded-xl bg-indigo-650 px-8 py-3 text-xs font-black text-white hover:bg-indigo-750 shadow-md transition-all cursor-pointer"
                >
                  Hoàn tất giao dịch
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
