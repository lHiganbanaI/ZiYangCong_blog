// ============================================
// 🎭 第五人格赛事数据 —— 来源：IVSCL & IVSL 联合官网
//    官网：https://ivscl-ivsl.cn
//    这里只做展示汇总，完整内容请访问官网
// ============================================

export const tournament = {
  name: 'IVSCL & IVSL 联合赛季',
  season: '2026 联合赛季',
  intro:
    '我是 IVSCL & IVSL 联合赛事的参与者。这里汇总我关注的赛事动态、参赛战队和历届冠军，完整赛事信息请访问官网。',
  announcement:
    '📢 公告：IVSCL & IVSL 联合赛季正式启动，报名通道已开启，欢迎各高校战队踊跃参与。',
  officialSite: 'https://ivscl-ivsl.cn',
}

// ============================================
// 参赛战队（来源官网 teams.json）
// ============================================
export const team = {
  name: '参赛战队',
  slogan: 'IVSCL & IVSL 联合赛季',
  members: [
    { role: '参赛战队', name: '进才中学', character: 'JCZX', ability: '25 夏/冬双冠', level: 'S' },
    { role: '参赛战队', name: '华理科中', character: 'HLKZ', ability: '两届亚军', level: 'A+' },
    { role: '参赛战队', name: 'HX', character: 'HX', ability: '26 夏季赛冠军', level: 'S' },
    { role: '参赛战队', name: 'RES.T1', character: 'REST1', ability: '26 夏季赛亚军', level: 'A+' },
  ],
}

// ============================================
// 历届赛事成绩（来源官网 history.json）
// ============================================
export const schedule = [
  { date: '2026-10-01', time: '—', stage: 'IVSCL 26年 · 秋季赛', opponent: '进行中', score: '—', result: 'pending' },
  { date: '2026-06', time: '—', stage: 'IVSL 26年 · 夏季赛', opponent: 'RES.T1', score: 'HX 夺冠', result: 'win' },
  { date: '2025-12', time: '—', stage: 'IVSL 25年 · 冬季赛', opponent: '华理科中', score: '进才中学 夺冠', result: 'win' },
  { date: '2025-07', time: '—', stage: 'IVSL 25年 · 夏季赛', opponent: '华理科中', score: '进才中学 夺冠', result: 'win' },
]

// ============================================
// 历届冠军榜
// ============================================
export const standings = [
  { rank: 1, team: '进才中学', win: 2, draw: 0, lose: 0, points: 2 },
  { rank: 2, team: 'HX', win: 1, draw: 0, lose: 0, points: 1 },
  { rank: 3, team: '华理科中', win: 0, draw: 0, lose: 2, points: 0 },
  { rank: 4, team: 'RES.T1', win: 0, draw: 0, lose: 1, points: 0 },
]

// ============================================
// 赛事动态（来源官网 bulletins）
// ============================================
export const reports = [
  {
    date: '2026-09-20',
    title: 'IVSCL & IVSL 联合赛季正式启动',
    summary: '报名通道已开启，欢迎各高校战队踊跃参与。',
  },
  {
    date: '2026-09-20',
    title: '本届赛事定于 2026 年 10 月 1 日开赛',
    summary: '报名截止后统一公布队伍名单。',
  },
  {
    date: '2026-09-20',
    title: '赛事宣传片正在制作中',
    summary: '敬请期待，更多赛制细节将在报名结束后陆续公布。',
  },
]
