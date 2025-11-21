import React, { useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import InventoryTable from '../components/InventoryTable';
import StopSalesModal from '../components/StopSalesModal';
import { MOCK_INVENTORY } from '../constants';
import { InventoryItem, StopSalesPeriod } from '../types';

const InventoryManagement: React.FC = () => {
  // State for Inventory Data
  const [inventory, setInventory] = useState<InventoryItem[]>(MOCK_INVENTORY);

  // State for Filters (Visual Only for this demo)
  const [filters, setFilters] = useState({
    storeName: '',
    carModel: '',
    sippCode: '',
    isDesignated: '',
    status: ''
  });

  // State for Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEditingItem, setCurrentEditingItem] = useState<InventoryItem | null>(null);

  const handleOpenStopSales = (item: InventoryItem) => {
    setCurrentEditingItem(item);
    setIsModalOpen(true);
  };

  const handleSaveStopSales = (itemId: string, newPeriods: StopSalesPeriod[]) => {
    setInventory(prevInventory => 
      prevInventory.map(item => {
        if (item.id === itemId) {
          return { ...item, stopSalesPeriods: newPeriods };
        }
        return item;
      })
    );
  };

  return (
    <div className="space-y-4">
      {/* Filters Section */}
      <div className="bg-white p-4 rounded shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
           <div>
             <label className="block text-xs text-gray-500 mb-1">门店名称:</label>
             <select className="w-full border-gray-300 rounded text-sm h-9 text-gray-500">
                <option>请选择</option>
             </select>
           </div>
           <div>
             <label className="block text-xs text-gray-500 mb-1">车型名称:</label>
             <select className="w-full border-gray-300 rounded text-sm h-9 text-gray-500">
                <option>请选择</option>
             </select>
           </div>
           <div>
             <label className="block text-xs text-gray-500 mb-1">SIPP CODE:</label>
             <select className="w-full border-gray-300 rounded text-sm h-9 text-gray-500">
                <option>请选择</option>
             </select>
           </div>
           <div>
             <label className="block text-xs text-gray-500 mb-1">是否指定车型:</label>
             <select className="w-full border-gray-300 rounded text-sm h-9 text-gray-500">
                <option>请选择</option>
             </select>
           </div>
           <div>
             <label className="block text-xs text-gray-500 mb-1">车型状态:</label>
             <div className="flex gap-2">
                <select className="flex-1 border-gray-300 rounded text-sm h-9 text-gray-500">
                    <option>请选择</option>
                </select>
                <button className="h-9 px-3 bg-transparent border border-gray-300 rounded text-gray-600 hover:text-primary hover:border-primary flex items-center gap-1 text-sm">
                    <Search size={14} /> 搜索
                </button>
                <button className="h-9 px-3 bg-transparent border border-gray-300 rounded text-gray-600 hover:text-primary hover:border-primary flex items-center gap-1 text-sm">
                    <RotateCcw size={14} /> 重置
                </button>
             </div>
           </div>
        </div>

        <div className="flex gap-2 pt-2 border-t border-dashed border-gray-200 mt-2">
            <button className="px-4 py-1.5 bg-blue-50 text-primary border border-blue-100 rounded text-sm hover:bg-blue-100">批量启用/禁用</button>
            <button className="px-4 py-1.5 bg-orange-50 text-orange-600 border border-orange-100 rounded text-sm hover:bg-orange-100">批量设置停售/开售</button>
            <button className="px-4 py-1.5 bg-gray-50 text-gray-600 border border-gray-200 rounded text-sm hover:bg-gray-100">批量确认方式设置</button>
        </div>
      </div>

      {/* Table Section */}
      <InventoryTable 
        data={inventory} 
        onOpenStopSales={handleOpenStopSales} 
      />

      {/* Modals */}
      <StopSalesModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={currentEditingItem}
        onSave={handleSaveStopSales}
      />
    </div>
  );
};

export default InventoryManagement;