import React, { useState, useEffect } from 'react';
import { X, User, Phone, Eye, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Student } from '../types';

interface StudentListModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  categoryType: 'success' | 'warning' | 'danger' | 'info';
  students: Student[];
  onViewStudentDetail: (student: Student) => void;
}

const ITEMS_PER_PAGE = 5;

export const StudentListModal: React.FC<StudentListModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  categoryType,
  students,
  onViewStudentDetail
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset page when opening or changing category
  useEffect(() => {
    if (isOpen) {
        setSearchTerm('');
        setCurrentPage(1);
    }
  }, [isOpen, title]);

  if (!isOpen) return null;

  const getHeaderColor = () => {
    switch (categoryType) {
      case 'success': return 'bg-blue-600';
      case 'warning': return 'bg-yellow-500';
      case 'danger': return 'bg-red-500';
      case 'info': return 'bg-indigo-500';
      default: return 'bg-gray-700';
    }
  };

  // Filter Logic
  const filteredStudents = students.filter(student => 
    student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStudents = filteredStudents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className={`${getHeaderColor()} px-6 py-4 flex items-center justify-between text-white shrink-0 shadow-md`}>
          <div className="flex flex-col">
              <h2 className="font-bold text-lg">{title}</h2>
              <span className="text-xs text-white/80 font-medium">{filteredStudents.length} học sinh</span>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Toolbar: Search */}
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex items-center gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Tìm kiếm theo tên học sinh, mã số..." 
                    className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-colors"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1); // Reset to page 1 on search
                    }}
                />
            </div>
        </div>

        {/* Content List */}
        <div className="p-6 overflow-y-auto bg-gray-50 flex-1 min-h-[300px]">
          {filteredStudents.length === 0 ? (
             <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <User size={48} className="mb-2 opacity-20" />
                <p>Không tìm thấy học sinh nào</p>
             </div>
          ) : (
             <div className="space-y-3">
               {currentStudents.map((student) => (
                 <div key={student.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between hover:border-blue-300 hover:shadow-md transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden shrink-0 border border-gray-200">
                        <img src={student.avatar} alt={student.studentName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-blue-700 transition-colors">{student.studentName}</h3>
                        <div className="flex items-center gap-2 mt-1">
                             <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{student.class}</span>
                             <span className="text-[11px] text-gray-400">|</span>
                             <span className="text-[11px] text-gray-500">{student.code}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex flex-col items-end mr-2">
                             <span className="text-[11px] text-gray-500 flex items-center gap-1">
                                <User size={10} /> {student.parentName}
                            </span>
                             <span className="text-[11px] text-gray-500 flex items-center gap-1">
                                <Phone size={10} /> {student.phone}
                            </span>
                        </div>
                        <button 
                        onClick={() => onViewStudentDetail(student)}
                        className="flex items-center gap-1 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-md transition-all text-xs font-medium border border-blue-100"
                        >
                        <span>Chi tiết</span>
                        <ArrowRight size={14} />
                        </button>
                    </div>
                 </div>
               ))}
             </div>
          )}
        </div>

        {/* Footer: Pagination & Close */}
        <div className="bg-white px-6 py-3 border-t border-gray-200 flex justify-between items-center shrink-0">
           <div className="text-xs text-gray-500">
              Hiển thị {filteredStudents.length > 0 ? startIndex + 1 : 0} - {Math.min(startIndex + ITEMS_PER_PAGE, filteredStudents.length)} trong tổng số {filteredStudents.length}
           </div>

           <div className="flex items-center gap-2">
                <button 
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeft size={16} />
                </button>
                <span className="text-sm font-medium text-gray-700 min-w-[30px] text-center">
                    {currentPage} / {totalPages || 1}
                </span>
                <button 
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="p-1.5 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronRight size={16} />
                </button>
           </div>
        </div>
      </div>
    </div>
  );
};