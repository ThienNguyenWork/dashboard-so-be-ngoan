import React from 'react';
import { X, Calendar, Plus, Camera } from 'lucide-react';

interface StudentInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StudentInfoModal: React.FC<StudentInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#F3F4F6] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-[#2563EB] h-12 flex items-center justify-between px-4 text-white shrink-0 shadow-md">
        <h2 className="font-bold text-sm uppercase tracking-wide">THÔNG TIN HỌC SINH - SỔ BÉ NGOAN</h2>
        <button 
          onClick={onClose} 
          className="p-1.5 hover:bg-blue-700 rounded-full transition-colors bg-white/10"
        >
          <X size={18} />
        </button>
      </div>

      {/* Tab Bar */}
      <div className="bg-white border-b border-gray-200 px-6 pt-3 flex items-center gap-2 shrink-0">
        <button className="bg-[#2563EB] text-white px-4 py-2 text-sm font-medium rounded-t-lg flex items-center gap-2 shadow-sm">
          <Calendar size={16} />
          Năm học 2025-2026
        </button>
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded mb-1 transition-colors">
          <Plus size={18} />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6 pb-10">
          
          {/* Card 1: Thông tin cơ bản của bé */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-gray-800 font-bold text-base mb-6 border-l-4 border-blue-500 pl-3">
              Thông tin cơ bản của bé
            </h3>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Left: Image */}
              <div className="w-full md:w-64 flex flex-col gap-2">
                <span className="text-xs font-medium text-gray-600">Hình của bé</span>
                <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                  <Camera className="text-gray-400" size={24} />
                </div>
              </div>

              {/* Right: Inputs */}
              <div className="flex-1 grid grid-cols-1 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Món ăn yêu thích</label>
                  <input type="text" placeholder="Ví dụ: Cơm, cháo, bánh mì..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Màu sắc yêu thích</label>
                  <input type="text" placeholder="Ví dụ: Xanh, đỏ, vàng..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Đồ chơi yêu thích</label>
                  <input type="text" placeholder="Ví dụ: Xe hơi, búp bê, lego..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Thức ăn bé dị ứng</label>
                  <input type="text" placeholder="Ví dụ: Đậu phộng, tôm, cua..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Bé đã biết tự làm</label>
                  <input type="text" placeholder="Ví dụ: Tự xúc cơm, tự mặc quần áo, tự đánh răng..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Thông tin gia đình */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-gray-800 font-bold text-base mb-6 border-l-4 border-blue-500 pl-3">
              Thông tin gia đình
            </h3>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Left: Image */}
              <div className="w-full md:w-64 flex flex-col gap-2">
                <span className="text-xs font-medium text-gray-600">Hình gia đình</span>
                <div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                  <Camera className="text-gray-400" size={24} />
                </div>
              </div>

              {/* Right: Inputs */}
              <div className="flex-1 grid grid-cols-1 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Gia đình có bao nhiêu người?</label>
                  <input type="text" placeholder="Ví dụ: 4" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">Bé là con thứ mấy?</label>
                  <input type="text" placeholder="Ví dụ: 1" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400 font-light italic" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Thông tin chi tiết gia đình */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-gray-800 font-bold text-base mb-6 border-l-4 border-blue-500 pl-3">
              Thông tin chi tiết gia đình
            </h3>
            
            <div className="space-y-8">
              {/* Mother Info */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-700">Thông tin mẹ</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Họ và tên mẹ</label>
                        <input type="text" defaultValue="Nguyễn Thuỳ Trinh" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Nghề nghiệp</label>
                        <input type="text" defaultValue="Công nhân" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Trình độ học vấn</label>
                        <input type="text" placeholder="Trình độ học vấn mẹ" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Số điện thoại</label>
                        <input type="text" placeholder="Số điện thoại mẹ" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Email <span className="text-[10px] text-gray-400 font-normal">(không bắt buộc)</span></label>
                        <input type="text" placeholder="Email mẹ" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Nơi công tác</label>
                        <input type="text" placeholder="Nơi công tác mẹ" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                </div>
              </div>

              {/* Father Info */}
              <div className="space-y-4 pt-2">
                <h4 className="text-sm font-medium text-gray-700">Thông tin cha</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Họ và tên cha</label>
                        <input type="text" defaultValue="Lê Bá Hoàn" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Nghề nghiệp</label>
                        <input type="text" defaultValue="Tự do" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Trình độ học vấn</label>
                        <input type="text" placeholder="Trình độ học vấn cha" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Số điện thoại</label>
                        <input type="text" placeholder="Số điện thoại cha" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Email <span className="text-[10px] text-gray-400 font-normal">(không bắt buộc)</span></label>
                        <input type="text" placeholder="Email cha" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-medium text-gray-600">Nơi công tác</label>
                        <input type="text" placeholder="Nơi công tác cha" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
                    </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Thông tin địa chỉ */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-gray-800 font-bold text-base mb-6 border-l-4 border-blue-500 pl-3">
              Thông tin địa chỉ
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-medium text-gray-600">Nơi ở thường trú</label>
                  <textarea defaultValue="104/6E Ấp 32" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 min-h-[80px] resize-none" />
               </div>
               <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-medium text-gray-600">Nơi ở tạm trú</label>
                  <textarea defaultValue="104/6E Ấp 32" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 min-h-[80px] resize-none" />
               </div>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
                <label className="text-[11px] font-medium text-gray-600">Số điện thoại liên hệ</label>
                <input type="text" placeholder="Số điện thoại liên hệ chính" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 italic placeholder-gray-400" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};