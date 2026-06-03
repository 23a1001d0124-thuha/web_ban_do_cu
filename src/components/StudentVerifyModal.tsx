import { useState, useRef, useEffect } from "react";
import { X, Camera, ShieldCheck, Sparkles, Loader2, AlertCircle, RefreshCw, Layers } from "lucide-react";
import { StudentInfo } from "../types";

interface StudentVerifyModalProps {
  onClose: () => void;
  onVerificationSuccess: (studentInfo: StudentInfo) => void;
  currentUser: {
    name: string;
    isVerifiedStudent: boolean;
    studentInfo: StudentInfo | null;
  };
}

export default function StudentVerifyModal({ onClose, onVerificationSuccess, currentUser }: StudentVerifyModalProps) {
  const [useCamera, setUseCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [fullName, setFullName] = useState(currentUser.name || "");
  const [chosenUniPreset, setChosenUniPreset] = useState("Đại học Bách Khoa Hà Nội");

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Ready-to-use mock Vietnamese student cards to let users test instantly without uploading real IDs
  const studentCardPresets = [
    {
      name: "Thẻ Bách Khoa (Nguyễn Lâm)",
      url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=60", // using standard safe URL
      uni: "Đại học Bách Khoa Hà Nội",
      mSV: "20182901",
      stdName: "Nguyễn Lâm Hoàng"
    },
    {
      name: "Thẻ Kinh Tế (Đỗ Thùy Mai)",
      url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&auto=format&fit=crop&q=60",
      uni: "Đại học Kinh tế Quốc dân",
      mSV: "11204095",
      stdName: "Đỗ Thùy Mai"
    }
  ];

  // Camera capture toggle handler
  useEffect(() => {
    if (useCamera) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error("Camera access failed:", err);
          setErrorText("Không thể mở Webcam. Bạn vui lòng sử dụng phương pháp chọn thẻ mẫu ở trên để kiểm tra nhé!");
          setUseCamera(false);
        });
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [useCamera]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        setCapturedImage(dataUrl);
        setUseCamera(false);
        stopCamera();
      }
    }
  };

  const handleSelectPreset = (preset: typeof studentCardPresets[0]) => {
    setCapturedImage(preset.url);
    setFullName(preset.stdName);
    setChosenUniPreset(preset.uni);
    setErrorText("");
  };

  // Submit parsed base64 image or preset to server AI
  const handleVerify = async () => {
    if (!capturedImage) {
      setErrorText("Vui lòng chụp ảnh thẻ sinh viên hoặc chọn 1 thẻ mẫu.");
      return;
    }
    setErrorText("");
    setIsVerifying(true);

    try {
      const response = await fetch("/api/verify-student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idCardImage: capturedImage,
          studentName: fullName,
          universityInput: chosenUniPreset
        })
      });

      if (!response.ok) {
        throw new Error("Xác thực thất bại.");
      }

      const result = await response.json();
      if (result.success && result.verifiedStudent) {
        onVerificationSuccess(result.verifiedStudent);
      } else {
        setErrorText("Thẻ không rõ ràng hoặc không chiết xuất được. Hãy thử lại.");
      }
    } catch (err) {
      console.error(err);
      setErrorText("Gặp sự cố kết nối tới máy chủ AI.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Title row */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5.5 w-5.5 text-indigo-600" />
            <h2 className="text-base font-black text-gray-900">Xác thực Sinh Viên Quốc Gia bằng AI</h2>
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

        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {currentUser.isVerifiedStudent ? (
            /* Already Verified Status Display */
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-500/10">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-gray-950">Tài khoản Sinh Viên Đã Xác Minh</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Danh tính của bạn đã được đối soát chính xác với thẻ sinh viên quốc gia thông qua OCR Gemini. Bạn đã mở khóa huy hiệu xanh tăng 5 lần độ tin cậy!
                </p>
              </div>

              {currentUser.studentInfo && (
                <div className="mx-auto max-w-sm rounded-2xl border border-emerald-100 bg-emerald-50/25 p-4 text-left space-y-2 text-xs">
                  <div className="flex justify-between border-b pb-1.5 border-emerald-100">
                    <span className="text-gray-500">Họ và tên:</span>
                    <strong className="text-gray-900">{currentUser.studentInfo.fullName}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-1.5 border-emerald-100">
                    <span className="text-gray-500">Mã số sinh viên (MSSV):</span>
                    <strong className="text-indigo-600 font-mono">{currentUser.studentInfo.studentId}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-1.5 border-emerald-100">
                    <span className="text-gray-500">Trường đại học:</span>
                    <strong className="text-gray-900">{currentUser.studentInfo.university}</strong>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-gray-400">Thời điểm xác thực:</span>
                    <span className="text-gray-400 font-mono">{new Date(currentUser.studentInfo.verifiedAt).toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Verification Forms */
            <div className="space-y-4">
              <div className="bg-indigo-50/50 rounded-2xl border border-indigo-100/50 p-4 space-y-2 text-xs text-indigo-900 leading-relaxed">
                <span className="font-extrabold uppercase tracking-wider text-[10px] text-indigo-700 block flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Bạn muốn tăng tốc thanh lý đồ trong 3 ngày?
                </span>
                Xác minh sinh viên giúp tăng độ tin cậy của tài khoản đến 100%. Sinh viên khóa dưới cực kỳ yên tâm giao dịch mà không hoang mang sợ lừa đảo cọc tiền!
              </div>

              {/* Sample card presets selector for instant testing */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono block">Cách nhanh: Chọn từ thẻ mẫu (Để Test hệ thống)</label>
                <div className="grid grid-cols-2 gap-2">
                  {studentCardPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className="border rounded-2xl p-2.5 text-left hover:border-indigo-500 hover:bg-indigo-50/20 transition-all flex items-start gap-2"
                    >
                      <Layers className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-gray-900 truncate">{preset.name}</p>
                        <p className="text-[9px] text-gray-500 truncate">{preset.uni}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Webcam Option */}
              <div className="space-y-2 border-t border-gray-100 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">Cách chụp: Webcam trực tiếp</span>
                  <button
                    type="button"
                    onClick={() => {
                      setUseCamera(!useCamera);
                      setCapturedImage(null);
                    }}
                    className="flex items-center gap-1 rounded-lg bg-gray-100 hover:bg-gray-200 px-2.5 py-1 text-[10px] font-bold text-gray-700 transition-all cursor-pointer"
                  >
                    <Camera className="h-3 w-3" />
                    {useCamera ? "Tắt Camera" : "Mở Webcam Chụp"}
                  </button>
                </div>

                {useCamera && (
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-gray-950 border">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-red-600 p-3 text-white hover:bg-red-700 shadow-md transition-all cursor-pointer"
                      title="Chụp ảnh thẻ"
                    >
                      <Camera className="h-5 w-5" />
                    </button>
                  </div>
                )}

                {/* Picture Preview */}
                {capturedImage && (
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-gray-50 border p-1 border-indigo-200">
                    <img
                      src={capturedImage}
                      alt="Captured source"
                      className="h-full w-full object-contain rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      onClick={() => setCapturedImage(null)}
                      className="absolute top-3 right-3 rounded-xl bg-gray-900/65 hover:bg-gray-900 text-white p-1 text-[10px] font-mono font-bold"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Name field (to help the AI match) */}
              <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono block">Nhập họ & tên sinh viên</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-1.5 text-xs text-gray-950 focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono block">Chọn cơ sở trường</label>
                  <input
                    type="text"
                    value={chosenUniPreset}
                    onChange={(e) => setChosenUniPreset(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-1.5 text-xs text-gray-950 focus:border-indigo-500"
                  />
                </div>
              </div>

              {errorText && (
                <div className="rounded-xl bg-rose-50 p-3 flex items-start gap-2 text-xs text-rose-700 border border-rose-100">
                  <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Bỏ qua
                </button>
                <button
                  type="button"
                  id="submit-verify-btn"
                  disabled={isVerifying || !capturedImage}
                  onClick={handleVerify}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-40 transition-all cursor-pointer"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      <span>AI đang phân tách thẻ...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-white" />
                      <span>Xác thực bằng AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
