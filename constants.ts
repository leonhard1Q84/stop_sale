import { InventoryItem, CarStatus } from './types';

export const MOCK_INVENTORY: InventoryItem[] = [
  {
    id: '1',
    storeName: 'Charles测试...',
    sippCode: 'HLAR',
    carModel: 'Nissan Almera',
    actualQuantity: 1,
    allowedOverSell: 5,
    sharedCount: 1,
    allowedSharedCount: 1,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '无库存时，手动确认',
    status: CarStatus.Active,
    stopSalesPeriods: []
  },
  {
    id: '2',
    storeName: 'Charles测试...',
    sippCode: 'CCAV',
    carModel: 'Honda Fit',
    actualQuantity: 0,
    allowedOverSell: 0,
    sharedCount: 1,
    allowedSharedCount: 0,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '立即确认',
    status: CarStatus.Active,
    stopSalesPeriods: []
  },
  {
    id: '3',
    storeName: '上野駅(非实店...',
    sippCode: 'MVAM',
    carModel: 'Toyota Voxy 7 seats',
    actualQuantity: 0,
    allowedOverSell: -1,
    sharedCount: 0,
    allowedSharedCount: 0,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '立即确认',
    status: CarStatus.Active,
    stopSalesPeriods: [
      {
        id: 'p1',
        startTime: '2025-12-23T00:00',
        endTime: '2026-01-05T00:00',
        status: 'active'
      }
    ]
  },
  {
    id: '4',
    storeName: '上野駅(非实店...',
    sippCode: 'IMAV',
    carModel: 'Toyota Esquire',
    actualQuantity: 0,
    allowedOverSell: -1,
    sharedCount: 0,
    allowedSharedCount: 0,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '立即确认',
    status: CarStatus.Active,
    stopSalesPeriods: [
        {
          id: 'p2',
          startTime: '2025-12-23T00:00',
          endTime: '2026-01-05T00:00',
          status: 'active'
        }
      ]
  },
  {
    id: '5',
    storeName: '羽田空港',
    sippCode: 'DDAZ',
    carModel: 'Nissan Note X',
    actualQuantity: 0,
    allowedOverSell: 0,
    sharedCount: 61,
    allowedSharedCount: 0,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '立即确认',
    status: CarStatus.Active,
    stopSalesPeriods: []
  },
    {
    id: '6',
    storeName: '成田机场',
    sippCode: 'CDAZ',
    carModel: 'Nissan Aura',
    actualQuantity: 0,
    allowedOverSell: 0,
    sharedCount: 61,
    allowedSharedCount: 0,
    shareScheme: '未设置',
    isDesignated: false,
    confirmType: '立即确认',
    status: CarStatus.Active,
    stopSalesPeriods: []
  },
];