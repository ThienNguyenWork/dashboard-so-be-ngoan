import React from 'react';
import { MOCK_STUDENTS } from '../constants';
import { Pencil, Eye } from 'lucide-react';

interface StudentTableProps {
  onEditStudentInfo: () => void;
  onEditTeacherInfo: () => void;
  onEditAssessment: () => void;
  onEditYearEndAssessment: () => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({ 
  onEditStudentInfo,
  onEditTeacherInfo,
  onEditAssessment,
  onEditYearEndAssessment
}) => {
  return (
    <div className="bg-white rounded-t-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Table Controls */}
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center text-sm text-gray-600">
        <span>Show</span>
        <select className="mx-2 border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none">
            <option>10</option>
            <option>25</option>
            <option>50</option>
        </select>
        <span>entries</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#1976D2] text-white text-xs uppercase font-semibold">
              <th className="px-4 py-3 border-r border-blue-400 w-12 text-center"></th>
              <th className="px-4 py-3 border-r border-blue-400 w-32">Mã sổ</th>
              <th className="px-4 py-3 border-r border-blue-400 w-48">Học sinh</th>
              <th className="px-4 py-3 border-r border-blue-400">Thông tin học sinh</th>
              <th className="px-4 py-3 border-r border-blue-400">Thông tin giáo viên</th>
              <th className="px-4 py-3 border-r border-blue-400">Đánh giá học sinh</th>
              <th className="px-4 py-3 border-r border-blue-400">Nhận xét cuối năm</th>
              <th className="px-4 py-3 text-center">Xem sổ</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {MOCK_STUDENTS.map((student, index) => (
              <tr key={student.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                <td className="px-4 py-4 text-center text-gray-500 border-b border-gray-100">{student.id}</td>
                <td className="px-4 py-4 text-gray-700 border-b border-gray-100 font-medium">{student.code}</td>
                <td className="px-4 py-4 border-b border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-gray-800 font-semibold uppercase">{student.studentName}</span>
                    <a href="#" className="text-blue-600 text-xs mt-1 hover:underline">{student.studentId}</a>
                  </div>
                </td>
                
                {/* Action Columns */}
                <td className="px-4 py-4 border-b border-gray-100">
                    <div 
                      onClick={onEditStudentInfo}
                      className="flex items-center text-gray-600 gap-1.5 cursor-pointer hover:text-[#E65100] transition-colors"
                    >
                        <Pencil size={14} className="text-[#E65100]" />
                        <span>Thông tin HS</span>
                    </div>
                </td>

                <td className="px-4 py-4 border-b border-gray-100">
                    <div 
                      onClick={onEditTeacherInfo}
                      className="flex items-center text-gray-600 gap-1.5 cursor-pointer hover:text-[#E65100] transition-colors"
                    >
                        <Pencil size={14} className="text-[#E65100]" />
                        <span>Thông tin GV</span>
                    </div>
                </td>

                <td className="px-4 py-4 border-b border-gray-100">
                    <div 
                      onClick={onEditAssessment}
                      className="flex items-center text-gray-600 gap-1.5 cursor-pointer hover:text-[#E65100] transition-colors"
                    >
                        <Pencil size={14} className="text-[#E65100]" />
                        <span>Đánh giá HS</span>
                    </div>
                </td>

                <td className="px-4 py-4 border-b border-gray-100">
                    <div 
                      onClick={onEditYearEndAssessment}
                      className="flex items-center text-gray-600 gap-1.5 cursor-pointer hover:text-[#E65100] transition-colors"
                    >
                        <Pencil size={14} className="text-[#E65100]" />
                        <span>Nhận xét cuối năm</span>
                    </div>
                </td>

                <td className="px-4 py-4 border-b border-gray-100 text-center">
                    <button className="bg-[#1565C0] hover:bg-[#0D47A1] text-white text-xs px-3 py-1.5 rounded font-medium transition-colors">
                        Xem sổ
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       <div className="p-4 border-t border-gray-200 flex justify-between items-center text-sm text-gray-600">
        <div>Showing 1 to 4 of 4 entries</div>
        <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 bg-[#1976D2] text-white rounded border border-[#1976D2]">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  );
};