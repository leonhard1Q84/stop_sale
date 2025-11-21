import React from 'react';
import { ChevronDown, ChevronRight, Truck } from 'lucide-react';

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  hasSubmenu?: boolean;
  active?: boolean;
  submenu?: { label: string; active?: boolean }[];
}

interface SidebarProps {
  collapsed: boolean;
  menuItems: MenuItem[];
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, menuItems }) => {
  return (
    <div className={`bg-sidebar text-gray-400 flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} flex-shrink-0`}>
      {/* Logo Area */}
      <div className="h-16 flex items-center justify-center bg-[#002140] text-white font-bold text-lg overflow-hidden whitespace-nowrap">
        {collapsed ? <Truck className="text-primary" /> : (
          <div className="flex items-center gap-2 px-4">
            <Truck className="text-primary" />
            <span>Fleetedge</span>
          </div>
        )}
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item, idx) => (
          <div key={idx}>
            <div 
              className={`
                flex items-center px-4 py-3 cursor-pointer hover:text-white transition-colors
                ${item.active ? 'text-white' : ''}
              `}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="ml-3 text-sm font-medium flex-1">{item.label}</span>
                  {item.hasSubmenu && (
                    item.active ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                  )}
                </>
              )}
            </div>
            
            {/* Submenu - only showing if active for this demo */}
            {!collapsed && item.active && item.submenu && (
              <div className="bg-[#000c17]">
                {item.submenu.map((sub, subIdx) => (
                  <div 
                    key={subIdx}
                    className={`
                      pl-12 pr-4 py-2 text-sm cursor-pointer hover:text-white transition-colors
                      ${sub.active ? 'text-white bg-primary' : ''}
                    `}
                  >
                    {sub.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;