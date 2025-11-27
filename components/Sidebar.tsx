import React from 'react';
import { BookOpen, School, LayoutDashboard, Users, GraduationCap } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  return (
    <div className="w-64 bg-[#0B1320] text-white flex flex-col h-screen fixed left-0 top-0 z-20 transition-all duration-300">
      {/* Logo Area */}
      <div className="h-16 flex items-center justify-center border-b border-gray-800">
        <div className="flex items-center gap-2">
            {/* Placeholder for the Logo in the image */}
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#0B1320] font-bold text-xs border-2 border-blue-500 overflow-hidden">
                <img src="https://picsum.photos/40/40" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-lg tracking-tight">VIET NAM</span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-4 overflow-y-auto">
        
        {/* Principal Section */}
        <div className="mb-2 px-4">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Quản lý chung</span>
        </div>

        <div className="group relative mb-1">
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
              activeView === 'dashboard' 
                ? 'bg-[#1F2937] border-l-4 border-blue-500 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800 border-l-4 border-transparent'
            }`}
          >
             <LayoutDashboard size={18} />
             <span>Tổng quan</span>
          </button>
        </div>

        <div className="group relative mb-6">
          <button 
            onClick={() => onNavigate('records')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
              activeView === 'records' 
                ? 'bg-[#1F2937] border-l-4 border-blue-500 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800 border-l-4 border-transparent'
            }`}
          >
             <Users size={18} />
             <span>Hồ sơ học sinh</span>
          </button>
        </div>

        {/* Classroom Section */}
        <div className="mb-2 px-4">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sổ liên lạc</span>
        </div>

        <div className="group relative mb-1">
          <button 
            onClick={() => onNavigate('kindergarten')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
              activeView === 'kindergarten' 
                ? 'bg-[#1F2937] border-l-4 border-blue-500 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800 border-l-4 border-transparent'
            }`}
          >
             <GraduationCap size={18} />
             <span>Sổ Bé Ngoan - Mẫu giáo</span>
          </button>
        </div>
        <div className="group relative">
          <button 
            onClick={() => onNavigate('nursery')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
              activeView === 'nursery' 
                ? 'bg-[#1F2937] border-l-4 border-blue-500 text-white' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800 border-l-4 border-transparent'
            }`}
          >
             <BookOpen size={18} />
             <span>Sổ Bé Ngoan - Nhà trẻ</span>
          </button>
        </div>
      </nav>
    </div>
  );
};