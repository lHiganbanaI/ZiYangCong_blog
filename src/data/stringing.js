// ============================================
// 🧵 拉线记录 —— 紫洋葱的穿线工作台账
// ------------------------------------------------------------
// 紫洋葱是一名穿线师，这里的记录是"我帮别人拉的线"
// 用于管理自己的穿线业务和库存（线材 / 球拍）
// ------------------------------------------------------------
// 每条记录字段：
//   date     日期（原记录写法，如 12.4 / 10.30 / 忘了）
//   racket   球拍型号
//   brand    球拍品牌（★可编辑，会自动补全）
//   line     线材型号（含型号中的数字）
//   lineBrand 线材品牌（★可编辑，会自动补全）
//   tension  磅数
//   method   拉线方法：尤尼克斯四节 / 李宁两节改 / sz
//   note     备注（预拉10% = 预先拉伸 10% 之类）
//   owner    球拍主人：默认填「史蒂夫」
//              · 改成其他名字 → 归类到该客户
//              · 留空 ''      → 归类为「自己的球拍」
// ------------------------------------------------------------
// 👉 添加新记录：在数组最上面加一行，例如
//    { date: '12.10', racket: '龙牙二代', line: 'bg80', tension: '26 28',
//      method: '李宁两节改', note: '', owner: '史蒂夫' }
//    （在网页上点「＋ 新增记录」也可以，会默认填好史蒂夫）
// ------------------------------------------------------------
// 磅数整理规则（紫洋葱本人确认）：
//   · 磅数 = 最后两个数字，如 26 28
//   · 若倒数第三个也是数字，那它是线的型号一部分
//     例：波力未知 wong 63 25 27 → 线 "wong 63"，磅数 "25 27"
//     例：88dt ab 26 28          → 线 "ab"，磅数 "26 28"
//   · 若连续数字组后还跟 "预拉10%"，则它前面的两个数字是磅数
//     例：9000p kzn z65 26 28 sz 预 10 → 磅数 "26 28"，备注 "预 10"
// ------------------------------------------------------------
// 最新的一条放最上面，照着格式继续加即可
// ============================================

export const stringingRecords = [
  { date: '忘了', racket: 'wong DX-12', brand: 'wong', line: '未知训练线', lineBrand: '未知', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '忘了', racket: '博奇之枪', brand: '爱坤', line: 'cx66', lineBrand: '爱坤', tension: '26 28', method: 'sz', note: '', owner: '紫洋葱' },
  { date: '12.7', racket: '弓箭11Pro', brand: '尤尼克斯', line: 'vbs66n', lineBrand: '威克多', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '窦嘉琦' },
  { date: '12.7', racket: '战戟9000', brand: '李宁', line: 'kzn z63x', lineBrand: '科祖纳', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '12.6', racket: '的幸', brand: '的幸', line: '未知线', lineBrand: '未知', tension: '25 26', method: 'sz', note: '', owner: '史蒂夫' },
  { date: '12.6', racket: '小铁锤', brand: '威克多', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '12.6', racket: '战戟小马达', brand: '李宁', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '12.6', racket: '天斧88dPro', brand: '尤尼克斯', line: 'bg80', lineBrand: '尤尼克斯', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '12.5', racket: '小铁锤Pro', brand: '威克多', line: 'js65', lineBrand: '熏风', tension: '25 26', method: '李宁两节改', note: '预拉10%', owner: '史蒂夫' },
  { date: '12.4', racket: '龙牙二代Pro', brand: '威克多', line: 'bg80', lineBrand: '尤尼克斯', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '王渊' },
  { date: '12.4', racket: '雷霆 80', brand: '李宁', line: 'taan80', lineBrand: '泰昂', tension: '25 27', method: '尤尼克斯四节', note: '', owner: '史蒂夫' },
  { date: '12.4', racket: '波力未知', brand: '波力', line: 'wong 63', lineBrand: '尤尼克斯', tension: '25 27', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '12.3', racket: '战戟9000', brand: '李宁', line: 'n63', lineBrand: '李宁', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '12.3', racket: '核能矩阵 影袭8000', brand: '核能矩阵', line: 'ti63p', lineBrand: '核能矩阵', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '12.3', racket: '龙牙二代', brand: '威克多', line: 'bg80', lineBrand: '尤尼克斯', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.30', racket: '雷霆90new', brand: '李宁', line: 'bg80p', lineBrand: '尤尼克斯', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '11.30', racket: '天斧77 Pro', brand: '尤尼克斯', line: 'xb63', lineBrand: '尤尼克斯', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.30', racket: 's1000', brand: '雷利特', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.30', racket: 'wong 明', brand: 'wong', line: 'zm62', lineBrand: '未知', tension: '26 27', method: '尤尼克斯四节', note: '', owner: '紫洋葱' },
  { date: '11.29', racket: '龙牙缪斯二代', brand: '威克多', line: 'js65', lineBrand: '熏风', tension: '26 27', method: '李宁两节改', note: '', owner: '王雨思' },
  { date: '11.29', racket: '普瑞 未知', brand: '普瑞', line: 'vbs100', lineBrand: '威克多', tension: '27', method: '李宁两节改', note: '', owner: '邢函逸' },
  { date: '11.28', racket: 'wong zf2', brand: 'wong', line: 'vbs100', lineBrand: '威克多', tension: '26 26', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.28', racket: '烟花', brand: '川崎', line: 'js63', lineBrand: '熏风', tension: '24 26', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.28', racket: '西瓜刀', brand: '威克多', line: 'vbs66n', lineBrand: '威克多', tension: '26 28', method: '李宁两节改', note: '', owner: '窦嘉琦' },
  { date: '11.26', racket: 'dzs', brand: '尤尼克斯', line: 'js63', lineBrand: '熏风', tension: '26 27', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.25', racket: '小隼 Pro', brand: '威克多', line: 'js63', lineBrand: '熏风', tension: '25 27', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.25', racket: '驭 12', brand: '威克多', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '11.23', racket: '天斧77 Pro', brand: '尤尼克斯', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '紫洋葱' },
  { date: '11.23', racket: '雷霆90new', brand: '李宁', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '11.20', racket: '雷霆80二代', brand: '李宁', line: '科祖纳 z58', lineBrand: '科祖纳', tension: '28 28', method: '李宁两节改', note: '', owner: '梁艺' },
  { date: '11.16', racket: 'ws79', brand: '李宁', line: 'dx70p', lineBrand: '的幸', tension: '25 27', method: '李宁两节改', note: '', owner: '王渊' },
  { date: '11.16', racket: '战戟9000', brand: '李宁', line: 'xb63', lineBrand: '尤尼克斯', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '11.16', racket: '雷霆90new', brand: '李宁', line: 'bg80p', lineBrand: '尤尼克斯', tension: '26 28', method: 'sz', note: '', owner: '紫洋葱' },
  { date: '11.14', racket: '龙牙一代', brand: '威克多', line: 'vbs66n', lineBrand: '威克多', tension: '26 28', method: '李宁两节改', note: '', owner: '窦嘉琦' },
  { date: '11.14', racket: '天斧77', brand: '尤尼克斯', line: 'taan80', lineBrand: '泰昂', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '史蒂夫' },
  { date: '11.13', racket: '天斧88dtour', brand: '尤尼克斯', line: 'ab', lineBrand: '尤尼克斯', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '紫洋葱' },
  { date: '11.13', racket: '雷霆90new', brand: '李宁', line: '训练线', lineBrand: '未知', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '11.11', racket: '神速 瑶光', brand: '威克多', line: 'vbs66n', lineBrand: '威克多', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.5', racket: '突袭 9', brand: '李宁', line: 'js63', lineBrand: '熏风', tension: '26 28', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '11.3', racket: '西瓜刀', brand: '威克多', line: '华羽水晶', lineBrand: '华羽', tension: '26 28', method: '李宁两节改', note: '', owner: '窦嘉琦' },
  { date: '10.30', racket: '战戟小马达', brand: '李宁', line: 'bgas', lineBrand: '尤尼克斯', tension: '25 27', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '10.28', racket: '战戟 6000', brand: '李宁', line: '未知', lineBrand: '未知', tension: '26 27', method: '李宁两节改', note: '', owner: '史蒂夫' },
  { date: '10.25', racket: '龙牙一代', brand: '威克多', line: 'vbs66n', lineBrand: '威克多', tension: '26 28', method: '李宁两节改', note: '', owner: '窦嘉琦' },
  { date: '10.16', racket: '神速 瑶光', brand: '威克多', line: 'xb65', lineBrand: '尤尼克斯', tension: '26 28', method: 'sz', note: '', owner: '史蒂夫' },
  { date: '10.8', racket: '战戟小马达', brand: '李宁', line: 'n65', lineBrand: '尤尼克斯', tension: '26 28', method: 'sz', note: '', owner: '史蒂夫' },
  { date: '10.8', racket: '龙牙一代', brand: '威克多', line: 'vbs66n', lineBrand: '威克多', tension: '27 28', method: '李宁两节改', note: '', owner: '窦嘉琦' },
  { date: '忘了', racket: '龙牙二代Pro', brand: '威克多', line: 'xb63', lineBrand: '尤尼克斯', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '王渊' },
  { date: '忘了', racket: '战戟9000', brand: '李宁', line: 'xb63', lineBrand: '尤尼克斯', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '忘了', racket: '驭 12', brand: '威克多', line: 'bg95', lineBrand: '尤尼克斯', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '忘了', racket: 'wong 明', brand: 'wong', line: 'wong80', lineBrand: 'wong', tension: '26 28', method: 'sz', note: '', owner: '史蒂夫' },
  { date: '忘了', racket: '天斧88dtour', brand: '尤尼克斯', line: 'cx63', lineBrand: '爱坤', tension: '26 28', method: '李宁两节改', note: '', owner: '紫洋葱' },
  { date: '忘了', racket: '战戟9000', brand: '李宁', line: 'kzn z65', lineBrand: '科祖纳', tension: '26 28', method: 'sz', note: '预拉10%', owner: '李昌贵' },
  { date: '忘了', racket: '战戟9000', brand: '李宁', line: 'kzn z66', lineBrand: '科祖纳', tension: '26 28', method: '李宁两节改', note: '', owner: '李昌贵' },
  { date: '忘了', racket: '龙牙二代Pro', brand: '威克多', line: 'kzn z63x', lineBrand: '科祖纳', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '王渊' },
  { date: '忘了', racket: '龙牙二代Pro', brand: '威克多', line: 'bg80', lineBrand: '尤尼克斯', tension: '26 28', method: '尤尼克斯四节', note: '', owner: '王渊' },
  { date: '忘了', racket: '雷霆 50', brand: '李宁', line: 'vbs66n', lineBrand: '威克多', tension: '25 27', method: '尤尼克斯四节', note: '', owner: '靳恒怡' },
]

// ============================================
// 可选品牌列表（用于新增/编辑时的下拉选择）
// ★ 三大厂在最前面，其余按常见程度排序
// ============================================

// 球拍品牌（下拉选项）
export const BRAND_OPTIONS = [
  '尤尼克斯',
  '李宁',
  '威克多',
  '波力',
  '熏风',
  '川崎',
  '亚狮龙',
  '凯胜',
  '美津浓',
  '高神',
  '奥利弗',
  'wong',
  '核能矩阵',
  '雷利特',
  '爱坤',
  '的幸',
  '胜利',       // 老叫法，兼容历史数据
  '未知',
]

// 球线品牌（下拉选项）
export const LINE_BRAND_OPTIONS = [
  '尤尼克斯',
  '李宁',
  '威克多',
  '熏风',
  '泰昂',
  '亚狮龙',
  '凯胜',
  '波力',
  '川崎',
  '高神',
  'wong',
  '核能矩阵',
  '雷利特',
  '科祖纳',
  '华羽',
  '爱坤',
  '的幸',
  '未知',
]

// ============================================
// 品牌识别规则（自动补全用）
// 在"添加/编辑"弹窗里保存时，会根据型号自动匹配品牌
// ★ 规则从上到下匹配，命中即止 → 越是特例越要放前面
// ============================================

// 球拍品牌关键词
export const RACKET_BRANDS = [
  // —— 特例优先 ——
  // 战戟9000 / 9000p：李宁（不是尤尼克斯）
  { brand: '李宁', keys: ['战戟9000', '战戟 9000', '9000p', '9000'] },
  // 雷霆90new / 90n：李宁（不是尤尼克斯）
  { brand: '李宁', keys: ['雷霆90new', '雷霆 90new', '90new', '雷霆90', '雷霆 90', '90n'] },
  // 龙牙系列（龙一/龙二/龙牙）：威克多
  { brand: '威克多', keys: ['龙牙', '龙二', '龙一', '龙牙缪斯'] },

  // —— 新增独立品牌（需放在海内外大厂前） ——
  { brand: 'wong', keys: ['wong'] },
  { brand: '核能矩阵', keys: ['核能矩阵'] },
  { brand: '雷利特', keys: ['雷利特', 'relit', 'reli'] },

  // —— 尤尼克斯 ——
  { brand: '尤尼克斯', keys: ['77 pro', '77p', 's1000', 'dzs', '88dt', 'arcsaber', 'astrox', 'nanoray', 'voltric', 'z-force', 'zf2'] },
  // —— 李宁 ——
  { brand: '李宁', keys: ['雷霆', '战戟', '突袭', '瑶光', '西瓜刀', '小隼', '驭', 'ws79', 'ming', '明', '80 二代', '80二代'] },
  // —— 其它 ——
  { brand: '波力', keys: ['波力', 'bonny'] },
  { brand: '熏风', keys: ['熏风', 'kumpoo', '薰风'] },
  { brand: '爱坤', keys: ['博奇之枪', '爱坤', 'aikun'] },
  { brand: '川崎', keys: ['川崎', 'kawasaki', '烟花'] },
  { brand: '威克多', keys: ['威克多', 'victor', '普瑞', 'thruster', 'brave sword', '小铁锤'] },
  { brand: '亚狮龙', keys: ['亚狮龙', 'rsl'] },
  { brand: '凯胜', keys: ['凯胜', 'kason'] },
  { brand: '美津浓', keys: ['美津浓', 'mizuno'] },
  { brand: '高神', keys: ['高神', 'gosen'] },
  { brand: '奥利弗', keys: ['奥利弗', 'oliver'] },
  { brand: '李宁', keys: ['li-ning', 'lining', 'liniing'] },
]

// 球线品牌关键词
// ★ 注意：js 开头的线属于熏风（不是威克多/尤尼克斯）
export const LINE_BRANDS = [
  { brand: '熏风', keys: ['js63', 'js65', 'js', 'kumpoo', '熏风', '薰风'] },
  { brand: '李宁', keys: ['n63'] },
  { brand: '科祖纳', keys: ['kzn', '科祖纳', '科祖娜', 'kazuna'] },
  { brand: '华羽', keys: ['华羽'] },
  { brand: '爱坤', keys: ['cx63', 'cx66', '博奇之枪', '爱坤', 'aikun'] },
  { brand: '的幸', keys: ['的幸', 'dexing'] },
  { brand: '尤尼克斯', keys: ['bg', 'xb', 'ab', 'n65', 'exbolt', 'aerosonic', 'nanogy'] },
  { brand: '威克多', keys: ['vbs', 'victor'] },
  { brand: '泰昂', keys: ['taan', '泰昂'] },
  { brand: 'wong', keys: ['wong'] },
  { brand: '核能矩阵', keys: ['核能矩阵'] },
  { brand: '雷利特', keys: ['雷利特', 'relit'] },
  { brand: '李宁', keys: ['li-ning', 'lining', 'liniing'] },
  { brand: '尤尼克斯', keys: ['dx', 'ti63'] },
]

// ============================================
// 型号补全规则
// 龙 = 龙牙 ｜ 二/2 = 二代 ｜ p/Pro = Pro
// 例：龙二p → 龙牙二代Pro
// ============================================
const MODEL_ALIASES = [
  // 龙牙系列
  [/^龙二\s*p$/i, '龙牙二代Pro'],
  [/^龙二p$/i, '龙牙二代Pro'],
  [/^龙二$/i, '龙牙二代'],
  [/^龙一$/i, '龙牙一代'],
  [/^龙牙缪斯\s*2$/i, '龙牙缪斯二代'],
  [/^龙牙缪斯二代$/, '龙牙缪斯二代'],
  // 天斧88dtour（88dt / 88d tour 是同一把拍子）
  [/^88dt$/i, '天斧88dtour'],
  [/^88d\s*tour$/i, '天斧88dtour'],
  // wong 家球拍：单独输入型号时补上品牌前缀
  [/^明$/, 'wong 明'],
  [/^wong\s*明$/, 'wong 明'],
  [/^zf2$/i, 'wong zf2'],
  [/^dx-?12$/i, 'wong DX-12'],
  // Pro 后缀
  [/^(\d+)\s*p$/i, '$1 Pro'],
  [/^(.+?)\s+pro$/i, '$1 Pro'],
  // 二代写法
  [/^(.+?)\s+2\s*代$/, '$1 二代'],
  [/^(.+?)\s+2$/i, '$1 二代'],
]

// 规范化型号名：能匹配规则就返回标准写法，否则原样返回
export function normalizeModel(name) {
  if (!name) return ''
  const s = name.trim()
  for (const [re, rep] of MODEL_ALIASES) {
    if (re.test(s)) return s.replace(re, rep)
  }
  return s
}

// 根据型号猜品牌
export function guessBrand(name, type = 'racket') {
  if (!name) return ''
  const rules = type === 'line' ? LINE_BRANDS : RACKET_BRANDS
  // 去掉空格并转小写，避免 "kz n" 这类空格干扰
  const s = name.toLowerCase().replace(/\s+/g, '')
  for (const r of rules) {
    if (r.keys.some((k) => s.includes(k.toLowerCase().replace(/\s+/g, '')))) return r.brand
  }
  return ''
}
