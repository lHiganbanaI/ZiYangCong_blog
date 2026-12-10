// ============================================
// ☁️ 云端数据层 —— 调用自家官网后端 API
// ------------------------------------------------------------
// 作用：把「拉线记录」和「球线库存」存到官网后端的 D1 数据库，
//       在任何设备上修改，其他设备打开都能看到最新数据。
//
// 配置方式（项目根目录 .env 文件）：
//   VITE_API_URL=https://api.ivscl-ivsl.cn
//   VITE_WRITE_KEY=你后端配的 WRITE_KEY
//
// 未配置时自动降级为本地 localStorage（不影响使用）
// ============================================

const cfg = {
  // 默认就是官网后端地址，也可用 .env 覆盖
  url: (import.meta.env.VITE_API_URL || 'https://api.ivscl-ivsl.cn').replace(/\/$/, ''),
  key: import.meta.env.VITE_WRITE_KEY || '',
}

// 是否已启用云端（写钥配了才算完全启用；只读始终可尝试）
export const cloudEnabled = Boolean(cfg.url)

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  if (cfg.key) headers['X-Write-Key'] = cfg.key

  const res = await fetch(`${cfg.url}${path}`, { ...options, headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`云端请求失败 ${res.status}: ${text.slice(0, 120)}`)
  }
  return res.json()
}

// ============================================
// 拉线记录
// ============================================

/** 读取全部拉线记录 */
export async function fetchStringing() {
  const data = await request('/api/stringing')
  const rows = data.records || data || []
  return rows.map((r) => ({
    id: r.id,
    date: r.date || '',
    racket: r.racket || '',
    brand: r.brand || '',
    line: r.line || '',
    lineBrand: r.line_brand ?? r.lineBrand ?? '',
    tension: r.tension || '',
    method: r.method || '',
    note: r.note || '',
    owner: r.owner || '',
  }))
}

/** 新增 */
export async function insertStringing(record) {
  const r = await request('/api/stringing', {
    method: 'POST',
    body: JSON.stringify(record),
  })
  return { id: r.id, ...record }
}

/** 修改 */
export async function updateStringing(id, record) {
  await request(`/api/stringing/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(record),
  })
  return { id, ...record }
}

/** 删除 */
export async function deleteStringing(id) {
  await request(`/api/stringing/${id}`, { method: 'DELETE' })
}

// ============================================
// 球线库存
// ============================================

/** 读取全部库存 */
export async function fetchInventory() {
  const data = await request('/api/inventory')
  const rows = data.items || data || []
  return rows.map((i) => ({
    id: i.id,
    brand: i.brand || '',
    model: i.model || '',
    spec: i.spec || '',
    stock: Number(i.stock) || 0,
    unit: i.unit || '根',
    note: i.note || '',
  }))
}

/** 新增 */
export async function insertInventory(item) {
  const r = await request('/api/inventory', {
    method: 'POST',
    body: JSON.stringify(item),
  })
  return { id: r.id, ...item }
}

/** 修改 */
export async function updateInventory(id, item) {
  await request(`/api/inventory/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(item),
  })
  return { id, ...item }
}

/** 删除 */
export async function deleteInventory(id) {
  await request(`/api/inventory/${id}`, { method: 'DELETE' })
}
