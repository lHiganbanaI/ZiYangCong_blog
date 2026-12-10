// ============================================
// ☁️ 云端数据层 —— 调用自家官网后端 API
// ------------------------------------------------------------
// 作用：把「拉线记录」和「球线库存」存到官网后端的 D1 数据库，
//       在任何设备上修改，其他设备打开都能看到最新数据。
//
// 写权限：管理员 JWT 登录（与官网共用 ivscl_token，同域名自动共享登录态）
//         过渡期兼容 X-Write-Key（.env 配 VITE_WRITE_KEY）
//
// 未配置时自动降级为本地 localStorage（不影响使用）
// ============================================

const cfg = {
  // 默认就是官网后端地址，也可用 .env 覆盖
  url: (import.meta.env.VITE_API_URL || 'https://api.ivscl-ivsl.cn').replace(/\/$/, ''),
  key: import.meta.env.VITE_WRITE_KEY || '',
}

// 与官网共用同一个 token key：在官网登录过管理员账号的话，博客自动获得写权限
const TOKEN_KEY = 'ivscl_token'

export const cloudEnabled = Boolean(cfg.url)

export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY) || '' } catch { return '' }
}
export function setToken(t) {
  try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY) } catch {}
}

/** 解析 JWT payload（不校验签名，仅本地展示用；真伪以后端校验为准） */
export function parseJwt(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(
      atob(b64).split('').map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
    )
    return JSON.parse(json)
  } catch {
    return null
  }
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  // 优先 JWT；过渡期没登录时用写钥兜底
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`
  else if (cfg.key) headers['X-Write-Key'] = cfg.key

  const res = await fetch(`${cfg.url}${path}`, { ...options, headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`云端请求失败 ${res.status}: ${text.slice(0, 120)}`)
  }
  return res.json()
}

/* ============================================================
   账号（复用官网 /api/auth）
   ============================================================ */

/** 管理员登录：手机号 + 密码 → 存 token → 返回用户信息 */
export async function login(phone, password) {
  const data = await fetch(`${cfg.url}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, password }),
  })
  if (!data.ok) {
    const err = await data.json().catch(() => ({}))
    throw new Error(err.error || '登录失败')
  }
  const res = await data.json()
  if (!res.token) throw new Error('登录响应异常')
  setToken(res.token)
  return res.user || parseJwt(res.token)
}

/** 当前登录用户（/api/auth/me），未登录返回 null */
export async function fetchMe() {
  const token = getToken()
  if (!token) return null
  try {
    const data = await request('/api/auth/me')
    return data.user || data || null
  } catch {
    return null
  }
}

export function logout() {
  setToken('')
}

/* ============================================================
   拉线记录
   ============================================================ */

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

/* ============================================================
   球线库存
   ============================================================ */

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
