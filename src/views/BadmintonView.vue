<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { profile, gear, matches } from '@/data/badminton'
import { lineInventory } from '@/data/inventory'
import {
  stringingRecords as rawRecords,
  guessBrand,
  normalizeModel,
  BRAND_OPTIONS,
  LINE_BRAND_OPTIONS,
} from '@/data/stringing'
import { loadRecords, saveRecords, clearRecords, hasLocalData, exportRecords } from '@/utils/storage'

// ---------- 球线库存 ----------
const inventoryTotal = computed(() =>
  lineInventory.reduce((sum, i) => sum + (Number(i.stock) || 0), 0)
)
const inventoryBrands = computed(() => [...new Set(lineInventory.map((i) => i.brand))])
const maxStock = computed(() => Math.max(...lineInventory.map((i) => Number(i.stock) || 0), 1))
const lowStock = computed(() => lineInventory.filter((i) => (Number(i.stock) || 0) <= 1))
const currentLineBrand = ref('全部')
const filteredInventory = computed(() =>
  currentLineBrand.value === '全部'
    ? lineInventory
    : lineInventory.filter((i) => i.brand === currentLineBrand.value)
)
const stockPercent = (item) => Math.round(((Number(item.stock) || 0) / maxStock.value) * 100)

// 转成响应式，支持页面内增删改
// 优先使用本地保存的数据，没有则用 src/data/stringing.js 的默认数据
const records = reactive(rawRecords.map((r) => ({ ...r })))

// ---------- 本地持久化 ----------
const savedSnack = ref('')          // 保存提示文字
const hasLocal = ref(false)         // 是否有本地修改
let snackTimer = null
let loading = true                  // 初始加载期间不保存

function flash(msg) {
  savedSnack.value = msg
  clearTimeout(snackTimer)
  snackTimer = setTimeout(() => (savedSnack.value = ''), 2200)
}

// 每次 records 变化就存到本地
watch(
  records,
  (val) => {
    if (loading) return
    if (saveRecords(JSON.parse(JSON.stringify(val)))) {
      hasLocal.value = true
      flash('✓ 已保存到本机')
    } else {
      flash('✗ 保存失败')
    }
  },
  { deep: true }
)

onMounted(() => {
  const saved = loadRecords()
  if (saved && saved.length) {
    records.splice(0, records.length, ...saved)
    hasLocal.value = true
  }
  // 等这一轮渲染完成再开启保存监听
  setTimeout(() => (loading = false), 0)
})

// 恢复默认数据
function resetToDefault() {
  if (!confirm('确定要丢弃本地修改，恢复成项目里的原始数据吗？\n\n（当前 56 条会被覆盖）')) return
  clearRecords()
  records.splice(0, records.length, ...rawRecords.map((r) => ({ ...r })))
  hasLocal.value = false
  flash('已恢复默认数据')
}

// 导出备份
function doExport() {
  exportRecords(JSON.parse(JSON.stringify(records)))
  flash('已导出 JSON 备份')
}

// 球拍主人：留空表示自己的球拍
const SELF = '自己'
const ownerOf = (r) => (r.owner && r.owner.trim()) || SELF

// ---------- 统计 ----------
const total = computed(() => records.length)
const racketCount = computed(() => new Set(records.map((r) => r.racket)).size)

const methodStats = computed(() => {
  const map = {}
  records.forEach((r) => {
    const key = r.method || '未记录'
    map[key] = (map[key] || 0) + 1
  })
  return Object.entries(map)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
})

const lineStats = computed(() => {
  const map = {}
  records.forEach((r) => {
    map[r.line] = (map[r.line] || 0) + 1
  })
  return Object.entries(map)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

// ---------- 按球拍主人归类 ----------
const owners = computed(() => {
  const map = {}
  records.forEach((r) => {
    const key = ownerOf(r)
    if (!map[key]) map[key] = { name: key, records: [], rackets: new Set() }
    map[key].records.push(r)
    map[key].rackets.add(r.racket)
  })
  return Object.values(map)
    .map((o) => ({ ...o, count: o.records.length, racketCount: o.rackets.size }))
    .sort((a, b) => b.count - a.count)
})

const customerCount = computed(() => owners.value.filter((o) => o.name !== SELF).length)

// ---------- 筛选 ----------
const currentFilter = ref('全部')
const filterOptions = computed(() => ['全部', ...methodStats.value.map((s) => s.name)])
const currentOwner = ref('全部')
const ownerTabs = computed(() => ['全部', ...owners.value.map((o) => o.name)])

const filteredRecords = computed(() =>
  records.filter((r) => {
    const methodOk = currentFilter.value === '全部' || (r.method || '未记录') === currentFilter.value
    const ownerOk = currentOwner.value === '全部' || ownerOf(r) === currentOwner.value
    return methodOk && ownerOk
  })
)

// ---------- 编辑 / 删除 ----------
const editing = ref(null)      // 正在编辑的副本
const editIndex = ref(-1)      // -1 = 新建
const confirmDelete = ref(-1)  // 待删除的索引

function openAdd() {
  editIndex.value = -1
  editing.value = {
    date: '', racket: '', brand: '', line: '', lineBrand: '',
    tension: '', method: '李宁两节改', note: '', owner: '史蒂夫',
  }
}
function openEdit(r) {
  editIndex.value = records.findIndex((x) => x === r)
  editing.value = { ...r }
}
function closeEdit() {
  editing.value = null
  editIndex.value = -1
}

// 型号变化时自动猜品牌 + 补全型号
function autoBrand() {
  if (!editing.value) return
  // 型号规范化：龙二p → 龙牙二代Pro
  if (editing.value.racket) editing.value.racket = normalizeModel(editing.value.racket)
  if (editing.value.line) editing.value.line = normalizeModel(editing.value.line)
  if (!editing.value.brand) editing.value.brand = guessBrand(editing.value.racket, 'racket')
  if (!editing.value.lineBrand) editing.value.lineBrand = guessBrand(editing.value.line, 'line')
}

// 手动选了下拉里的品牌后，就不再自动覆盖
function brandPicked() {
  // 选择空值「（自动识别）」时，立即尝试识别
  if (!editing.value) return
  if (!editing.value.brand) editing.value.brand = guessBrand(editing.value.racket, 'racket')
  if (!editing.value.lineBrand) editing.value.lineBrand = guessBrand(editing.value.line, 'line')
}

function saveEdit() {
  if (!editing.value) return
  autoBrand()
  const data = { ...editing.value }
  if (!data.owner) data.owner = ''
  if (editIndex.value >= 0) {
    records[editIndex.value] = data
  } else {
    records.unshift(data)
  }
  closeEdit()
}

function askDelete(i) {
  confirmDelete.value = i
}
function doDelete() {
  if (confirmDelete.value >= 0) {
    records.splice(confirmDelete.value, 1)
  }
  confirmDelete.value = -1
}
</script>

<template>
  <div>
    <section class="page-hero acc-green">
      <div class="container">
        <div class="page-hero-icon">🏸</div>
        <h1>{{ profile.title }}</h1>
        <p class="page-hero-sub">{{ profile.intro }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="stats-row">
          <div v-for="s in profile.stats" :key="s.label" class="stat-card">
            <div class="stat-value">{{ s.value }}</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">EQUIPMENT · <span class="cn">我的装备</span></h2>
        <div class="grid-auto">
          <div v-for="(g, i) in gear" :key="g.model" class="card gear-card">
            <span class="gear-slot">SLOT {{ i + 1 }}</span>
            <div class="gear-name">{{ g.name }}</div>
            <div class="gear-model">{{ g.model }}</div>
            <div class="gear-note">{{ g.note }}</div>
            <div class="equip-bar">
              <i v-for="n in 5 - i" :key="n"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 球线库存 ============ -->
    <section class="section">
      <div class="container">
        <h2 class="sec-title">INVENTORY · <span class="cn">球线库存</span></h2>

        <div class="inv-summary">
          <div class="inv-stat">
            <span class="inv-num">{{ inventoryTotal }}</span>
            <span class="inv-label">总库存</span>
          </div>
          <div class="inv-stat">
            <span class="inv-num">{{ lineInventory.length }}</span>
            <span class="inv-label">线材种类</span>
          </div>
          <div class="inv-stat">
            <span class="inv-num">{{ inventoryBrands.length }}</span>
            <span class="inv-label">涉及品牌</span>
          </div>
          <div class="inv-stat warn">
            <span class="inv-num">{{ lowStock.length }}</span>
            <span class="inv-label">库存告急</span>
          </div>
        </div>

        <div class="filter-row">
          <button
            v-for="b in ['全部', ...inventoryBrands]"
            :key="b"
            class="filter-btn"
            :class="{ active: currentLineBrand === b }"
            @click="currentLineBrand = b"
          >
            {{ b }}
          </button>
        </div>

        <div class="grid-auto">
          <div
            v-for="item in filteredInventory"
            :key="item.brand + item.model"
            class="card inv-card"
            :class="{ low: item.stock <= 1 }"
          >
            <div class="inv-head">
              <span class="brand-tag">{{ item.brand }}</span>
              <span class="inv-stock" :class="{ low: item.stock <= 1 }">
                {{ item.stock }}<small>{{ item.unit }}</small>
              </span>
            </div>
            <div class="inv-model">{{ item.model }}</div>
            <div class="inv-spec">{{ item.spec || '—' }}</div>
            <div class="inv-bar"><i :style="{ width: stockPercent(item) + '%' }"></i></div>
            <div class="inv-note">{{ item.note || '' }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">MATCHES · <span class="cn">比赛经历</span></h2>
        <div class="grid-auto">
          <div v-for="(m, i) in matches" :key="m.event" class="card">
            <div class="event-row">
              <div class="event-icon">M{{ String(i + 1).padStart(2, '0') }}</div>
              <div class="event-body">
                <div class="event-name">{{ m.event }}</div>
                <div class="event-foot">
                  <span class="event-meta">项目：{{ m.item }}</span>
                  <span class="result-badge">{{ m.result }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">STRINGING · <span class="cn">拉线记录</span></h2>
        <p class="muted" style="margin-bottom: 18px; font-size: 0.9rem">
          🧵 我的穿线工作台账 —— 记录帮客户拉线的球拍、线材和磅数，方便整理库存。
        </p>

        <div class="stats-row" style="margin-bottom: 20px">
          <div class="stat-card">
            <div class="stat-value">{{ total }}</div>
            <div class="stat-label">拉线总数</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ customerCount }}</div>
            <div class="stat-label">服务的客户</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ lineStats[0]?.name }}</div>
            <div class="stat-label">最常用线</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ methodStats[0]?.name }}</div>
            <div class="stat-label">最常用拉线方法</div>
          </div>
        </div>

        <!-- 按球拍主人归类 -->
        <h3 class="sub-head">▸ 按球拍主人归类</h3>
        <div class="owner-grid">
          <button
            v-for="o in owners"
            :key="o.name"
            class="owner-card"
            :class="{ active: currentOwner === o.name, self: o.name === SELF }"
            @click="currentOwner = currentOwner === o.name ? '全部' : o.name"
          >
            <div class="oc-top">
              <span class="oc-avatar">{{ o.name === SELF ? '🎒' : '👤' }}</span>
              <span class="oc-count">{{ o.count }}</span>
            </div>
            <div class="oc-name">{{ o.name }}</div>
            <div class="oc-meta">{{ o.racketCount }} 把球拍</div>
          </button>
        </div>

        <!-- 筛选 -->
        <h3 class="sub-head">▸ 按球拍主人查看</h3>
        <div class="filter-row">
          <button
            v-for="t in ownerTabs"
            :key="t"
            class="filter-btn"
            :class="{ active: currentOwner === t }"
            @click="currentOwner = t"
          >
            {{ t }}
          </button>
        </div>

        <h3 class="sub-head">▸ 按拉线方法筛选</h3>
        <div class="filter-row">
          <button
            v-for="f in filterOptions"
            :key="f"
            class="filter-btn"
            :class="{ active: currentFilter === f }"
            @click="currentFilter = f"
          >
            {{ f }}
          </button>
        </div>

        <div class="table-toolbar">
          <span class="tb-count">
            共 {{ filteredRecords.length }} 条记录
            <span v-if="hasLocal" class="save-badge" title="数据已保存在这台设备上">
              💾 本机已保存
            </span>
          </span>
          <div class="tb-actions">
            <button class="btn-ghost-sm" @click="doExport" title="导出 JSON 备份">⬇ 备份</button>
            <button v-if="hasLocal" class="btn-ghost-sm" @click="resetToDefault" title="丢弃本地修改">↺ 恢复默认</button>
            <button class="btn-add" @click="openAdd">＋ 新增记录</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>日期</th>
                <th>球拍主人</th>
                <th>球拍</th>
                <th>球线</th>
                <th>磅数</th>
                <th>拉线方法</th>
                <th>备注</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, i) in filteredRecords" :key="r.date + r.racket + r.line + i">
                <td class="mono">{{ r.date }}</td>
                <td>
                  <span class="owner-tag" :class="{ self: ownerOf(r) === SELF }">
                    {{ ownerOf(r) }}
                  </span>
                </td>
                <td>
                  <span class="brand-tag" v-if="r.brand">{{ r.brand }}</span>
                  {{ r.racket }}
                </td>
                <td>
                  <span class="brand-tag" v-if="r.lineBrand">{{ r.lineBrand }}</span>
                  {{ r.line }}
                </td>
                <td class="mono">{{ r.tension }}</td>
                <td><span class="stringer-badge">{{ r.method || '未记录' }}</span></td>
                <td class="muted">{{ r.note || '—' }}</td>
                <td class="actions">
                  <button class="act-btn edit" title="修改" @click="openEdit(r)">✎</button>
                  <button class="act-btn del" title="删除" @click="askDelete(records.indexOf(r))">✕</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="muted" style="margin-top: 10px; font-size: 0.85rem">
          共 {{ filteredRecords.length }} 条记录
          <template v-if="currentOwner !== '全部'"> · 主人：{{ currentOwner }}</template>
          <template v-if="currentFilter !== '全部'"> · 方法：{{ currentFilter }}</template>
        </p>
      </div>
    </section>

    <!-- 编辑 / 新增弹窗 -->
    <div v-if="editing" class="modal-mask" @click.self="closeEdit">
      <div class="modal">
        <div class="modal-head">
          <h3>{{ editIndex >= 0 ? '修改拉线记录' : '新增拉线记录' }}</h3>
          <button class="modal-close" @click="closeEdit">✕</button>
        </div>
        <div class="modal-body">
          <label>日期<input v-model="editing.date" placeholder="如 12.4 / 忘了" /></label>
          <label>球拍主人<input v-model="editing.owner" placeholder="默认 史蒂夫" /></label>
          <label>球拍型号<input v-model="editing.racket" placeholder="如 龙二 / 战戟9000" @blur="autoBrand" /></label>
          <label>球拍品牌
            <select v-model="editing.brand" @change="brandPicked">
              <option value="">（自动识别）</option>
              <option v-for="b in BRAND_OPTIONS" :key="b" :value="b">{{ b }}</option>
              <option v-if="editing.brand && !BRAND_OPTIONS.includes(editing.brand)" :value="editing.brand">
                {{ editing.brand }}
              </option>
            </select>
          </label>
          <label>球线型号<input v-model="editing.line" placeholder="如 bg80 / vbs66n" @blur="autoBrand" /></label>
          <label>球线品牌
            <select v-model="editing.lineBrand" @change="brandPicked">
              <option value="">（自动识别）</option>
              <option v-for="b in LINE_BRAND_OPTIONS" :key="b" :value="b">{{ b }}</option>
              <option v-if="editing.lineBrand && !LINE_BRAND_OPTIONS.includes(editing.lineBrand)" :value="editing.lineBrand">
                {{ editing.lineBrand }}
              </option>
            </select>
          </label>
          <label>磅数<input v-model="editing.tension" placeholder="如 26 28" /></label>
          <label>拉线方法
            <select v-model="editing.method">
              <option value="李宁两节改">李宁两节改</option>
              <option value="尤尼克斯四节">尤尼克斯四节</option>
              <option value="sz">sz</option>
            </select>
          </label>
          <label class="full">备注<input v-model="editing.note" placeholder="如 预 10" /></label>
        </div>
        <div class="modal-foot">
          <button class="btn-cancel" @click="closeEdit">取消</button>
          <button class="btn-save" @click="saveEdit">保存</button>
        </div>
      </div>
    </div>

    <!-- 删除确认 -->
    <div v-if="confirmDelete >= 0" class="modal-mask" @click.self="confirmDelete = -1">
      <div class="modal modal-sm">
        <div class="modal-body center">
          <p>确定要删除这条拉线记录吗？</p>
          <p class="muted" v-if="records[confirmDelete]">
            {{ records[confirmDelete].racket }} · {{ records[confirmDelete].line }}
          </p>
        </div>
        <div class="modal-foot">
          <button class="btn-cancel" @click="confirmDelete = -1">取消</button>
          <button class="btn-danger" @click="doDelete">删除</button>
        </div>
      </div>
    </div>

    <!-- 保存提示 toast -->
    <transition name="snack">
      <div v-if="savedSnack" class="save-snack">{{ savedSnack }}</div>
    </transition>

    <section class="section">
      <div class="container">
        <div class="tip-box">
          💡 页面上的修改只保存在当前页面，刷新后会还原。
          要永久保存，请把数据同步到 <code>src/data/stringing.js</code>。
          <code>owner</code> 字段填球拍主人名字，留空就是自己的球拍。
        </div>
      </div>
    </section>
  </div>
</template>
