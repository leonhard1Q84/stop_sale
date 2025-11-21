import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InventoryManagement from './pages/InventoryManagement';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Car, 
  Store, 
  Package, 
  Tag, 
  Settings,
  Download
} from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Menu items to mimic the screenshot
  const menuItems = [
    { icon: <LayoutDashboard size={18} />, label: '订单管理', hasSubmenu: true },
    { icon: <Car size={18} />, label: '车辆管理', hasSubmenu: true },
    { icon: <Store size={18} />, label: '门店与服务规则', hasSubmenu: true },
    { 
      icon: <Package size={18} />, 
      label: '库存管理', 
      active: true,
      hasSubmenu: true,
      submenu: [
        { label: '销售库存管理', active: true },
        { label: '车辆排班日历' },
        { label: '库存参数配置' }
      ]
    },
    { icon: <Tag size={18} />, label: '商品管理', hasSubmenu: true },
    { icon: <ShoppingCart size={18} />, label: '价格管理', hasSubmenu: true },
    { icon: <Settings size={18} />, label: '设备管理', hasSubmenu: true },
    { icon: <Download size={18} />, label: '任务中心', hasSubmenu: true },
    { icon: <Settings size={18} />, label: '系统管理', hasSubmenu: true },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f0f2f5]">
      {/* Sidebar */}
      <Sidebar 
        collapsed={isSidebarCollapsed} 
        menuItems={menuItems} 
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
      />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4">
          {/* Breadcrumb simulation */}
          <div className="mb-4 flex items-center text-sm text-gray-500">
            <span className="hover:text-primary cursor-pointer">首页</span>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">销售库存管理</span>
          </div>

          <InventoryManagement />
        </main>
      </div>
    </div>
  );
};

export default App;