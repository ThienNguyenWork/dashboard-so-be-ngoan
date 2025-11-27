import React from 'react';
import { X, Calendar, Plus, PenTool, CloudUpload, Eraser, Check } from 'lucide-react';

interface YearEndAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const YearEndAssessmentModal: React.FC<YearEndAssessmentModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20 flex flex-col items-center justify-start pt-10">
      <div className="bg-[#F3F4F6] w-full max-w-7xl h-[90vh] flex flex-col shadow-2xl rounded-t-lg overflow-hidden relative">
          
        {/* Header */}
        <div className="bg-[#2563EB] h-12 flex items-center justify-between px-4 text-white shrink-0 shadow-md">
            <h2 className="font-bold text-sm uppercase tracking-wide">Nhận xét cuối năm - Học sinh</h2>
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
        <div className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6] space-y-6">
            
            {/* Section 1: Physical Development */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-800 font-bold text-sm mb-6">1. Phát triển thể chất</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                     <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700">Cân nặng (kg)</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                     </div>
                     <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700">Chiều cao (cm)</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                     </div>
                </div>

                <div className="mb-6">
                     <label className="text-xs font-medium text-gray-700 block mb-2">Sức khỏe</label>
                     <div className="flex flex-wrap gap-6">
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="health" className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                             <span className="text-sm text-gray-700">Bình thường</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="health" className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                             <span className="text-sm text-gray-700">SDD thể nhẹ cân</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="health" className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                             <span className="text-sm text-gray-700">SDD thể thấp còi</span>
                         </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                             <input type="radio" name="health" className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                             <span className="text-sm text-gray-700">Béo phì</span>
                         </label>
                     </div>
                </div>

                <div className="space-y-4">
                    <div>
                         <label className="text-xs font-medium text-gray-700 block mb-1">Vận động thô (đi, đứng, chạy, nhảy...)</label>
                         <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                    </div>
                    <div>
                         <label className="text-xs font-medium text-gray-700 block mb-1">Vận động tinh (cầm, nắm, cắt, dán, tô, vẽ...)</label>
                         <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                    </div>
                    <div>
                         <label className="text-xs font-medium text-gray-700 block mb-1">Nề nếp sinh hoạt (thói quen ăn, ngủ, vệ sinh)</label>
                         <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                    </div>
                </div>
            </div>

            {/* Section 2: Cognitive Development */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-800 font-bold text-sm mb-4">2. Phát triển nhận thức</h3>
                 <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét (Ham hiểu biết, thích tìm tòi, khám phá, có một số hiểu biết sơ đẳng về con người, sự vật, hiện tượng xung quanh và làm quen với toán...)</label>
                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                </div>
            </div>

            {/* Section 3: Language Development */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-800 font-bold text-sm mb-4">3. Phát triển ngôn ngữ</h3>
                 <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét (Nghe hiểu, phát âm, vốn từ, diễn đạt...)</label>
                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                </div>
            </div>

            {/* Section 4: Social Skills */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-800 font-bold text-sm mb-4">4. Phát triển tình cảm và kĩ năng xã hội</h3>
                 <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét (Mạnh dạn, tự tin, hợp tác, chia sẻ và thực hiện một số quy định trong sinh hoạt hằng ngày...)</label>
                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                </div>
            </div>

            {/* Section 5: Aesthetic Development */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-800 font-bold text-sm mb-4">5. Phát triển thẩm mỹ</h3>
                 <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét (Khả năng cảm nhận và thể hiện cái đẹp...)</label>
                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
                </div>
            </div>

            {/* Final Comments & Signatures */}
            <div>
                 <h3 className="text-gray-800 font-bold text-sm mb-4">Nhận xét và ý kiến</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Teacher's Comment */}
                    <div className="border border-purple-200 rounded-lg bg-white overflow-hidden shadow-sm">
                        <div className="bg-[#A855F7] text-white px-4 py-2 font-medium text-sm">
                            Nhận xét của giáo viên phụ trách
                        </div>
                        <div className="p-4 space-y-4">
                            <div>
                                <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét</label>
                                <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none" />
                            </div>

                            {/* Signature Pad */}
                            <div className="border border-blue-200 rounded-lg overflow-hidden">
                                <div className="flex border-b border-blue-200 text-xs">
                                    <button className="flex-1 py-2 bg-blue-50 text-blue-600 font-medium flex justify-center items-center gap-1 border-r border-blue-200">
                                        <PenTool size={12} /> Vẽ chữ ký
                                    </button>
                                    <button className="flex-1 py-2 bg-white text-gray-500 hover:bg-gray-50 flex justify-center items-center gap-1">
                                        <CloudUpload size={12} /> Tải ảnh lên
                                    </button>
                                </div>
                                <div className="h-40 bg-white relative">
                                    <div className="absolute inset-0 flex items-end justify-end p-2 pointer-events-none">
                                        <span className="text-gray-300 text-lg font-bold select-none mr-2 mb-2">Khu vực ký tên</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-white border-t border-gray-100">
                                    <button className="text-gray-500 text-xs flex items-center gap-1 hover:text-gray-700">
                                        <Eraser size={12} /> Xóa
                                    </button>
                                    <button className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1">
                                        <Check size={12} /> Áp dụng
                                    </button>
                                </div>
                            </div>
                            <div className="text-center text-[10px] text-gray-400 italic">Kí tên giáo viên</div>
                        </div>
                    </div>

                     {/* Principal's Opinion */}
                     <div className="border border-indigo-200 rounded-lg bg-white overflow-hidden shadow-sm">
                        <div className="bg-[#5C6BC0] text-white px-4 py-2 font-medium text-sm">
                            Ý kiến của hiệu trưởng
                        </div>
                        <div className="p-4 space-y-4">
                            <div>
                                <label className="text-xs font-medium text-gray-700 block mb-1">Ý kiến</label>
                                <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none" />
                            </div>

                            {/* Signature Pad */}
                            <div className="border border-blue-200 rounded-lg overflow-hidden">
                                <div className="flex border-b border-blue-200 text-xs">
                                    <button className="flex-1 py-2 bg-blue-50 text-blue-600 font-medium flex justify-center items-center gap-1 border-r border-blue-200">
                                        <PenTool size={12} /> Vẽ chữ ký
                                    </button>
                                    <button className="flex-1 py-2 bg-white text-gray-500 hover:bg-gray-50 flex justify-center items-center gap-1">
                                        <CloudUpload size={12} /> Tải ảnh lên
                                    </button>
                                </div>
                                <div className="h-40 bg-white relative">
                                    <div className="absolute inset-0 flex items-end justify-end p-2 pointer-events-none">
                                        <span className="text-gray-300 text-lg font-bold select-none mr-2 mb-2">Khu vực ký tên</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-white border-t border-gray-100">
                                    <button className="text-gray-500 text-xs flex items-center gap-1 hover:text-gray-700">
                                        <Eraser size={12} /> Xóa
                                    </button>
                                    <button className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs px-3 py-1 rounded flex items-center gap-1">
                                        <Check size={12} /> Áp dụng
                                    </button>
                                </div>
                            </div>
                            <div className="text-center text-[10px] text-gray-400 italic">Kí tên và đóng dấu</div>
                        </div>
                    </div>

                 </div>
            </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 border-t border-gray-200 flex justify-end gap-3 shrink-0">
            <button 
                className="bg-[#5c6bc0] hover:bg-[#3f51b5] text-white px-8 py-2 rounded-full text-sm font-medium transition-colors"
            >
                Lưu
            </button>
            <button 
                onClick={onClose}
                className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-8 py-2 rounded-full text-sm font-medium transition-colors"
            >
                Đóng
            </button>
        </div>

      </div>
    </div>
  );
};
