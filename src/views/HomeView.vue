<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { profile, matches } from '@/data/badminton'
import { stringingRecords as staticRecords } from '@/data/stringing'
import { lineInventory as staticInventory } from '@/data/inventory'
import { team, schedule } from '@/data/idv'
import { groups } from '@/data/files'
import { cloudEnabled, fetchStringing, fetchInventory } from '@/utils/cloud'

/* ============================================================
   首页数据：优先云端，云端不可用时回退静态数据
   ============================================================ */

const cloudRecords = ref(null)     // 云端拉线记录
const cloudInventory = ref(null)   // 云端库存

onMounted(async () => {
  if (cloudEnabled) {
    try {
      const [rows, inv] = await Promise.all([fetchStringing(), fetchInventory()])
      if (rows.length) cloudRecords.value = rows
      if (inv.length) cloudInventory.value = inv
    } catch (e) {
      console.warn('[home] 云端加载失败，使用静态数据', e)
    }
  }
})

// 日期排序键：'12.7' → '12.07'，'忘了' → null（沉底）
function dateKey(d) {
  if (!d || d === '忘了') return null
  return d.split('.').map((s) => s.padStart(2, '0')).join('.')
}
function sortRecords(list) {
  return [...list].sort((a, b) => {
    const ka = dateKey(a.date)
    const kb = dateKey(b.date)
    if (ka === null && kb === null) return (b.id || 0) - (a.id || 0)
    if (ka === null) return 1
    if (kb === null) return -1
    if (ka !== kb) return ka < kb ? 1 : -1
    return (b.id || 0) - (a.id || 0)
  })
}

// 生效的数据源
const S = computed(() => cloudRecords.value || staticRecords)
const sortedRecords = computed(() => sortRecords(S.value))

// ---------- 拉线统计 ----------
const totalStringing = computed(() => S.value.length)
const racketCount = computed(() => new Set(S.value.map((r) => r.racket)).size)
const latestStringing = computed(() => sortedRecords.value.slice(0, 3))

// 客户数量（不含紫洋葱自己）
const customerCount = computed(
  () => new Set(S.value.map((r) => (r.owner || '').trim()).filter((n) => n && n !== '紫洋葱')).size
)

const topLine = computed(() => {
  const map = {}
  S.value.forEach((r) => (map[r.line] = (map[r.line] || 0) + 1))
  return Object.entries(map).sort((a, b) => b[1] - a[1])[0] || ['—', 0]
})

// 库存总量
const inventoryTotal = computed(() => {
  const inv = cloudInventory.value || staticInventory
  return inv.reduce((sum, i) => sum + (Number(i.stock) || 0), 0)
})

// ---------- 文件统计 ----------
const totalFiles = groups.reduce((n, g) => n + g.files.length, 0)

// ---------- 最新动态（自动汇总） ----------
const news = computed(() => {
  const last = latestStringing.value[0]
  const owner = (last?.owner || '').trim() || '自己'
  return [
    {
      icon: '🧵',
      tag: '拉线',
      date: last?.date ?? '—',
      text: last
        ? `${owner}的 ${last.racket} 换上 ${last.line}，磅数 ${last.tension}`
        : '暂无拉线记录',
      to: '/badminton',
    },
  {
    icon: '🎭',
    tag: '赛事',
    date: '当前',
    text: '下一场比赛：无',
    to: '/idv',
  },
  {
    icon: '🏆',
    tag: '战绩',
    date: '最近',
    text: `${matches[0]?.event ?? ''} 男单打进 ${matches[0]?.result ?? ''}`,
    to: '/badminton',
  },
  {
    icon: '📁',
    tag: '文件',
    date: '当前',
    text: `文件小站已收录 ${totalFiles} 个文件`,
    to: '/files',
  },
  ]
})

// ---------- 三大板块（含内容预览条目） ----------
const sections = computed(() => [
  {
    to: '/badminton',
    icon: '🏸',
    title: '羽毛球',
    desc: '常用装备、比赛经历和穿线工作记录。',
    tag: 'EQUIP · MATCH · STRING',
    accent: 'acc-green',
    preview: [
      `${profile.stats[0]?.value ?? ''} · 主力球拍`,
      `${totalStringing.value} 次拉线 · 经手 ${racketCount.value} 把拍`,
      `${customerCount.value} 位客户 · 库存 ${inventoryTotal.value} 根`,
    ],
  },
  {
    to: '/idv',
    icon: '🎭',
    title: '第五人格比赛官网',
    desc: '战队阵容、赛程安排与赛事战报。',
    tag: 'TEAM · SCHEDULE · REPORT',
    accent: 'acc-red',
    preview: [
      `${team.name} · ${team.members.length} 名队员`,
      `已参加 ${schedule.filter((m) => m.result !== 'pending').length} 场常规赛`,
      '下一场比赛：无',
    ],
  },
  {
    to: '/files',
    icon: '📁',
    title: '文件小站',
    desc: '存放和下载我的一些文件。',
    tag: 'STORAGE · SHARE',
    accent: 'acc-blue',
    preview: [
      `${totalFiles} 个文件 · ${groups.length} 个分类`,
      '点击即可下载',
      '支持随时添加',
    ],
  },
])

// ---------- 成就墙 ----------
const achievements = computed(() => [
  { icon: '🏸', title: '首次握拍', desc: '开始了羽毛球生涯', xp: '+50 XP' },
  { icon: '🧵', title: '线王', desc: `累计拉线 ${totalStringing.value} 次`, xp: '+420 XP' },
  { icon: '🎭', title: '庄园常客', desc: '组建了自己的战队', xp: '+150 XP' },
  { icon: '💾', title: '存档大师', desc: '把文件存进小站', xp: '+80 XP' },
])

/* ============================================================
   打字机副标题
   ============================================================ */
const fullText = '一个游戏宅的像素小站：打羽毛球、看第五人格比赛，顺便存点文件。'
const typed = ref('')
let timer = null

onMounted(() => {
  let i = 0
  timer = setInterval(() => {
    typed.value = fullText.slice(0, ++i)
    if (i >= fullText.length) clearInterval(timer)
  }, 45)
})
onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>

<template>
  <div>
    <!-- ===================== 封面 ===================== -->
    <section class="home-hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="hero-badge">◆ 你好，这里是紫洋葱的博客</p>
          <h1 class="hero-title">
            你好，我是<span class="grad">紫洋葱</span>
          </h1>
          <p class="hero-sub">{{ typed }}<span class="type-cursor"></span></p>
          <p class="hero-meta">
            🏸 羽毛球 · 🎭 第五人格 · 📁 文件小站
          </p>
          <div class="hero-actions">
            <RouterLink to="/badminton" class="btn-px">进入羽毛球</RouterLink>
            <RouterLink to="/files" class="btn-px btn-px-ghost">文件小站</RouterLink>
          </div>
          <div class="hero-tags">
            <span class="tag">BADMINTON</span>
            <span class="tag">IDENTITY V</span>
            <span class="tag">STORAGE</span>
          </div>
        </div>

        <!-- 封面右侧：实时数据面板（提升可读性 + 信息量） -->
        <aside class="hero-panel">
          <div class="panel-head">
            <span class="panel-title">STATUS</span>
            <span class="panel-live"><i class="hud-dot"></i>LIVE</span>
          </div>
          <ul class="panel-stats">
            <li>
              <span class="ps-icon">🧵</span>
              <span class="ps-label">累计拉线</span>
              <span class="ps-value">{{ totalStringing }}<small> 次</small></span>
            </li>
            <li>
              <span class="ps-icon">👤</span>
              <span class="ps-label">服务客户</span>
              <span class="ps-value">{{ customerCount }}<small> 位</small></span>
            </li>
            <li>
              <span class="ps-icon">🏆</span>
              <span class="ps-label">参赛经历</span>
              <span class="ps-value">{{ matches.length }}<small> 场</small></span>
            </li>
            <li>
              <span class="ps-icon">📁</span>
              <span class="ps-label">文件存档</span>
              <span class="ps-value">{{ totalFiles }}<small> 个</small></span>
            </li>
          </ul>
          <div class="panel-foot">
            <div class="pf-row">
              <span>常用球拍</span><b>雷霆90new</b>
            </div>
            <div class="pf-row">
              <span>常用球线</span><b>{{ topLine[0] }}</b>
            </div>
            <div class="pf-row">
              <span>偏好磅数</span><b>26 / 28</b>
            </div>
            <div class="pf-row">
              <span>下一场比赛</span><b>无</b>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- ===================== 最新动态 ===================== -->
    <section class="section">
      <div class="container">
        <h2 class="sec-title">LATEST <span class="cn">最新动态</span></h2>
        <div class="news-grid">
          <RouterLink v-for="n in news" :key="n.tag" :to="n.to" class="news-item">
            <span class="news-icon">{{ n.icon }}</span>
            <div class="news-body">
              <div class="news-top">
                <span class="news-tag">{{ n.tag }}</span>
                <span class="news-date">{{ n.date }}</span>
              </div>
              <p class="news-text">{{ n.text }}</p>
            </div>
            <span class="news-arrow">▶</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ===================== 三大板块 ===================== -->
    <section class="section">
      <div class="container">
        <h2 class="sec-title">SELECT STAGE <span class="cn">选择板块</span></h2>
        <div class="grid-3">
          <RouterLink v-for="s in sections" :key="s.to" :to="s.to" class="card entry-card" :class="s.accent">
            <div class="entry-icon">{{ s.icon }}</div>
            <h3>{{ s.title }}</h3>
            <p class="entry-desc">{{ s.desc }}</p>
            <ul class="entry-preview">
              <li v-for="p in s.preview" :key="p">{{ p }}</li>
            </ul>
            <span class="entry-arrow">▶ ENTER</span>
            <span class="entry-tag">{{ s.tag }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ===================== 最近拉线 ===================== -->
    <section class="section">
      <div class="container">
        <h2 class="sec-title">RECENT STRINGING <span class="cn">最近拉线</span></h2>
        <div class="recent-strip">
          <RouterLink v-for="(r, i) in latestStringing" :key="r.date + r.racket + i" to="/badminton" class="recent-card">
            <div class="rc-top">
              <span class="rc-date">{{ r.date }}</span>
              <span class="rc-tension">{{ r.tension }}</span>
            </div>
            <div class="rc-racket">{{ r.racket }}</div>
            <div class="rc-line">🧵 {{ r.line }}</div>
            <div class="rc-method">{{ r.method }}</div>
          </RouterLink>
          <RouterLink to="/badminton" class="recent-more">
            <span class="rm-num">{{ totalStringing }}</span>
            <span class="rm-label">全部拉线记录 →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ===================== 成就墙 ===================== -->
    <section class="section">
      <div class="container">
        <h2 class="sec-title">ACHIEVEMENTS <span class="cn">成就墙</span></h2>
        <div class="grid-auto">
          <div v-for="a in achievements" :key="a.title" class="card achieve-card">
            <div class="achieve-icon">{{ a.icon }}</div>
            <div class="achieve-body">
              <div class="achieve-title">{{ a.title }}</div>
              <div class="achieve-desc">{{ a.desc }}</div>
              <span class="achieve-xp">{{ a.xp }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
