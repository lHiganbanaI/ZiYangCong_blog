// ============================================
// 💾 本地持久化存储
// ------------------------------------------------------------
// 作用：让页面上对「拉线记录」的增删改能够保存下来，
//       刷新页面 / 关闭浏览器再打开都不会丢失。
//
// 原理：使用浏览器 localStorage 存储 JSON 数据。
//       · 只存在你自己的这台设备 + 这个浏览器里
//       · 换电脑 / 换浏览器 / 清缓存 数据会丢失
//
// 🔮 以后想升级成云端（Supabase）：
//    只需替换本文件里 save/load 两个函数的实现，
//    页面代码不用改。
// ============================================

const KEY = 'ziyangc.stringing.v1'

/**
 * 读取已保存的记录
 * @returns {Array|null} 没有保存过时返回 null（调用方用默认数据兜底）
 */
export function loadRecords() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : null
  } catch (e) {
    console.warn('[storage] 读取失败，使用默认数据', e)
    return null
  }
}

/**
 * 保存记录
 * @param {Array} records 完整记录数组
 * @returns {boolean} 是否保存成功
 */
export function saveRecords(records) {
  try {
    localStorage.setItem(KEY, JSON.stringify(records))
    return true
  } catch (e) {
    console.warn('[storage] 保存失败（可能是空间不足）', e)
    return false
  }
}

/**
 * 清空本地保存的数据，恢复到 src/data/stringing.js 里的原始内容
 */
export function clearRecords() {
  try {
    localStorage.removeItem(KEY)
    return true
  } catch {
    return false
  }
}

/**
 * 是否有本地修改过
 */
export function hasLocalData() {
  try {
    return localStorage.getItem(KEY) !== null
  } catch {
    return false
  }
}

/**
 * 导出为 JSON 文件（方便备份 / 迁移到云端）
 */
export function exportRecords(records) {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `拉线记录备份_${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
