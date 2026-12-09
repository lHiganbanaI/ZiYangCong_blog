// ============================================
// 🧵 球线库存 —— 紫洋葱的穿线备货
// ------------------------------------------------------------
// 每条记录字段：
//   brand     品牌
//   model     型号
//   spec      规格（线径等，可空）
//   stock     库存数量
//   unit      单位（默认「根」）
//   note      备注
// ------------------------------------------------------------
// 👉 盘点后直接改 stock 数字即可，刷新页面就能看到
// ============================================

export const lineInventory = [
  { brand: '尤尼克斯', model: 'bg80p', spec: '0.68mm', stock: 1, unit: '根', note: '' },
  { brand: '威克多', model: 'vs-100', spec: '', stock: 2, unit: '根', note: '白 1 / 蓝 1' },
  { brand: '尤尼克斯', model: 'ion-68', spec: '0.68mm', stock: 1, unit: '根', note: '' },
  { brand: '尤尼克斯', model: 'ti63p', spec: '0.63mm', stock: 1, unit: '根', note: '' },
  { brand: '熏风', model: 'js63', spec: '0.63mm', stock: 4, unit: '根', note: '' },
  { brand: '熏风', model: 'js65', spec: '0.65mm', stock: 1, unit: '根', note: '' },
  { brand: '杂牌', model: '0.63 训练线', spec: '0.63mm', stock: 2, unit: '根', note: '' },
  { brand: '普瑞', model: '蛇线', spec: '', stock: 1, unit: '根', note: '' },
  { brand: '普瑞', model: '狼线', spec: '', stock: 1, unit: '根', note: '' },
]
