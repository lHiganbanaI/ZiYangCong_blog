// ============================================
// 🏸 羽毛球页面数据 —— 直接修改这里的内容即可
//    改完刷新浏览器页面，网站就会更新
// ============================================

export const profile = {
  title: '我的羽毛球世界',
  intro:
    '大家好，我是紫洋葱。羽毛球是我的热爱，这里记录我的装备库、比赛经历和穿线工作记录。',
  stats: [
    { label: '常用球拍', value: '雷霆90new' },
    { label: '常用球线', value: '熏风 js65' },
    { label: '常用球鞋', value: '雷霆2代pro' },
    { label: '参赛次数', value: '3 次' },
  ],
}

// ============================================
// 我的装备库（球拍）
// ============================================
export const gear = [
  { name: '李宁', model: '雷霆90new', note: '主力战拍' },
  { name: '威克多', model: '驭 12', note: '控制型' },
  { name: 'wong', model: '明', note: '手感扎实' },
  { name: '李宁', model: '雷霆2代pro', note: '速度型' },
]

// 比赛经历（结果按实际情况填写）
export const matches = [
  { event: '胜利高校联盟', item: '男单', result: '128 强', highlight: false },
  { event: '欧击大学生锦标赛', item: '男双', result: '一轮游', highlight: false },
  { event: '天津双雄会', item: '—', result: '一轮游', highlight: false },
]
