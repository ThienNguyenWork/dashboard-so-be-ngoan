import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { Search, Filter, Phone, MapPin, Calendar, User, MoreHorizontal, GraduationCap } from 'lucide-react';
import { Student } from '../types';

interface StudentRecordsProps {
    onViewDetail: (student: Student) => void;
}

export const StudentRecords: React.FC<StudentRecordsProps> = ({ onViewDetail }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('Tất cả');

  // Filter logic
  const filteredStudents = MOCK_STUDENTS.filter(student => {
    const matchesSearch = student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.studentId.includes(searchTerm);
    const matchesClass = filterClass === 'Tất cả' || student.class === filterClass;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Top Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex items-center gap-4 w-full md:w-auto flex-1">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Tìm kiếm theo tên hoặc mã học sinh..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex items-center gap-2">
                <Filter size={18} className="text-gray-500" />
                <select 
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                >
                    <option value="Tất cả">Tất cả các lớp</option>
                    <option value="Lớp Lá 1">Lớp Lá 1</option>
                    <option value="Lớp Chồi 2">Lớp Chồi 2</option>
                </select>
            </div>
        </div>
        
        <div className="flex gap-2">
            <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Xuất Excel
            </button>
        </div>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
            <div key={student.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group">
                <div className="p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex gap-4">
                            <div className="w-16 h-16 rounded-full bg-gray-100 p-0.5 border-2 border-white shadow-sm overflow-hidden shrink-0">
                                <img src={student.avatar} alt={student.studentName} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 text-base line-clamp-1">{student.studentName}</h3>
                                <p className="text-xs text-blue-600 font-medium mb-1">{student.studentId}</p>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                                    student.status === 'Đang học' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-orange-50 text-orange-700 border border-orange-100'
                                }`}>
                                    {student.status}
                                </span>
                            </div>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-100 my-4"></div>

                    {/* Details */}
                    <div className="space-y-3">
                         <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 flex justify-center"><GraduationCap size={16} className="text-gray-400" /></div>
                            <span className="text-gray-600 font-medium">{student.class}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 flex justify-center"><Calendar size={16} className="text-gray-400" /></div>
                            <span className="text-gray-600">{student.dob}</span>
                            <span className="text-gray-300">|</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${student.gender === 'Nam' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'}`}>
                                {student.gender}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 flex justify-center"><User size={16} className="text-gray-400" /></div>
                            <span className="text-gray-600 truncate">PH: {student.parentName}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-8 flex justify-center"><Phone size={16} className="text-gray-400" /></div>
                            <span className="text-gray-600">{student.phone}</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm">
                            <div className="w-8 flex justify-center pt-0.5"><MapPin size={16} className="text-gray-400" /></div>
                            <span className="text-gray-600 line-clamp-2 text-xs">{student.address}</span>
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="bg-gray-50 p-3 flex gap-2 border-t border-gray-100">
                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-1.5 rounded text-xs font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                        <Phone size={14} /> Gọi điện
                    </button>
                    <button 
                        onClick={() => onViewDetail(student)}
                        className="flex-1 bg-[#2563EB] text-white py-1.5 rounded text-xs font-medium hover:bg-blue-700 transition-colors"
                    >
                        Xem chi tiết
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};