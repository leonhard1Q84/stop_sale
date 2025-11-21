import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, AlertCircle } from 'lucide-react';
import { InventoryItem, StopSalesPeriod } from '../types';

interface StopSalesModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: InventoryItem | null;
  onSave: (itemId: string, periods: StopSalesPeriod[]) => void;
}

// Helper: Get Local ISO String for comparison and inputs (YYYY-MM-DDTHH:mm)
const getLocalNowISO = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localDate = new Date(now.getTime() - offset);
  return localDate.toISOString().slice(0, 16);
};

const StopSalesModal: React.FC<StopSalesModalProps> = ({ isOpen, onClose, item, onSave }) => {
  const [periods, setPeriods] = useState<StopSalesPeriod[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load periods when modal opens
  useEffect(() => {
    if (isOpen && item) {
      const now = getLocalNowISO();
      // Requirement 2 & 3: Only show/modify currently unexpired periods.
      // Filter out cancelled and expired items for the editing UI.
      const activeFuturePeriods = item.stopSalesPeriods.filter(p => 
        p.status === 'active' && p.endTime > now
      );
      // Deep copy
      setPeriods(JSON.parse(JSON.stringify(activeFuturePeriods)));
      setError(null);
    }
  }, [isOpen, item]);

  const handleAddPeriod = () => {
    const newId = `temp-${Date.now()}`;
    
    // Default: Start next hour, End +1 hour from start
    const now = new Date();
    now.setMinutes(0);
    now.setSeconds(0);
    now.setMilliseconds(0);
    // Add 1 hour for start
    const start = new Date(now.getTime() + 3600000);
    const end = new Date(start.getTime() + 3600000);

    // Format to local string YYYY-MM-DDTHH:mm
    const toLocalISO = (d: Date) => {
      const offset = d.getTimezoneOffset() * 60000;
      return new Date(d.getTime() - offset).toISOString().slice(0, 16);
    };

    setPeriods([
      ...periods,
      {
        id: newId,
        startTime: toLocalISO(start),
        endTime: toLocalISO(end),
        status: 'active',
      },
    ]);
    setError(null);
  };

  const handleDateChange = (id: string, field: 'startTime' | 'endTime', value: string) => {
    const updatedPeriods = periods.map(p => {
      if (p.id === id) {
        return { ...p, [field]: value };
      }
      return p;
    });
    setPeriods(updatedPeriods);
    setError(null);
  };

  const handleDelete = (id: string) => {
    // Remove from UI list. The actual "Cancellation" logic happens on Save.
    setPeriods(periods.filter(p => p.id !== id));
    setError(null);
  };

  const validatePeriods = (): boolean => {
    // 1. Basic validation
    for (const p of periods) {
      if (!p.startTime || !p.endTime) {
        setError("请完整填写所有时间段");
        return false;
      }
      if (p.startTime >= p.endTime) {
        setError("开始时间必须早于结束时间");
        return false;
      }
    }

    // 2. Overlap Validation (Requirement 2)
    // Sort by start time
    const sorted = [...periods].sort((a, b) => a.startTime.localeCompare(b.startTime));
    
    for (let i = 0; i < sorted.length - 1; i++) {
      const current = sorted[i];
      const next = sorted[i + 1];

      // Overlap condition: Next Start < Current End
      // (Since we sorted by start time, Next Start >= Current Start is guaranteed)
      if (next.startTime < current.endTime) {
        setError(`时间段冲突: ${current.startTime.replace('T', ' ')} ~ ${current.endTime.replace('T', ' ')} 与下一时段重叠`);
        return false;
      }
    }

    return true;
  };

  const handleSave = () => {
    if (!validatePeriods()) return;

    if (item) {
      const now = getLocalNowISO();
      
      // Identify the set of IDs that were initially loaded into the form (Active & Future)
      // This determines what the user *could* have deleted.
      const originalEditableIds = new Set(
        item.stopSalesPeriods
          .filter(p => p.status === 'active' && p.endTime > now)
          .map(p => p.id)
      );

      // IDs currently in the form
      const currentIds = new Set(periods.map(p => p.id));

      // 1. Find deleted items: IDs that were editable but are no longer in the form
      const cancelledItems = item.stopSalesPeriods
        .filter(p => originalEditableIds.has(p.id) && !currentIds.has(p.id))
        .map(p => ({ ...p, status: 'cancelled' as const }));

      // 2. Find untouchable items: Expired or already cancelled items that were never loaded into the form
      // We must preserve these.
      const untouchableItems = item.stopSalesPeriods.filter(p => !originalEditableIds.has(p.id));

      // 3. Combine: Untouchable + Cancelled + Current(Active/New/Updated)
      const finalPeriods = [
        ...untouchableItems,
        ...cancelledItems,
        ...periods
      ];

      onSave(item.id, finalPeriods);
      onClose();
    }
  };

  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-full flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h3 className="text-lg font-medium text-gray-800">停售设置</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="bg-blue-50 p-4 rounded mb-6 border border-blue-100">
            <div className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
              <span className="text-gray-500">门店:</span>
              <span className="text-gray-800 font-medium">{item.storeName}</span>
              
              <span className="text-gray-500">车型:</span>
              <span className="text-gray-800 font-medium">{item.carModel}</span>
            </div>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-700">停售时段配置</span>
            <button 
              onClick={handleAddPeriod}
              className="flex items-center gap-1 text-white bg-primary hover:bg-primary-hover px-3 py-1.5 rounded text-xs transition-colors shadow-sm"
            >
              <Plus size={14} /> 新增时段
            </button>
          </div>

          {periods.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded border border-dashed border-gray-300 text-gray-400">
               <span className="text-sm">暂无生效中的停售设置</span>
               <span className="text-xs mt-1 text-gray-300">点击右上角新增</span>
             </div>
          ) : (
            <div className="space-y-3">
              {periods.map((period, index) => (
                <div key={period.id} className="flex items-center gap-3 group animate-in slide-in-from-left-2 duration-200" style={{ animationDelay: `${index * 50}ms` }}>
                  <span className="text-xs text-gray-400 w-6 text-right">{index + 1}.</span>
                  <div className="flex-1 flex items-center gap-2 p-3 border rounded bg-white shadow-sm group-hover:border-blue-200 transition-colors">
                    <div className="flex-1">
                        <label className="block text-xs text-gray-400 mb-1">开始时间</label>
                        <input
                        type="datetime-local"
                        value={period.startTime}
                        onChange={(e) => handleDateChange(period.id, 'startTime', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-primary outline-none text-gray-700"
                        />
                    </div>
                    <span className="text-gray-300 mt-4">→</span>
                    <div className="flex-1">
                        <label className="block text-xs text-gray-400 mb-1">结束时间</label>
                        <input
                        type="datetime-local"
                        value={period.endTime}
                        onChange={(e) => handleDateChange(period.id, 'endTime', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-primary outline-none text-gray-700"
                        />
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(period.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
                    title="移除 (将置为取消状态)"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm flex items-start gap-2 rounded">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 flex items-start gap-2 p-3 bg-yellow-50 text-yellow-700 text-xs rounded border border-yellow-100">
             <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
             <div>
                <p className="font-medium mb-1">说明：</p>
                <ul className="list-disc list-inside space-y-1 opacity-90">
                    <li>时间均为当地时间。</li>
                    <li>停售时段之间不可重叠。</li>
                    <li>删除时段将标记为“已取消”，不会丢失历史记录。</li>
                </ul>
             </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 rounded-b-lg flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2 border border-gray-300 rounded text-sm text-gray-600 hover:border-gray-400 hover:bg-white transition-colors font-medium"
          >
            取消
          </button>
          <button 
            onClick={handleSave}
            className="px-5 py-2 bg-primary text-white rounded text-sm hover:bg-primary-hover shadow-sm transition-colors font-medium"
          >
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
};

export default StopSalesModal;