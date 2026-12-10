// ============================================================
// 紫洋葱博客 · 拉线记录 & 球线库存 API（Node.js + D1）
// ------------------------------------------------------------
// 用法：把本文件放到你的后端项目里，挂载到 app（见文件末尾），
//       再把 WRITE_KEY 配到后端环境变量即可。
//
// 接口一览：
//   GET    /api/stringing          拉线记录列表（公开）
//   POST   /api/stringing          新增（需 X-Write-Key）
//   PATCH  /api/stringing/:id      修改（需 X-Write-Key）
//   DELETE /api/stringing/:id      删除（需 X-Write-Key）
//   GET    /api/inventory          球线库存列表（公开）
//   POST   /api/inventory          新增（需 X-Write-Key）
//   PATCH  /api/inventory/:id      修改（需 X-Write-Key）
//   DELETE /api/inventory/:id      删除（需 X-Write-Key）
//
// ⚠️ 写钥提示：X-Write-Key 只是轻量防护（个人站点够用）。
//    想更安全，可以把 requireWrite 换成你现有的 JWT 管理员校验。
// ============================================================

import express from 'express'

const router = express.Router()

/* ----------------------------------------------------------
   数据库访问层（根据你的部署方式二选一，改这里即可）
   ---------------------------------------------------------- */

/**
 * 查询：返回行数组
 * sql    带 ? 占位符的 SQL
 * params 参数数组
 */
async function dbAll(sql, params = []) {
  // —— 方式 A：Cloudflare Workers + D1 绑定 ——
  // return (await env.DB.prepare(sql).bind(...params).all()).results

  // —— 方式 B：Node.js + better-sqlite3 ——
  // return db.prepare(sql).all(...params)

  // —— 方式 C：Node.js 通过 D1 HTTP API（占位实现，替换成你的封装） ——
  // return d1HttpQuery(sql, params)

  throw new Error('请在 dbAll 里接入你的 D1 访问方式')
}

async function dbRun(sql, params = []) {
  // —— 方式 A：Workers ——
  // return (await env.DB.prepare(sql).bind(...params).run())

  // —— 方式 B：better-sqlite3 ——
  // return db.prepare(sql).run(...params)

  throw new Error('请在 dbRun 里接入你的 D1 访问方式')
}

/** 取最后插入的自增 id（D1 run 结果里 meta.last_row_id） */
function lastId(result) {
  return result?.meta?.last_row_id ?? result?.lastInsertRowid ?? null
}

/* ----------------------------------------------------------
   写钥鉴权中间件
   ---------------------------------------------------------- */
function requireWrite(req, res, next) {
  const key = process.env.WRITE_KEY || ''
  if (!key) return next() // 后端没配写钥时放行（开发环境）
  if (req.headers['x-write-key'] === key) return next()
  return res.status(401).json({ error: '未授权：写钥不正确' })
}

/* ----------------------------------------------------------
   字段白名单（防止前端塞进多余字段）
   ---------------------------------------------------------- */
const STRINGING_FIELDS = ['date', 'racket', 'brand', 'line', 'line_brand', 'tension', 'method', 'note', 'owner']
const INVENTORY_FIELDS = ['brand', 'model', 'spec', 'stock', 'unit', 'note']

function pick(obj, fields) {
  const out = {}
  for (const f of fields) {
    out[f] = obj[f] ?? ''
  }
  return out
}

/* ============================================================
   拉线记录
   ============================================================ */

// 列表
router.get('/api/stringing', async (req, res) => {
  try {
    const rows = await dbAll('SELECT * FROM stringing_records ORDER BY id DESC')
    res.json({ records: rows.map((r) => ({ ...r, lineBrand: r.line_brand })) })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// 新增
router.post('/api/stringing', requireWrite, async (req, res) => {
  try {
    const d = pick(req.body || {}, STRINGING_FIELDS)
    const result = await dbRun(
      `INSERT INTO stringing_records (date, racket, brand, line, line_brand, tension, method, note, owner)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [d.date, d.racket, d.brand, d.line, d.line_brand, d.tension, d.method, d.note, d.owner]
    )
    const id = lastId(result)
    res.json({ id, ...d, lineBrand: d.line_brand })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// 修改
router.patch('/api/stringing/:id', requireWrite, async (req, res) => {
  try {
    const id = Number(req.params.id)
    const d = pick(req.body || {}, STRINGING_FIELDS)
    await dbRun(
      `UPDATE stringing_records SET date=?, racket=?, brand=?, line=?, line_brand=?, tension=?, method=?, note=?, owner=? WHERE id=?`,
      [d.date, d.racket, d.brand, d.line, d.line_brand, d.tension, d.method, d.note, d.owner, id]
    )
    res.json({ id, ...d, lineBrand: d.line_brand })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// 删除
router.delete('/api/stringing/:id', requireWrite, async (req, res) => {
  try {
    await dbRun('DELETE FROM stringing_records WHERE id=?', [Number(req.params.id)])
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

/* ============================================================
   球线库存
   ============================================================ */

router.get('/api/inventory', async (req, res) => {
  try {
    const rows = await dbAll('SELECT * FROM line_inventory ORDER BY id ASC')
    res.json({ items: rows })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

router.post('/api/inventory', requireWrite, async (req, res) => {
  try {
    const d = pick(req.body || {}, INVENTORY_FIELDS)
    d.stock = Number(d.stock) || 0
    const result = await dbRun(
      `INSERT INTO line_inventory (brand, model, spec, stock, unit, note) VALUES (?, ?, ?, ?, ?, ?)`,
      [d.brand, d.model, d.spec, d.stock, d.unit, d.note]
    )
    res.json({ id: lastId(result), ...d })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

router.patch('/api/inventory/:id', requireWrite, async (req, res) => {
  try {
    const id = Number(req.params.id)
    const d = pick(req.body || {}, INVENTORY_FIELDS)
    d.stock = Number(d.stock) || 0
    await dbRun(
      `UPDATE line_inventory SET brand=?, model=?, spec=?, stock=?, unit=?, note=? WHERE id=?`,
      [d.brand, d.model, d.spec, d.stock, d.unit, d.note, id]
    )
    res.json({ id, ...d })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

router.delete('/api/inventory/:id', requireWrite, async (req, res) => {
  try {
    await dbRun('DELETE FROM line_inventory WHERE id=?', [Number(req.params.id)])
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

export default router

/* ============================================================
   挂载方式（在你的主入口 app.js / index.js 里）：
   ============================================================
   import stringingApi from './routes/stringing-api.js'
   app.use(stringingApi)
   ============================================================ */
