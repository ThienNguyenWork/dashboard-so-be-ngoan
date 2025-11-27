import React, { useState } from 'react';
import { X, Calendar, Plus, CloudUpload, PenTool, Check, Eraser, Image as ImageIcon } from 'lucide-react';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [selectedMonth, setSelectedMonth] = useState('Tháng 9');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20 flex flex-col items-center justify-start pt-10">
      <div className="bg-[#F3F4F6] w-full max-w-7xl h-[90vh] flex flex-col shadow-2xl rounded-t-lg overflow-hidden relative">
          
        {/* Header */}
        <div className="bg-[#2563EB] h-12 flex items-center justify-between px-4 text-white shrink-0 shadow-md">
            <h2 className="font-bold text-sm uppercase tracking-wide">ĐÁNH GIÁ HỌC SINH - Học sinh</h2>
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

        {/* View Toggle */}
        <div className="flex justify-center py-6 bg-[#F3F4F6]">
            <div className="bg-white p-1 rounded-full shadow-sm border border-gray-200 flex">
                <button 
                    onClick={() => setViewMode('week')}
                    className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${viewMode === 'week' ? 'bg-[#2563EB] text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    <Calendar size={14} className="inline mr-2" />
                    Theo tuần
                </button>
                <button 
                    onClick={() => setViewMode('month')}
                    className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${viewMode === 'month' ? 'bg-[#2563EB] text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    <span className="inline-block mr-2 transform rotate-90"><div className="flex gap-[2px] items-end h-3"><div className="w-1 h-1 bg-current"></div><div className="w-1 h-2 bg-current"></div><div className="w-1 h-3 bg-current"></div></div></span>
                    Theo tháng
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6 bg-[#F3F4F6]">
            {viewMode === 'week' ? (
                // Weekly View
                <div className="space-y-6">
                    <div>
                        <h3 className="text-gray-800 font-bold text-sm mb-3">Đánh giá theo tuần</h3>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                             <div className="flex flex-col gap-1 mb-2">
                                <label className="text-xs font-medium text-gray-700">Chọn tháng</label>
                                <div className="relative">
                                    <select 
                                        value={selectedMonth} 
                                        onChange={(e) => setSelectedMonth(e.target.value)}
                                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white appearance-none"
                                    >
                                        <option>Tháng 9</option>
                                        <option>Tháng 10</option>
                                        <option>Tháng 11</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-gray-800 font-bold text-sm mb-3">Đánh giá theo tuần - {selectedMonth}</h3>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'].map((week) => (
                                    <div key={week} className="flex flex-col gap-2">
                                        <span className="text-sm font-medium text-gray-700">{week}</span>
                                        <div className="border-2 border-dashed border-pink-200 rounded-lg h-40 flex flex-col items-center justify-center bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                                            <div className="w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center text-white mb-2">
                                                <CloudUpload size={16} />
                                            </div>
                                            <span className="text-xs font-medium text-gray-500">Click để tải ảnh</span>
                                            <span className="text-[10px] text-gray-400 mt-1">PNG, JPG</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Monthly View
                <div className="space-y-6">
                    <div>
                        <h3 className="text-gray-800 font-bold text-sm mb-3">Đánh giá theo tháng</h3>
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-gray-700">Ảnh đánh giá tháng</span>
                                <div className="border-2 border-dashed border-pink-300 rounded-lg h-64 flex flex-col items-center justify-center bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                                    <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center text-white mb-3">
                                        <CloudUpload size={20} />
                                    </div>
                                    <span className="text-xs font-medium text-gray-500">Click để tải ảnh</span>
                                    <span className="text-[10px] text-gray-400 mt-1">PNG, JPG</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Teacher Comment Section */}
                        <div className="border border-red-100 rounded-lg bg-white overflow-hidden shadow-sm">
                            <div className="bg-[#EF5350] text-white px-4 py-2 flex items-center gap-2 font-medium text-sm">
                                <span className="bg-white/20 p-1 rounded"><PenTool size={14} /></span>
                                Nhận xét của giáo viên
                            </div>
                            <div className="p-4 space-y-4">
                                <div>
                                    <label className="text-xs font-medium text-gray-700 block mb-1">Nhận xét giáo viên</label>
                                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-red-400 resize-none relative" />
                                    <div className="absolute right-6 bottom-[260px] text-gray-400">
                                         {/* Icon placeholder for resize handle if needed, usually browser handles it */}
                                    </div>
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
                                <div className="text-center text-[10px] text-gray-400 italic">Ký tên giáo viên</div>
                            </div>
                        </div>

                        {/* Family Comment Section */}
                        <div className="border border-red-100 rounded-lg bg-white overflow-hidden shadow-sm">
                            <div className="bg-[#EF5350] text-white px-4 py-2 flex items-center gap-2 font-medium text-sm">
                                <span className="bg-white/20 p-1 rounded"><PenTool size={14} /></span>
                                Ý kiến của gia đình
                            </div>
                            <div className="p-4 space-y-4">
                                <div>
                                    <label className="text-xs font-medium text-gray-700 block mb-1">Ý kiến gia đình</label>
                                    <textarea className="w-full border border-gray-300 rounded p-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-red-400 resize-none" />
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
                                <div className="text-center text-[10px] text-gray-400 italic">Ký tên gia đình</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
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