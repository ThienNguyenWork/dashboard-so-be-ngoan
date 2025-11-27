
import React from 'react';
import { X, Bell, CheckCircle, AlertTriangle, Thermometer, Calendar, Clock, MapPin, ListChecks, Send, User } from 'lucide-react';

// --- 1. ASSESSMENT REMINDER MODAL (Theo dõi tiến độ) ---
interface AssessmentReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssessmentReminderModal: React.FC<AssessmentReminderModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const progressData = [
    { id: 1, class: 'Lớp Chồi 2', teacher: 'Nguyễn Thị Mai', total: 30, done: 25, status: 'warning' },
    { id: 2, class: 'Lớp Lá 1', teacher: 'Trần Văn Nam', total: 32, done: 32, status: 'success' },
    { id: 3, class: 'Lớp Mầm 3', teacher: 'Lê Thu Thủy', total: 28, done: 20, status: 'danger' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-red-50 p-2 rounded-full text-red-600">
              <ListChecks size={24} />
            </div>
            <div>
              <h2 className="font-bold text-lg text-gray-800">Tiến độ đánh giá tháng 9</h2>
              <p className="text-xs text-gray-500">Theo dõi và nhắc nhở giáo viên chủ nhiệm</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"><X size={20} /></button>
        </div>

        {/* Body */}
        <div className="p-6 bg-gray-50 space-y-4">
          {progressData.map((item) => {
            const percentage = Math.round((item.done / item.total) * 100);
            return (
              <div key={item.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-gray-800">{item.class}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <User size={12} /> GV: {item.teacher}
                    </p>
                  </div>
                  <div className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    percentage === 100 
                      ? 'bg-green-50 text-green-700 border-green-100' 
                      : percentage > 80 
                        ? 'bg-yellow-50 text-yellow-700 border-yellow-100' 
                        : 'bg-red-50 text-red-700 border-red-100'
                  }`}>
                    {percentage === 100 ? 'Hoàn thành' : `Còn ${item.total - item.done} bé`}
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <span className="text-xs font-semibold inline-block text-gray-600">
                      {item.done}/{item.total} đã đánh giá
                    </span>
                    <span className="text-xs font-semibold inline-block text-gray-600">
                      {percentage}%
                    </span>
                  </div>
                  <div className="overflow-hidden h-2 mb-2 text-xs flex rounded bg-gray-100">
                    <div style={{ width: `${percentage}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ${
                       percentage === 100 ? 'bg-green-500' : percentage > 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                  </div>
                </div>

                {/* Actions */}
                {percentage < 100 && (
                  <div className="mt-2 flex justify-end">
                    <button className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium hover:underline">
                      <Send size={12} /> Gửi nhắc nhở
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200">Đóng</button>
        </div>
      </div>
    </div>
  );
};


// --- 2. HEALTH ALERT MODAL (Cảnh báo y tế) ---
interface HealthAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HealthAlertModal: React.FC<HealthAlertModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-in zoom-in-95 duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border-t-4 border-yellow-500">
        
        <div className="p-6 bg-yellow-50 border-b border-yellow-100 flex items-start gap-4">
          <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 shrink-0">
            <AlertTriangle size={32} />
          </div>
          <div>
             <h2 className="text-xl font-bold text-gray-800">Cảnh báo sức khỏe: Sốt siêu vi</h2>
             <p className="text-sm text-gray-600 mt-1">Phát hiện cụm học sinh nghỉ ốm tại <strong>Lớp Lá 1</strong></p>
          </div>
          <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600"><X size={24} /></button>
        </div>

        <div className="p-6 space-y-6">
           <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-4 py-3">Học sinh</th>
                    <th className="px-4 py-3">Triệu chứng</th>
                    <th className="px-4 py-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                   <tr>
                      <td className="px-4 py-3 font-medium text-gray-800">Trần Đình Gia Hào</td>
                      <td className="px-4 py-3 text-gray-600">Sốt cao 39°C, ho</td>
                      <td className="px-4 py-3"><span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs">Nghỉ học</span></td>
                   </tr>
                   <tr>
                      <td className="px-4 py-3 font-medium text-gray-800">Lê Văn B</td>
                      <td className="px-4 py-3 text-gray-600">Sốt nhẹ, mệt mỏi</td>
                      <td className="px-4 py-3"><span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs">Theo dõi</span></td>
                   </tr>
                   <tr>
                      <td className="px-4 py-3 font-medium text-gray-800">Phạm Thị C</td>
                      <td className="px-4 py-3 text-gray-600">Đã hạ sốt</td>
                      <td className="px-4 py-3"><span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs">Đi học lại</span></td>
                   </tr>
                </tbody>
              </table>
           </div>

           <div>
              <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Thermometer size={16} className="text-blue-500" />
                Biện pháp xử lý của nhà trường
              </h3>
              <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
                 <li>Đã khử khuẩn phòng học Lớp Lá 1 bằng Cloramin B.</li>
                 <li>Thông báo cho phụ huynh toàn trường để theo dõi sức khỏe các bé.</li>
                 <li>Bộ phận y tế tăng cường kiểm tra thân nhiệt đầu giờ.</li>
              </ul>
           </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex gap-3 justify-end">
           <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">Xuất báo cáo y tế</button>
           <button className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium shadow-sm">Gửi thông báo toàn trường</button>
        </div>
      </div>
    </div>
  );
};


// --- 3. EVENT DETAIL MODAL (Chi tiết sự kiện) ---
interface EventDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
       <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[400px]">
          
          {/* Left: Hero Section */}
          <div className="w-full md:w-1/3 bg-blue-600 p-8 text-white flex flex-col justify-between relative overflow-hidden">
             {/* Decorative circles */}
             <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 rounded-full bg-white/20 blur-xl"></div>
             <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 rounded-full bg-white/20 blur-xl"></div>
             
             <div className="relative z-10">
                <div className="bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-semibold mb-4 backdrop-blur-sm">Sự kiện sắp tới</div>
                <h2 className="text-3xl font-bold leading-tight mb-2">Khám sức khỏe định kỳ</h2>
                <p className="text-blue-100 text-sm">Học kỳ 1 - Năm học 2025-2026</p>
             </div>

             <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-white/20 rounded-lg"><Calendar size={18} /></div>
                   <div>
                      <p className="text-xs text-blue-200">Ngày diễn ra</p>
                      <p className="font-semibold">15 Tháng 10, 2025</p>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-white/20 rounded-lg"><Clock size={18} /></div>
                   <div>
                      <p className="text-xs text-blue-200">Thời gian</p>
                      <p className="font-semibold">08:00 - 11:30</p>
                   </div>
                </div>
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-white/20 rounded-lg"><MapPin size={18} /></div>
                   <div>
                      <p className="text-xs text-blue-200">Địa điểm</p>
                      <p className="font-semibold">Phòng Y Tế & Hội Trường</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Right: Details & Agenda */}
          <div className="w-full md:w-2/3 p-8 bg-white flex flex-col relative">
             <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"><X size={20} /></button>

             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <ListChecks size={20} className="text-blue-600" />
                Nội dung chi tiết
             </h3>
             
             <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Khám sức khỏe tổng quát cho toàn bộ học sinh khối Mẫu giáo và Nhà trẻ. Nội dung bao gồm: Đo chiều cao, cân nặng, khám mắt, tai mũi họng và răng hàm mặt. Phối hợp với Trung tâm Y tế Quận.
             </p>

             <h3 className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider text-xs text-gray-400">Lịch trình dự kiến</h3>
             
             <div className="space-y-0 relative border-l-2 border-gray-100 ml-3">
                <div className="mb-6 ml-6 relative">
                   <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>
                   <h4 className="font-bold text-gray-800 text-sm">08:00 - 09:00</h4>
                   <p className="text-sm text-gray-600">Khối Nhà Trẻ (Lớp Cơm nát, Cháo)</p>
                </div>
                <div className="mb-6 ml-6 relative">
                   <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>
                   <h4 className="font-bold text-gray-800 text-sm">09:00 - 10:15</h4>
                   <p className="text-sm text-gray-600">Khối Mẫu Giáo (Lớp Mầm, Chồi)</p>
                </div>
                <div className="ml-6 relative">
                   <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>
                   <h4 className="font-bold text-gray-800 text-sm">10:15 - 11:30</h4>
                   <p className="text-sm text-gray-600">Khối Mẫu Giáo (Lớp Lá)</p>
                </div>
             </div>

             <div className="mt-auto pt-6 flex justify-end gap-3">
                <button className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">Chỉnh sửa</button>
                <button className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-200">Gửi thông báo nhắc PH</button>
             </div>
          </div>

       </div>
    </div>
  );
};
