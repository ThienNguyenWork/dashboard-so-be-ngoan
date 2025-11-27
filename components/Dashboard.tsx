
import React from 'react';
import { Users, Activity, BookOpen, AlertCircle, TrendingUp, Calendar, ChevronRight } from 'lucide-react';

interface DashboardProps {
    onCategoryClick: (category: string, type: 'success' | 'warning' | 'danger' | 'info') => void;
    onAssessmentClick: () => void;
    onHealthClick: () => void;
    onEventClick: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onCategoryClick,
  onAssessmentClick,
  onHealthClick,
  onEventClick
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 text-sm font-medium">Tổng số học sinh</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-full">
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800">482</span>
            <span className="text-xs text-green-600 font-medium flex items-center">
              <TrendingUp size={12} className="mr-1" /> +12%
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-2">So với tháng trước</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 text-sm font-medium">Lớp học</h3>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-full">
              <BookOpen size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800">18</span>
            <span className="text-xs text-gray-500">lớp</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">Mẫu giáo: 12 | Nhà trẻ: 6</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 text-sm font-medium">Tình trạng sức khỏe</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-full">
              <Activity size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800">96%</span>
            <span className="text-xs text-gray-500">Bình thường</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">12 bé cần theo dõi thêm</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 text-sm font-medium">Đánh giá tháng 9</h3>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-full">
              <Calendar size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800">450</span>
            <span className="text-xs text-gray-500">/ 482</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">Đã hoàn thành đánh giá</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-800 font-bold text-base mb-6">Thống kê dinh dưỡng & Phát triển</h3>
          
          <div className="space-y-6">
            <div 
                className="group cursor-pointer p-2 -mx-2 rounded hover:bg-gray-50 transition-colors"
                onClick={() => onCategoryClick('Danh sách: Phát triển bình thường', 'success')}
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 group-hover:text-blue-600 font-medium transition-colors">Phát triển bình thường</span>
                <span className="font-bold text-gray-800">85%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full shadow-sm group-hover:bg-blue-500 transition-colors" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div 
                className="group cursor-pointer p-2 -mx-2 rounded hover:bg-gray-50 transition-colors"
                onClick={() => onCategoryClick('Danh sách: Suy dinh dưỡng thể nhẹ cân', 'warning')}
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 group-hover:text-yellow-600 font-medium transition-colors">Suy dinh dưỡng thể nhẹ cân</span>
                <span className="font-bold text-gray-800">8%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-yellow-400 h-2.5 rounded-full shadow-sm group-hover:bg-yellow-300 transition-colors" style={{ width: '8%' }}></div>
              </div>
            </div>

            <div 
                className="group cursor-pointer p-2 -mx-2 rounded hover:bg-gray-50 transition-colors"
                onClick={() => onCategoryClick('Danh sách: Suy dinh dưỡng thấp còi', 'warning')}
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 group-hover:text-orange-600 font-medium transition-colors">Suy dinh dưỡng thấp còi</span>
                <span className="font-bold text-gray-800">4%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-orange-500 h-2.5 rounded-full shadow-sm group-hover:bg-orange-400 transition-colors" style={{ width: '4%' }}></div>
              </div>
            </div>

            <div 
                className="group cursor-pointer p-2 -mx-2 rounded hover:bg-gray-50 transition-colors"
                onClick={() => onCategoryClick('Danh sách: Béo phì', 'danger')}
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 group-hover:text-red-600 font-medium transition-colors">Béo phì</span>
                <span className="font-bold text-gray-800">3%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-red-500 h-2.5 rounded-full shadow-sm group-hover:bg-red-400 transition-colors" style={{ width: '3%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications / Alerts */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-800 font-bold text-base mb-6">Thông báo cần chú ý</h3>
          
          <div className="space-y-4">
            <div 
                className="flex gap-3 items-start p-3 bg-red-50 rounded border border-red-100 cursor-pointer hover:bg-red-100 transition-colors group"
                onClick={onAssessmentClick}
            >
              <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-red-700">Chưa hoàn thành đánh giá</h4>
                    <ChevronRight size={14} className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-gray-600 mt-1">Lớp Chồi 2 còn 5 học sinh chưa có nhận xét tháng 9.</p>
              </div>
            </div>

            <div 
                className="flex gap-3 items-start p-3 bg-yellow-50 rounded border border-yellow-100 cursor-pointer hover:bg-yellow-100 transition-colors group"
                onClick={onHealthClick}
            >
              <AlertCircle size={18} className="text-yellow-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-yellow-700">Cập nhật sức khỏe</h4>
                    <ChevronRight size={14} className="text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-gray-600 mt-1">3 học sinh có dấu hiệu sốt virus tại Lớp Lá 1.</p>
              </div>
            </div>

            <div 
                className="flex gap-3 items-start p-3 bg-blue-50 rounded border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors group"
                onClick={onEventClick}
            >
              <Calendar size={18} className="text-blue-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-700">Sự kiện sắp tới</h4>
                    <ChevronRight size={14} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-gray-600 mt-1">Khám sức khỏe định kỳ toàn trường vào ngày 15/10.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
