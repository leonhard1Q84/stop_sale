export enum CarStatus {
  Active = 'Active', // 启用
  Disabled = 'Disabled', // 禁用
}

export type StopSalesStatus = 'active' | 'cancelled';

export interface StopSalesPeriod {
  id: string;
  startTime: string; // Format: YYYY-MM-DDTHH:mm (Local time string)
  endTime: string;   // Format: YYYY-MM-DDTHH:mm (Local time string)
  status: StopSalesStatus;
}

export interface InventoryItem {
  id: string;
  storeName: string;
  sippCode: string;
  carModel: string;
  actualQuantity: number;
  allowedOverSell: number;
  sharedCount: number;
  allowedSharedCount: number;
  shareScheme: string;
  isDesignated: boolean;
  confirmType: string; // e.g., 'Immediate' or 'Manual'
  status: CarStatus;
  stopSalesPeriods: StopSalesPeriod[];
}

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}
