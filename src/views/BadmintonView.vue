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
import {
  cloudEnabled,
  fetchStringing,
  insertStringing,
  updateStringing,
  deleteStringing,
  fetchInventory,
  insertInventory,
  updateInventory,
  deleteInventory,
  login,
  logout,
  fetchMe,
  getToken,
} from '@/utils/cloud'

// ---------- 转成响应式，支持页面内增删改 ----------
// 优先：云端数据 → 本地保存的数据 → 源码默认数据
const records = reactive(rawRecords.map((r, i) => ({ ...r, id: undefined, _key: 'seed-' + i })))
const inventory = reactive(lineInventory.map((it, i) => ({ ...it, id: undefined, _key: 'inv-' + i })))

// ---------- 存储状态 ----------
const savedSnack = ref('')
const syncMode = ref('本机')      // '云端' | '本机'
const syncing = ref(false)
const hasLocal = ref(false)
let snackTimer = null
let loading = true

// ---------- 管理员登录状态 ----------
const me = ref(null)               // { phone, username, role } | null
const loginOpen = ref(false)
const loginForm = reactive({ phone: '', password: '' })
const loginBusy = ref(false)
const loginError = ref('')

// ---------- 库存编辑状态 ----------
const invEditing = ref(null)       // 正在编辑的库存副本
const invEditIndex = ref(-1)       // -1 = 新建
const invConfirmDelete = ref(-1)   // 待删除的库存索引

function flash(msg) {
  savedSnack.value = msg
  clearTimeout(snackTimer)
  snackTimer = setTimeout(() => (savedSnack.value = ''), 2400)
}

// 库存统计改为基于响应式数据
const inventoryTotal = computed(() =>
  inventory.reduce((sum, i) => sum + (Number(i.stock) || 0), 0)
)
const inventoryBrands = computed(() => [...new Set(inventory.map((i) => i.brand))])
const maxStock = computed(() => Math.max(...inventory.map((i) => Number(i.stock) || 0), 1))
const lowStock = computed(() => inventory.filter((i) => (Number(i.stock) || 0) <= 1))
const currentLineBrand = ref('全部')
const filteredInventory = computed(() =>
  currentLineBrand.value === '全部'
    ? inventory
    : inventory.filter((i) => i.brand === currentLineBrand.value)
)
const stockPercent = (item) => Math.round(((Number(item.stock) || 0) / maxStock.value) * 100)

// 监听变化 → 本地备份（云端模式下作为离线兜底）
watch(
  records,
  (val) => {
    if (loading) return
    if (saveRecords(JSON.parse(JSON.stringify(val)))) hasLocal.value = true
  },
  { deep: true }
)

// ---------- 初始化加载 ----------
onMounted(async () => {
  if (cloudEnabled) {
    syncing.value = true
    try {
      const [rows, inv] = await Promise.all([fetchStringing(), fetchInventory()])
      if (rows.length) {
        records.splice(0, records.length, ...rows)
      }
      if (inv.length) {
        inventory.splice(0, inventory.length, ...inv)
      }
      syncMode.value = '云端'
      // 有 token 就拉取当前登录用户（与官网共享登录态）
      if (getToken()) {
        fetchMe().then((u) => { me.value = u })
      }
    } catch (e) {
      console.warn('[cloud] 云端加载失败，回退本地', e)
      flash('⚠ 云端连接失败，使用本机数据')
      syncMode.value = '本机'
      loadLocal()
    }
    syncing.value = false
  } else {
    syncMode.value = '本机'
    loadLocal()
  }
  setTimeout(() => (loading = false), 0)
})

function loadLocal() {
  const saved = loadRecords()
  if (saved && saved.length) {
    records.splice(0, records.length, ...saved.map((r, i) => ({ ...r, _key: 'local-' + i })))
    hasLocal.value = true
  }
}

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

// ---------- 管理员登录 ----------
function openLogin() {
  loginError.value = ''
  loginForm.phone = ''
  loginForm.password = ''
  loginOpen.value = true
}
function closeLogin() {
  loginOpen.value = false
  loginError.value = ''
}
async function doLogin() {
  if (!/^1\d{10}$/.test(loginForm.phone || '')) {
    loginError.value = '请输入 11 位手机号'
    return
  }
  if (!loginForm.password) {
    loginError.value = '请输入密码'
    return
  }
  loginBusy.value = true
  loginError.value = ''
  try {
    const user = await login(loginForm.phone, loginForm.password)
    me.value = user
    closeLogin()
    flash(`👤 已登录：${user.username || user.phone}（${user.role === 'admin' ? '管理员' : user.role}）`)
  } catch (e) {
    loginError.value = e.message || '登录失败'
  } finally {
    loginBusy.value = false
  }
}
function doLogout() {
  logout()
  me.value = null
  flash('已退出登录')
}

// 需要登录才能写：未登录时弹出登录框
function requireLogin() {
  if (me.value) return true
  openLogin()
  flash('请先登录管理员账号')
  return false
}

// ---------- 本机旧数据迁移到云端 ----------
async function migrateLocalToCloud() {
  const local = loadRecords()
  if (!local || !local.length) {
    flash('本机没有可迁移的数据')
    return
  }
  if (!me.value) {
    openLogin()
    flash('请先登录管理员账号再迁移')
    return
  }
  syncing.value = true
  let added = 0
  try {
    for (const r of local) {
      // 简单去重：云端不存在相同（date+racket+line+owner+tension）的记录才上传
      const dup = records.some(
        (x) =>
          x.date === r.date &&
          x.racket === r.racket &&
          x.line === r.line &&
          (x.owner || '') === (r.owner || '') &&
          x.tension === r.tension
      )
      if (dup) continue
      await insertStringing(r)
      added++
    }
    if (added) {
      // 重新拉取云端数据
      const rows = await fetchStringing()
      records.splice(0, records.length, ...rows)
    }
    clearRecords()
    hasLocal.value = false
    flash(added ? `☁️ 已迁移 ${added} 条本机记录到云端` : '本机记录已全部在云端，无需迁移')
  } catch (e) {
    console.error(e)
    flash('✗ 迁移失败：' + (e.message || '').slice(0, 40))
  } finally {
    syncing.value = false
  }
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

const customerCount = computed(() =>
  owners.value.filter((o) => o.name !== SELF && o.name !== '紫洋葱').length
)

// ---------- 筛选 ----------
const currentFilter = ref('全部')
const filterOptions = computed(() => ['全部', ...methodStats.value.map((s) => s.name)])
const currentOwner = ref('全部')
const ownerTabs = computed(() => ['全部', ...owners.value.map((o) => o.name)])

// 日期排序键：'12.7' → '12.07'，'忘了' → null（沉底）
function dateKey(d) {
  if (!d || d === '忘了') return null
  return d.split('.').map((s) => s.padStart(2, '0')).join('.')
}

// 排序规则：忘了沉底 → 日期新的在前 → 同日按 id 降序（后加的在前）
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

const filteredRecords = computed(() => {
  const list = records.filter((r) => {
    const methodOk = currentFilter.value === '全部' || (r.method || '未记录') === currentFilter.value
    const ownerOk = currentOwner.value === '全部' || ownerOf(r) === currentOwner.value
    return methodOk && ownerOk
  })
  return sortRecords(list)
})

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

async function saveEdit() {
  if (!editing.value) return
  autoBrand()
  const data = { ...editing.value }
  if (!data.owner) data.owner = ''

  const isEdit = editIndex.value >= 0

  // 云端模式：直接写数据库
  if (cloudEnabled && syncMode.value === '云端') {
    if (!requireLogin()) return
    syncing.value = true
    try {
      if (isEdit && data.id) {
        const saved = await updateStringing(data.id, data)
        records[editIndex.value] = saved
      } else {
        const saved = await insertStringing(data)
        records.unshift(saved)
      }
      flash('☁️ 已同步到云端')
      closeEdit()
    } catch (e) {
      console.error(e)
      flash('✗ 云端保存失败：' + e.message.slice(0, 40))
    } finally {
      syncing.value = false
    }
    return
  }

  // 本机模式
  if (isEdit) {
    records[editIndex.value] = data
  } else {
    records.unshift(data)
  }
  flash('✓ 已保存到本机')
  closeEdit()
}

function askDelete(i) {
  confirmDelete.value = i
}
async function doDelete() {
  const i = confirmDelete.value
  if (i < 0) return
  const target = records[i]

  if (cloudEnabled && syncMode.value === '云端' && target?.id) {
    if (!requireLogin()) { confirmDelete.value = -1; return }
    syncing.value = true
    try {
      await deleteStringing(target.id)
      records.splice(i, 1)
      flash('☁️ 已从云端删除')
    } catch (e) {
      console.error(e)
      flash('✗ 云端删除失败')
    } finally {
      syncing.value = false
    }
  } else {
    records.splice(i, 1)
    flash('✓ 已删除')
  }
  confirmDelete.value = -1
}

// ---------- 库存数量调整（云端同步） ----------
async function changeStock(item, delta) {
  if (cloudEnabled && syncMode.value === '云端' && item.id && !requireLogin()) return
  const next = Math.max(0, (Number(item.stock) || 0) + delta)
  if (next === Number(item.stock)) return
  const old = item.stock
  item.stock = next

  if (cloudEnabled && syncMode.value === '云端' && item.id) {
    try {
      await updateInventory(item.id, item)
      flash('☁️ 库存已更新')
    } catch (e) {
      console.error(e)
      item.stock = old
      flash('✗ 库存更新失败')
    }
  } else {
    flash('✓ 库存已更新')
  }
}

// ---------- 库存增删改 ----------
function openInvAdd() {
  invEditIndex.value = -1
  invEditing.value = { brand: '', model: '', spec: '', stock: 1, unit: '根', note: '' }
}
function openInvEdit(item) {
  invEditIndex.value = inventory.findIndex((x) => x === item)
  invEditing.value = { ...item }
}
function closeInvEdit() {
  invEditing.value = null
  invEditIndex.value = -1
}
async function saveInvEdit() {
  if (!invEditing.value) return
  if (cloudEnabled && syncMode.value === '云端' && !requireLogin()) return
  const data = { ...invEditing.value }
  data.stock = Number(data.stock) || 0
  if (!data.brand || !data.model) {
    flash('✗ 品牌和型号不能为空')
    return
  }

  const isEdit = invEditIndex.value >= 0
  if (cloudEnabled && syncMode.value === '云端') {
    syncing.value = true
    try {
      if (isEdit && data.id) {
        const saved = await updateInventory(data.id, data)
        inventory[invEditIndex.value] = saved
      } else {
        const saved = await insertInventory(data)
        inventory.push(saved)
      }
      flash('☁️ 库存已同步')
      closeInvEdit()
    } catch (e) {
      console.error(e)
      flash('✗ 库存保存失败：' + e.message.slice(0, 40))
    } finally {
      syncing.value = false
    }
    return
  }
  if (isEdit) {
    inventory[invEditIndex.value] = data
  } else {
    inventory.push(data)
  }
  flash('✓ 库存已更新')
  closeInvEdit()
}
function askInvDelete(i) {
  invConfirmDelete.value = i
}
async function doInvDelete() {
  const i = invConfirmDelete.value
  if (i < 0) return
  const target = inventory[i]
  if (cloudEnabled && syncMode.value === '云端' && target?.id) {
    if (!requireLogin()) { invConfirmDelete.value = -1; return }
    syncing.value = true
    try {
      await deleteInventory(target.id)
      inventory.splice(i, 1)
      flash('☁️ 已从云端删除')
    } catch (e) {
      console.error(e)
      flash('✗ 库存删除失败')
    } finally {
      syncing.value = false
    }
  } else {
    inventory.splice(i, 1)
    flash('✓ 已删除')
  }
  invConfirmDelete.value = -1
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
            <span class="inv-num">{{ inventory.length }}</span>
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
          <button class="filter-btn add" @click="openInvAdd">＋ 新增线材</button>
        </div>

        <div class="grid-auto">
          <div
            v-for="(item, idx) in filteredInventory"
            :key="item.brand + item.model + idx"
            class="card inv-card"
            :class="{ low: item.stock <= 1 }"
          >
            <div class="inv-head">
              <span class="brand-tag">{{ item.brand }}</span>
              <div class="inv-ops">
                <button class="act-btn edit" title="编辑线材" @click="openInvEdit(item)">✎</button>
                <button class="act-btn del" title="删除线材" @click="askInvDelete(inventory.indexOf(item))">✕</button>
              </div>
            </div>
            <div class="inv-model">{{ item.model }}</div>
            <div class="inv-spec">{{ item.spec || '—' }}</div>
            <div class="stock-ctrl" style="margin-bottom: 8px">
              <button class="stock-btn" title="减一根" @click="changeStock(item, -1)">−</button>
              <span class="inv-stock" :class="{ low: item.stock <= 1 }">
                {{ item.stock }}<small>{{ item.unit }}</small>
              </span>
              <button class="stock-btn" title="加一根" @click="changeStock(item, 1)">+</button>
            </div>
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
            <span v-if="syncing" class="save-badge pending">⏳ 同步中…</span>
            <span v-else-if="syncMode === '云端'" class="save-badge cloud" title="数据已存储在云端数据库">
              ☁️ 云端同步
            </span>
            <span v-else-if="hasLocal" class="save-badge" title="数据已保存在这台设备上">
              💾 本机已保存
            </span>
            <span v-if="me" class="save-badge auth" :title="me.username">
              👤 {{ me.username || me.phone }}
            </span>
          </span>
          <div class="tb-actions">
            <button
              v-if="syncMode === '云端' && hasLocal && !me"
              class="btn-ghost-sm"
              @click="migrateLocalToCloud"
              title="把以前保存在本机的记录上传到云端"
            >⬆ 迁移本机数据</button>
            <button class="btn-ghost-sm" @click="doExport" title="导出 JSON 备份">⬇ 备份</button>
            <button
              v-if="hasLocal && syncMode !== '云端'"
              class="btn-ghost-sm"
              @click="resetToDefault"
              title="丢弃本地修改"
            >↺ 恢复默认</button>
            <button v-if="!me" class="btn-ghost-sm auth-btn" @click="openLogin">🔐 管理员登录</button>
            <button v-else class="btn-ghost-sm auth-btn" @click="doLogout">退出</button>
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

    <!-- 管理员登录弹窗 -->
    <div v-if="loginOpen" class="modal-mask" @click.self="closeLogin">
      <div class="modal modal-sm">
        <div class="modal-head">
          <h3>🔐 管理员登录</h3>
          <button class="modal-close" @click="closeLogin">✕</button>
        </div>
        <div class="modal-body login-body">
          <p class="muted" style="font-size: 0.82rem">
            使用官网（ivscl-ivsl.cn）的管理员账号登录，登录后才能修改云端数据。
          </p>
          <label>手机号<input v-model="loginForm.phone" placeholder="11 位手机号" maxlength="11" /></label>
          <label>密码<input v-model="loginForm.password" type="password" placeholder="密码" @keyup.enter="doLogin" /></label>
          <p v-if="loginError" class="login-error">{{ loginError }}</p>
        </div>
        <div class="modal-foot">
          <button class="btn-cancel" @click="closeLogin">取消</button>
          <button class="btn-save" :disabled="loginBusy" @click="doLogin">
            {{ loginBusy ? '登录中…' : '登录' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 库存编辑弹窗 -->
    <div v-if="invEditing" class="modal-mask" @click.self="closeInvEdit">
      <div class="modal">
        <div class="modal-head">
          <h3>{{ invEditIndex >= 0 ? '编辑线材' : '新增线材' }}</h3>
          <button class="modal-close" @click="closeInvEdit">✕</button>
        </div>
        <div class="modal-body">
          <label>品牌
            <select v-model="invEditing.brand">
              <option value="">选择品牌</option>
              <option v-for="b in LINE_BRAND_OPTIONS" :key="b" :value="b">{{ b }}</option>
            </select>
          </label>
          <label>型号<input v-model="invEditing.model" placeholder="如 bg80 / js63" /></label>
          <label>规格<input v-model="invEditing.spec" placeholder="如 0.63mm（可空）" /></label>
          <label>数量<input v-model.number="invEditing.stock" type="number" min="0" /></label>
          <label>单位<input v-model="invEditing.unit" placeholder="根" /></label>
          <label>备注<input v-model="invEditing.note" placeholder="可空" /></label>
        </div>
        <div class="modal-foot">
          <button class="btn-cancel" @click="closeInvEdit">取消</button>
          <button class="btn-save" @click="saveInvEdit">保存</button>
        </div>
      </div>
    </div>

    <!-- 库存删除确认 -->
    <div v-if="invConfirmDelete >= 0" class="modal-mask" @click.self="invConfirmDelete = -1">
      <div class="modal modal-sm">
        <div class="modal-body center">
          <p>确定要删除这条线材吗？</p>
          <p class="muted" v-if="inventory[invConfirmDelete]">
            {{ inventory[invConfirmDelete].brand }} · {{ inventory[invConfirmDelete].model }}
          </p>
        </div>
        <div class="modal-foot">
          <button class="btn-cancel" @click="invConfirmDelete = -1">取消</button>
          <button class="btn-danger" @click="doInvDelete">删除</button>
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
          ☁️ 数据已接入云端数据库：修改、新增、删除都会实时同步，任何设备打开都能看到。
          备份可用上方「⬇ 备份」导出 JSON；<code>owner</code> 填球拍主人名字，留空归到「自己」。
        </div>
      </div>
    </section>
  </div>
</template>
