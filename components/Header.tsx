import React from 'react';
import { Menu, Bell, Search, User, Maximize2, RotateCw } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white h-12 shadow-sm flex items-center justify-between px-4 z-10">
      <div className="flex items-center">
        <button className="p-1 hover:bg-gray-100 rounded">
          <Menu size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <button className="p-1 hover:bg-gray-100 rounded"><Search size={18} /></button>
        <button className="p-1 hover:bg-gray-100 rounded"><Maximize2 size={18} /></button>
        <span className="text-sm">简体中文</span>
        <div className="flex items-center gap-2 cursor-pointer">
           <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-primary">
             <User size={14} />
           </div>
           <span className="text-sm font-medium">admin</span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded"><RotateCw size={16} /></button>
      </div>
    </header>
  );
};

export default Header;