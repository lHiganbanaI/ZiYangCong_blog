// ============================================
// ☁️ 云端数据层（Supabase REST）
// ------------------------------------------------------------
// 作用：把「拉线记录」和「球线库存」存到云端数据库，
//       在任何设备上修改，其他设备打开都能看到最新数据。
//
// 配置方式（二选一）：
//   1. 修改下方 SUPABASE_URL / SUPABASE_ANON_KEY
//   2. 或在项目根目录建 .env 文件：
//        VITE_SUPABASE_URL=https://xxxx.supabase.co
//        VITE_SUPABASE_ANON_KEY=eyJhbGci...
//
// 未配置时自动降级为本地 localStorage（不影响使用）
// ============================================

const cfg = {
  url: (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, ''),
  key: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
}

// 是否已配置云端
export const cloudEnabled = Boolean(cfg.url && cfg.key)

// 表名
const TABLE_STRINGING = 'stringing_records'
const TABLE_INVENTORY = 'line_inventory'

function headers() {
  return {
    'Content-Type': 'application/json',
    apikey: cfg.key,
    Authorization: `Bearer ${cfg.key}`,
    Prefer: 'return=representation',
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${cfg.url}/rest/v1${path}`, {
    ...options,
    headers: { ...headers(), ...(options.headers || {}) },
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`云端请求失败 ${res.status}: ${text.slice(0, 200)}`)
  }
  if (res.status === 204) return null
  return res.json()
}

// ============================================
// 拉线记录
// ============================================

/**
 * 读取全部拉线记录
 * @returns {Promise<Array>} 记录数组（含主键 id）
 */
export async function fetchStringing() {
  const rows = await request(`/${TABLE_STRINGING}?select=*&order=id.asc`)
  return (rows || []).map(normalizeStringingRow)
}

/**
 * 新增一条记录
 * @returns {Promise<Object>} 含数据库 id 的新记录
 */
export async function insertStringing(record) {
  const rows = await request(`/${TABLE_STRINGING}`, {
    method: 'POST',
    body: JSON.stringify(toDbRow(record)),
  })
  return normalizeStringingRow(rows[0])
}

/**
 * 更新一条记录
 */
export async function updateStringing(id, record) {
  const rows = await request(`/${TABLE_STRINGING}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(toDbRow(record)),
  })
  return normalizeStringingRow(rows[0])
}

/**
 * 删除一条记录
 */
export async function deleteStringing(id) {
  await request(`/${TABLE_STRINGING}?id=eq.${id}`, { method: 'DELETE' })
}

// ============================================
// 球线库存
// ============================================

export async function fetchInventory() {
  const rows = await request(`/${TABLE_INVENTORY}?select=*&order=id.asc`)
  return (rows || []).map(normalizeInventoryRow)
}

export async function insertInventory(item) {
  const rows = await request(`/${TABLE_INVENTORY}`, {
    method: 'POST',
    body: JSON.stringify(toDbInventory(item)),
  })
  return normalizeInventoryRow(rows[0])
}

export async function updateInventory(id, item) {
  const rows = await request(`/${TABLE_INVENTORY}?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify(toDbInventory(item)),
  })
  return normalizeInventoryRow(rows[0])
}

export async function deleteInventory(id) {
  await request(`/${TABLE_INVENTORY}?id=eq.${id}`, { method: 'DELETE' })
}

// ============================================
// 字段映射：页面字段 ↔ 数据库列
// ============================================

function toDbRow(r) {
  return {
    date: r.date ?? '',
    racket: r.racket ?? '',
    brand: r.brand ?? '',
    line: r.line ?? '',
    line_brand: r.lineBrand ?? '',
    tension: r.tension ?? '',
    method: r.method ?? '',
    note: r.note ?? '',
    owner: r.owner ?? '',
  }
}

function normalizeStringingRow(row) {
  return {
    id: row.id,
    date: row.date || '',
    racket: row.racket || '',
    brand: row.brand || '',
    line: row.line || '',
    lineBrand: row.line_brand || '',
    tension: row.tension || '',
    method: row.method || '',
    note: row.note || '',
    owner: row.owner || '',
  }
}

function toDbInventory(i) {
  return {
    brand: i.brand ?? '',
    model: i.model ?? '',
    spec: i.spec ?? '',
    stock: Number(i.stock) || 0,
    unit: i.unit ?? '根',
    note: i.note ?? '',
  }
}

function normalizeInventoryRow(row) {
  return {
    id: row.id,
    brand: row.brand || '',
    model: row.model || '',
    spec: row.spec || '',
    stock: Number(row.stock) || 0,
    unit: row.unit || '根',
    note: row.note || '',
  }
}
