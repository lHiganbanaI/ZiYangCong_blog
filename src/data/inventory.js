// ============================================
// 🧵 球线库存 —— 紫洋葱的穿线备货
// ------------------------------------------------------------
// 每条记录字段：
//   brand     品牌
//   model     型号
//   spec      规格（线径 / 长度等，可空）
//   stock     库存数量（盘 / 包）
//   unit      单位（默认「盘」）
//   note      备注
// ------------------------------------------------------------
// 👉 盘点后直接改 stock 数字即可，刷新页面就能看到
// ============================================

export const lineInventory = [
  // —— 尤尼克斯 ——
  { brand: '尤尼克斯', model: 'bg80', spec: '0.68mm', stock: 6, unit: '盘', note: '常用主线' },
  { brand: '尤尼克斯', model: 'bg80p', spec: '0.68mm', stock: 4, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'xb63', spec: '0.63mm', stock: 3, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'xb65', spec: '0.65mm', stock: 2, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'n65', spec: '0.65mm', stock: 2, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'ab', spec: '子母线', stock: 2, unit: '套', note: '' },
  { brand: '尤尼克斯', model: 'bgas', spec: '0.61mm', stock: 1, unit: '盘', note: '超细高弹' },
  { brand: '尤尼克斯', model: 'ti63p', spec: '0.63mm', stock: 1, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'dx70p', spec: '0.70mm', stock: 1, unit: '盘', note: '' },
  { brand: '尤尼克斯', model: 'zm62', spec: '0.62mm', stock: 1, unit: '盘', note: '' },

  // —— 熏风 ——
  { brand: '熏风', model: 'js63', spec: '0.63mm', stock: 8, unit: '盘', note: '最常用' },
  { brand: '熏风', model: 'js65', spec: '0.65mm', stock: 5, unit: '盘', note: '自己常用' },

  // —— 威克多 ——
  { brand: '威克多', model: 'vbs66n', spec: '0.66mm', stock: 4, unit: '盘', note: '' },
  { brand: '威克多', model: 'vbs100', spec: '1.00mm', stock: 2, unit: '盘', note: '耐打训练线' },

  // —— 科祖纳 ——
  { brand: '科祖纳', model: 'kzn z63x', spec: '0.63mm', stock: 2, unit: '盘', note: '' },
  { brand: '科祖纳', model: 'kzn z65', spec: '0.65mm', stock: 1, unit: '盘', note: '' },
  { brand: '科祖纳', model: 'z58', spec: '0.58mm', stock: 1, unit: '盘', note: '' },

  // —— 其它 ——
  { brand: '泰昂', model: 'taan80', spec: '0.68mm', stock: 2, unit: '盘', note: '' },
  { brand: '爱坤', model: 'cx63', spec: '0.63mm', stock: 1, unit: '盘', note: '' },
  { brand: '爱坤', model: 'cx66', spec: '0.66mm', stock: 1, unit: '盘', note: '' },
  { brand: '华羽', model: '水晶', spec: '', stock: 1, unit: '盘', note: '' },
  { brand: 'wong', model: 'wong80', spec: '', stock: 1, unit: '盘', note: '' },
  { brand: '核能矩阵', model: 'ti63p', spec: '0.63mm', stock: 1, unit: '盘', note: '' },
  { brand: '李宁', model: 'n63', spec: '0.63mm', stock: 2, unit: '盘', note: '' },
]
