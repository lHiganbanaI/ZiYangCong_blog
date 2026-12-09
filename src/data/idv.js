// ============================================
// 🎭 第五人格赛事官网数据 —— 直接修改这里的内容即可
//    改完刷新浏览器页面，网站就会更新
// ============================================

export const tournament = {
  name: '紫洋葱杯 · 第五人格精英赛',
  season: '2026 冬季赛',
  intro:
    '欢迎来到我的第五人格赛事官网！这里发布我们战队的阵容、赛程和战报，记录每一场庄园对决。',
  announcement:
    '📢 公告：冬季赛常规赛已告一段落，暂无后续赛程安排。战报已更新，欢迎回顾本赛季精彩对决！',
}

export const team = {
  name: '紫洋葱战队',
  slogan: '庄园不败，破译前行',
  members: [
    { role: '求生者 · 救援', name: '奈布', character: '佣兵', ability: '护肘援救', level: 'S' },
    { role: '求生者 · 牵制', name: '薇拉', character: '调香师', ability: '香水回溯', level: 'A+' },
    { role: '求生者 · 辅助', name: '艾米丽', character: '医生', ability: '治疗保障', level: 'A' },
    { role: '求生者 · 修机', name: '卢卡', character: '囚徒', ability: '远程连线', level: 'A' },
    { role: '监管者', name: '美智子', character: '红蝶', ability: '刹那生灭', level: 'S+' },
  ],
}

// 赛程安排（result 填 'win' / 'lose' / 'pending' 待战）
export const schedule = [
  { date: '2026-11-29', time: '20:00', stage: '常规赛 R1', opponent: '月下狼人', score: '3:1', result: 'win' },
  { date: '2026-11-22', time: '19:30', stage: '常规赛 R2', opponent: '湖畔四强', score: '3:2', result: 'win' },
  { date: '2026-11-15', time: '20:30', stage: '常规赛 R3', opponent: '机械之心', score: '1:3', result: 'lose' },
]

export const standings = [
  { rank: 1, team: '月下狼人', win: 3, draw: 0, lose: 0, points: 9 },
  { rank: 2, team: '紫洋葱战队', win: 2, draw: 0, lose: 1, points: 6 },
  { rank: 3, team: '机械之心', win: 1, draw: 1, lose: 1, points: 4 },
  { rank: 4, team: '雾都夜行', win: 0, draw: 1, lose: 2, points: 1 },
]

export const reports = [
  {
    date: '2026-11-29',
    title: '双红蝶制胜！ZC 战队 3:1 击败月下狼人',
    summary: '第二局美智子四杀锁定胜局，求生者阵营三跑拿下关键分。',
  },
  {
    date: '2026-11-22',
    title: '鏖战五局险胜湖畔四强，积分升至第二',
    summary: '决胜局奈布绝境压机救下队友，极限翻盘！',
  },
]
