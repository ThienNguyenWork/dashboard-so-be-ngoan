import React from 'react';
import { Menu, Search, ScanLine, Bell, CornerDownLeft, User, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 fixed top-0 left-64 right-0 z-10">
      <div className="flex items-center gap-4">
        <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Sổ bé ngoan</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-blue-600">
          <Search size={20} />
        </button>
        <button className="text-gray-500 hover:text-blue-600">
          <ScanLine size={20} />
        </button>
        <button className="text-gray-500 hover:text-blue-600 relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <button className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors">
          <CornerDownLeft size={16} />
          Quay lại trang chủ
        </button>

        <div className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1 cursor-pointer hover:bg-gray-50">
          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
            <User size={14} />
          </div>
          <span className="text-xs font-semibold text-gray-700">Xin chào, NGUYỄN NGỌC THANH</span>
          <ChevronDown size={14} className="text-gray-500" />
        </div>
      </div>
    </header>
  );
};