import React from 'react';

export const FilterSection: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Row 1 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-700">Lớp</label>
          <div className="relative">
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white appearance-none">
              <option>Tất cả</option>
              <option>Lớp Lá 1</option>
              <option>Lớp Chồi 2</option>
            </select>
            {/* Custom arrow for select */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-700">Tìm kiếm (Tên | Mã học sinh)</label>
          <input 
            type="text" 
            placeholder="Gõ từ khóa để tìm kiếm" 
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400"
          />
        </div>

        {/* Row 2 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-700">Mã số</label>
          <input 
            type="text" 
            placeholder="Nhập mã số để lọc" 
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-700">Mã định danh</label>
          <input 
            type="text" 
            placeholder="Nhập mã định danh để lọc" 
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button className="bg-[#5c6bc0] hover:bg-[#3f51b5] text-white text-sm font-medium px-6 py-2 rounded shadow transition-colors">
          Khởi tạo sổ
        </button>
      </div>
    </div>
  );
};