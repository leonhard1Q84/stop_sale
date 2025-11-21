import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { InventoryItem, StopSalesPeriod } from '../types';
import { ChevronDown } from 'lucide-react';

interface InventoryTableProps {
  data: InventoryItem[];
  onOpenStopSales: (item: InventoryItem) => void;
}

// Helper for Local ISO String (YYYY-MM-DDTHH:mm)
const getLocalNowISO = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localDate = new Date(now.getTime() - offset);
  return localDate.toISOString().slice(0, 16);
};

const ActionDropdown = ({ 
  item, 
  onOpenStopSales 
}: { 
  item: InventoryItem; 
  onOpenStopSales: (item: InventoryItem) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      // Calculate position to ensure it's visible
      // Align the right side of the dropdown with the right side of the button roughly
      // or just place it below.
      setPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right + window.scrollX - 96 // 96px is w-24
      });
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
       // We can't use ref.contains for the portal content easily here unless we ref the portal too
       // But standard approach is: if click is not on the button, close it.
       // The portal stops propagation? No. 
       // Let's just use a window click listener that closes if it's open.
       if (isOpen && buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
          setIsOpen(false);
       }
    };
    
    if (isOpen) {
        window.addEventListener('click', handleClickOutside);
        // Also close on scroll to prevent floating detached menu
        window.addEventListener('scroll', () => setIsOpen(false), true);
    }
    
    return () => {
        window.removeEventListener('click', handleClickOutside);
        window.removeEventListener('scroll', () => setIsOpen(false), true);
    };
  }, [isOpen]);

  return (
    <>
      <div 
        ref={buttonRef}
        className="inline-flex items-center justify-center text-primary text-xs cursor-pointer hover:underline select-none"
        onClick={toggle}
      >
        操作 <ChevronDown size={10} className="ml-0.5" />
      </div>
      
      {isOpen && createPortal(
        <div 
          className="fixed z-[9999] bg-white shadow-xl rounded border border-gray-100 py-1 text-left w-24"
          style={{ top: position.top, left: position.left }}
          onClick={(e) => e.stopPropagation()}
        >
            <div className="px-3 py-2 hover:bg-gray-50 text-xs cursor-pointer text-gray-700" onClick={() => setIsOpen(false)}>编辑</div>
            <div className="px-3 py-2 hover:bg-gray-50 text-xs cursor-pointer text-gray-700" onClick={() => setIsOpen(false)}>禁用</div>
            <div 
                className="px-3 py-2 hover:bg-blue-50 text-xs cursor-pointer text-primary font-medium"
                onClick={() => {
                    setIsOpen(false);
                    onOpenStopSales(item);
                }}
            >
                停售设置
            </div>
            <div className="px-3 py-2 hover:bg-gray-50 text-xs cursor-pointer text-gray-700" onClick={() => setIsOpen(false)}>设置共享</div>
            <div className="px-3 py-2 hover:bg-gray-50 text-xs cursor-pointer text-gray-700" onClick={() => setIsOpen(false)}>修改确认方式</div>
        </div>,
        document.body
      )}
    </>
  );
};

const InventoryTable: React.FC<InventoryTableProps> = ({ data, onOpenStopSales }) => {
  
  const formatStopSales = (periods: StopSalesPeriod[]) => {
    const now = getLocalNowISO();
    // Filter: Active AND Not Expired (endTime > now)
    // Comparison of ISO strings works for Local Time as requested
    const activePeriods = periods.filter(p => p.status === 'active' && p.endTime > now);
    
    if (activePeriods.length === 0) return <span className="text-gray-400">--</span>;

    // Sort by start time
    activePeriods.sort((a, b) => a.startTime.localeCompare(b.startTime));

    return (
      <div className="flex flex-col gap-1 items-start">
        {activePeriods.map(p => (
          <span key={p.id} className="text-xxs text-gray-600 whitespace-nowrap bg-yellow-50 px-1.5 py-0.5 rounded border border-yellow-200">
            {p.startTime.replace('T', ' ')} ~ {p.endTime.replace('T', ' ')}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white border rounded-sm shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto flex-1">
        <table className="w-full min-w-[1200px] table-fixed">
          <colgroup>
             <col className="w-10" />
             <col className="w-24" />
             <col className="w-20" />
             <col className="w-32" />
             <col className="w-20" />
             <col className="w-20" />
             <col className="w-20" />
             <col className="w-24" />
             <col className="w-24" />
             <col className="w-20" />
             <col className="w-24" />
             <col className="w-48" />
             <col className="w-20" />
             <col className="w-20" /> 
          </colgroup>
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="py-3 px-4"><input type="checkbox" className="rounded border-gray-300" /></th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">门店名称</th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">SIPP Code</th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">车型名称</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">实际车辆数量</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">允许超售量</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">共享可用数</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">允许被共享车辆数</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">车型被共享方案</th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">是否指定车型</th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">是否立即确认</th>
              <th className="py-3 px-2 text-left text-xs font-medium text-gray-500">停售时间</th>
              <th className="py-3 px-2 text-center text-xs font-medium text-gray-500">车型状态</th>
              <th className="py-3 px-4 text-center text-xs font-medium text-gray-500 sticky right-0 z-10 bg-gray-50 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)]">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-blue-50 group transition-colors">
                <td className="py-3 px-4"><input type="checkbox" className="rounded border-gray-300" /></td>
                <td className="py-3 px-2 text-sm text-gray-600 truncate" title={item.storeName}>{item.storeName}</td>
                <td className="py-3 px-2 text-sm text-gray-600">{item.sippCode}</td>
                <td className="py-3 px-2 text-sm text-primary cursor-pointer hover:underline truncate" title={item.carModel}>{item.carModel}</td>
                <td className="py-3 px-2 text-center text-sm text-primary">{item.actualQuantity}</td>
                <td className="py-3 px-2 text-center text-sm text-gray-600">{item.allowedOverSell === -1 ? '不限' : item.allowedOverSell}</td>
                <td className="py-3 px-2 text-center text-sm text-gray-600">{item.sharedCount}</td>
                <td className="py-3 px-2 text-center text-sm text-gray-600">{item.allowedSharedCount}</td>
                <td className="py-3 px-2 text-center text-sm text-gray-600">{item.shareScheme}</td>
                <td className="py-3 px-2 text-left text-sm text-gray-600">{item.isDesignated ? '是' : '否'}</td>
                <td className="py-3 px-2 text-left text-sm text-gray-600 truncate">{item.confirmType}</td>
                <td className="py-3 px-2 text-left">
                  {formatStopSales(item.stopSalesPeriods)}
                </td>
                <td className="py-3 px-2 text-center text-sm">
                   <span className={`px-2 py-0.5 rounded-full text-xs ${item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                     {item.status === 'Active' ? '启用' : '禁用'}
                   </span>
                </td>
                <td className="py-3 px-4 text-center sticky right-0 bg-white group-hover:bg-blue-50 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)] transition-colors">
                   <ActionDropdown item={item} onOpenStopSales={onOpenStopSales} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;