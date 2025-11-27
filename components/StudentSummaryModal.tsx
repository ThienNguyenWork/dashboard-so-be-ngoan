import React, { useState } from 'react';
import { X, Phone, MapPin, Calendar, Heart, Activity, AlertCircle, Clock, FileText, Syringe, GraduationCap, ClipboardList, ChevronRight } from 'lucide-react';
import { Student } from '../types';

interface StudentSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
}

type Tab = 'overview' | 'health' | 'academic' | 'attendance';

export const StudentSummaryModal: React.FC<StudentSummaryModalProps> = ({ isOpen, onClose, student }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!isOpen || !student) return null;

  const renderContent = () => {
    switch (activeTab) {
        case 'overview':
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Left Column: Health & Stats */}
                    <div className="space-y-6">
                        {/* Health Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                            <h3 className="text-gray-800 font-bold flex items-center gap-2 mb-4">
                                <div className="p-1.5 bg-red-100 text-red-600 rounded-lg"><Heart size={18} /></div>
                                Sức khỏe & Thể chất
                            </h3>
                            <div className="grid grid-cols-3 gap-4 mb-4">
                                <div className="text-center p-3 bg-gray-50 rounded-lg">
                                    <span className="block text-xs text-gray-500 mb-1">Cân nặng</span>
                                    <span className="text-lg font-bold text-gray-800">18.5 <span className="text-xs font-normal">kg</span></span>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded-lg">
                                    <span className="block text-xs text-gray-500 mb-1">Chiều cao</span>
                                    <span className="text-lg font-bold text-gray-800">105 <span className="text-xs font-normal">cm</span></span>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded-lg">
                                    <span className="block text-xs text-gray-500 mb-1">BMI</span>
                                    <span className="text-lg font-bold text-green-600">16.8</span>
                                </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-start gap-3">
                                <Activity size={18} className="text-blue-600 mt-0.5 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-gray-800">Đánh giá chung: Bình thường</h4>
                                    <p className="text-xs text-gray-600 mt-1">Bé phát triển tốt, ăn ngủ đều đặn. Không có dấu hiệu bất thường.</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                            <h3 className="text-gray-800 font-bold flex items-center gap-2 mb-4">
                                <div className="p-1.5 bg-purple-100 text-purple-600 rounded-lg"><FileText size={18} /></div>
                                Thông tin khác
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                                    <span className="text-gray-500">Giới tính</span>
                                    <span className="font-medium text-gray-800">{student.gender}</span>
                                </div>
                                <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                                    <span className="text-gray-500">Dân tộc</span>
                                    <span className="font-medium text-gray-800">Kinh</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Ngày nhập học</span>
                                    <span className="font-medium text-gray-800">05/09/2023</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact & Activity */}
                    <div className="space-y-6">
                        {/* Contact Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                            <h3 className="text-gray-800 font-bold flex items-center gap-2 mb-4">
                                <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg"><Phone size={18} /></div>
                                Liên hệ phụ huynh
                            </h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold text-lg">
                                    {student.parentName?.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800">{student.parentName}</h4>
                                    <p className="text-xs text-gray-500">Phụ huynh học sinh</p>
                                </div>
                                <button className="ml-auto bg-green-50 text-green-700 p-2 rounded-full hover:bg-green-100 transition-colors">
                                    <Phone size={20} />
                                </button>
                            </div>
                            <div className="flex items-start gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-gray-400" />
                                {student.address}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                            <h3 className="text-gray-800 font-bold flex items-center gap-2 mb-4">
                                <div className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg"><Clock size={18} /></div>
                                Hoạt động gần đây
                            </h3>
                            <div className="space-y-4">
                                <div className="flex gap-3 relative">
                                    <div className="absolute top-2 left-2.5 w-0.5 h-full bg-gray-200"></div>
                                    <div className="w-5 h-5 rounded-full bg-green-500 border-4 border-white shrink-0 relative z-10"></div>
                                    <div className="pb-2">
                                        <p className="text-sm font-medium text-gray-800">Đã hoàn thành đánh giá Tháng 9</p>
                                        <p className="text-xs text-gray-500 mt-0.5">30/09/2025 • Giáo viên chủ nhiệm</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 relative">
                                    <div className="w-5 h-5 rounded-full bg-yellow-500 border-4 border-white shrink-0 relative z-10"></div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800">Nghỉ học có phép (Sốt)</p>
                                        <p className="text-xs text-gray-500 mt-0.5">25/09/2025 • Phụ huynh báo</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        case 'health':
            return (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-gray-800 font-bold mb-4">Lịch sử đo lường</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-600">
                                    <tr>
                                        <th className="px-4 py-3 rounded-l-lg">Thời gian</th>
                                        <th className="px-4 py-3">Cân nặng</th>
                                        <th className="px-4 py-3">Chiều cao</th>
                                        <th className="px-4 py-3">Đánh giá</th>
                                        <th className="px-4 py-3 rounded-r-lg">Người đo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr>
                                        <td className="px-4 py-3">01/09/2025</td>
                                        <td className="px-4 py-3 font-medium">18.5 kg</td>
                                        <td className="px-4 py-3 font-medium">105 cm</td>
                                        <td className="px-4 py-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Bình thường</span></td>
                                        <td className="px-4 py-3 text-gray-500">Y tế trường</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3">01/05/2025</td>
                                        <td className="px-4 py-3 font-medium">17.8 kg</td>
                                        <td className="px-4 py-3 font-medium">102 cm</td>
                                        <td className="px-4 py-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Bình thường</span></td>
                                        <td className="px-4 py-3 text-gray-500">Y tế trường</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
                            <Syringe size={18} className="text-blue-500" /> Tiêm chủng & Dị ứng
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                                <h4 className="text-red-700 font-bold text-sm mb-2">Dị ứng</h4>
                                <ul className="list-disc list-inside text-sm text-red-600">
                                    <li>Dị ứng hải sản (Tôm, cua)</li>
                                    <li>Dị ứng phấn hoa nhẹ</li>
                                </ul>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                <h4 className="text-green-700 font-bold text-sm mb-2">Đã tiêm chủng (2025)</h4>
                                <ul className="list-disc list-inside text-sm text-green-600">
                                    <li>Cúm mùa (10/08/2025)</li>
                                    <li>Viêm não Nhật Bản (Mũi nhắc lại)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            );
        case 'academic':
             return (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {[
                            { month: 'Tháng 9', status: 'Hoàn thành', score: 'Tốt', color: 'green' },
                            { month: 'Tháng 10', status: 'Đang đánh giá', score: '-', color: 'yellow' },
                            { month: 'Tháng 11', status: 'Chưa mở', score: '-', color: 'gray' },
                            { month: 'Tháng 12', status: 'Chưa mở', score: '-', color: 'gray' },
                         ].map((item, idx) => (
                             <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
                                 <div>
                                     <h4 className="font-bold text-gray-800">{item.month}</h4>
                                     <p className="text-xs text-gray-500 mt-1">Trạng thái: {item.status}</p>
                                 </div>
                                 <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                                     item.color === 'green' ? 'bg-green-100 text-green-600' : 
                                     item.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'
                                 }`}>
                                     {item.score === 'Tốt' ? 'A' : item.score}
                                 </div>
                             </div>
                         ))}
                    </div>
                    
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-gray-800 font-bold mb-4">Nhận xét nổi bật (Tháng 9)</h3>
                        <p className="text-gray-600 text-sm italic border-l-4 border-blue-500 pl-4 py-1">
                            "Bé rất ngoan, lễ phép. Đã biết tự xúc ăn và dọn dẹp đồ chơi sau khi chơi xong. Cần khuyến khích bé tham gia các hoạt động nhóm nhiều hơn để dạn dĩ hơn."
                        </p>
                        <div className="mt-2 text-right text-xs font-bold text-gray-500">- Cô Giáo Chủ Nhiệm -</div>
                    </div>
                </div>
             );
        case 'attendance':
             return (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-gray-800 font-bold mb-6">Thống kê điểm danh (Năm 2025-2026)</h3>
                        <div className="flex justify-around mb-8">
                            <div className="text-center">
                                <span className="block text-3xl font-bold text-green-600">22</span>
                                <span className="text-xs text-gray-500 uppercase">Ngày đi học</span>
                            </div>
                             <div className="text-center">
                                <span className="block text-3xl font-bold text-yellow-500">1</span>
                                <span className="text-xs text-gray-500 uppercase">Nghỉ có phép</span>
                            </div>
                             <div className="text-center">
                                <span className="block text-3xl font-bold text-red-500">0</span>
                                <span className="text-xs text-gray-500 uppercase">Nghỉ không phép</span>
                            </div>
                        </div>

                         <div className="bg-gray-50 rounded-lg p-4">
                             <h4 className="text-sm font-bold text-gray-700 mb-3">Chi tiết ngày nghỉ</h4>
                             <div className="space-y-2">
                                <div className="flex justify-between items-center bg-white p-3 rounded border border-gray-200">
                                    <span className="text-sm text-gray-800 font-medium">25/09/2025</span>
                                    <span className="text-xs text-gray-500">Lý do: Sốt cao (Phụ huynh báo qua App)</span>
                                    <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-1 rounded">Có phép</span>
                                </div>
                             </div>
                         </div>
                    </div>
                </div>
             );
        default:
            return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
        
        {/* Header with Background Pattern */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 pt-6 pb-0 text-white relative overflow-hidden shrink-0">
            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>

            <button 
                onClick={onClose} 
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors z-20"
            >
                <X size={20} />
            </button>

            <div className="px-8 pb-6 flex flex-col md:flex-row gap-6 items-center md:items-start relative z-10">
                <div className="w-24 h-24 rounded-full border-4 border-white/30 shadow-lg overflow-hidden bg-white">
                    <img src={student.avatar} alt={student.studentName} className="w-full h-full object-cover" />
                </div>
                <div className="text-center md:text-left pt-2">
                    <h2 className="text-2xl font-bold">{student.studentName}</h2>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2 text-blue-100 text-sm">
                        <span className="bg-white/20 px-3 py-1 rounded-full">{student.code}</span>
                        <span>•</span>
                        <span className="font-medium">{student.class}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Calendar size={14} /> {student.dob}</span>
                    </div>
                </div>
                <div className="md:ml-auto mt-4 md:mt-0 bg-white/10 rounded-lg p-3 text-center min-w-[120px]">
                    <span className="block text-xs text-blue-200 uppercase tracking-wider mb-1">Trạng thái</span>
                    <span className="font-bold text-white text-lg">{student.status}</span>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex px-8 gap-6 overflow-x-auto">
                <button 
                    onClick={() => setActiveTab('overview')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'overview' ? 'border-white text-white' : 'border-transparent text-blue-200 hover:text-white'}`}
                >
                    Tổng quan
                </button>
                <button 
                    onClick={() => setActiveTab('health')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'health' ? 'border-white text-white' : 'border-transparent text-blue-200 hover:text-white'}`}
                >
                    Sức khỏe & Y tế
                </button>
                <button 
                    onClick={() => setActiveTab('academic')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'academic' ? 'border-white text-white' : 'border-transparent text-blue-200 hover:text-white'}`}
                >
                    Học tập & Đánh giá
                </button>
                <button 
                    onClick={() => setActiveTab('attendance')}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'attendance' ? 'border-white text-white' : 'border-transparent text-blue-200 hover:text-white'}`}
                >
                    Điểm danh
                </button>
            </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6 md:p-8">
            {renderContent()}
        </div>

        {/* Footer */}
        <div className="bg-white px-8 py-4 border-t border-gray-200 flex justify-end gap-3 shrink-0">
            <button className="px-5 py-2 border border-gray-300 rounded-lg text-gray-600 text-sm font-medium hover:bg-gray-50">
                Xuất hồ sơ PDF
            </button>
            <button 
                onClick={onClose}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm"
            >
                Đóng
            </button>
        </div>
      </div>
    </div>
  );
};