import React, { useState } from 'react';
import { X, Calendar, Plus, Trash2 } from 'lucide-react';

interface TeacherInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Teacher {
    id: number;
    name: string;
    phone: string;
    email: string;
}

export const TeacherInfoModal: React.FC<TeacherInfoModalProps> = ({ isOpen, onClose }) => {
  const [teachers, setTeachers] = useState<Teacher[]>([
    { id: 1, name: '', phone: '', email: '' }
  ]);

  const addTeacher = () => {
    setTeachers([...teachers, { id: Date.now(), name: '', phone: '', email: '' }]);
  };

  const removeTeacher = (id: number) => {
    if (teachers.length > 1) {
        setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20 flex flex-col items-center justify-start pt-10">
      <div className="bg-[#F3F4F6] w-full max-w-7xl h-[90vh] flex flex-col shadow-2xl rounded-t-lg overflow-hidden relative">
          
        {/* Header */}
        <div className="bg-[#2563EB] h-12 flex items-center justify-between px-4 text-white shrink-0 shadow-md">
            <h2 className="font-bold text-sm uppercase tracking-wide">Thông tin giáo viên - Học sinh</h2>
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F3F4F6]">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-semibold text-gray-700">Danh sách giáo viên</h3>
                    <button 
                        onClick={addTeacher}
                        className="flex items-center gap-1 border border-gray-300 px-4 py-1.5 rounded-full text-sm hover:bg-gray-50 text-gray-600"
                    >
                        <Plus size={14} /> Thêm
                    </button>
                </div>

                <div className="space-y-4">
                    {teachers.map((teacher, index) => (
                        <div key={teacher.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                            <div className="md:col-span-4 flex flex-col gap-1.5">
                                {index === 0 && <label className="text-[12px] font-medium text-gray-600">Họ và tên</label>}
                                <input 
                                    type="text" 
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                                />
                            </div>
                            <div className="md:col-span-4 flex flex-col gap-1.5">
                                {index === 0 && <label className="text-[12px] font-medium text-gray-600">Điện thoại</label>}
                                <input 
                                    type="text" 
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                                />
                            </div>
                            <div className="md:col-span-3 flex flex-col gap-1.5">
                                {index === 0 && <label className="text-[12px] font-medium text-gray-600">Email <span className="text-[10px] text-gray-400 font-normal">(không bắt buộc)</span></label>}
                                <input 
                                    type="text" 
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                                />
                            </div>
                            <div className="md:col-span-1 flex justify-center pb-2">
                                <button 
                                    onClick={() => removeTeacher(teacher.id)}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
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