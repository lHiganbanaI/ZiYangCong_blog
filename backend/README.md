# ☁️ 拉线记录 & 球线库存 —— 接入官网后端指南

目标：博客（https://ivscl-ivsl.cn/blog/）上的拉线记录和球线库存，
改完直接存进你官网后端的 **Cloudflare D1** 数据库，任何设备打开都能看到最新数据。

---

## 整体架构

```
博客页面（ivscl-ivsl.cn/blog/）
      │  fetch
      ▼
你的 Node.js 后端（api.ivscl-ivsl.cn）
      │  SQL
      ▼
Cloudflare D1（SQLite）
   ├─ stringing_records   拉线记录表
   └─ line_inventory      球线库存表
```

博客和官网是同一个域名，**没有跨域问题**，直接调用即可。

---

## 第 1 步：在 D1 建表 + 导入现有数据

文件：`backend/d1-seed.sql`（已生成好，含建表 SQL 和你现有的 **56 条拉线记录 + 9 条库存**）

任选一种方式执行：

**方式 A：Cloudflare 网页控制台**
1. 打开 Cloudflare Dashboard → Workers & Pages → D1 → 选你的数据库
2. 点 Console（控制台）
3. 把 `backend/d1-seed.sql` 的内容**全部粘贴**进去
4. 点 Run

**方式 B：命令行**
```bash
npx wrangler d1 execute <你的数据库名> --file=backend/d1-seed.sql
```

> ⚠️ 种子数据是「当前状态快照」。如果只想建空表，把文件里
> `-- ============ 种子数据` 以下的内容删掉再执行即可。

---

## 第 2 步：把接口代码挂进你的后端

1. 把 `backend/stringing-api.js` 复制到你的后端项目里（比如 `routes/` 目录）
2. 打开该文件，找到 `dbAll` / `dbRun` 两个函数，
   **把里面的数据库访问代码换成你自己的方式**（文件里已给出 Workers D1 绑定和 better-sqlite3 两种写法）
3. 在你的主入口文件里挂载：

```js
import stringingApi from './routes/stringing-api.js'
app.use(stringingApi)
```

4. 配一个写钥（后端环境变量）：

```
WRITE_KEY=随便生成一个长一点的随机串
```

> 如果你用的不是 Express，把路由的写法翻译成你的框架即可，逻辑完全一样。

---

## 第 3 步：CORS 放行本地开发（可选）

你的后端 CORS 目前只允许 `https://ivscl-ivsl.cn`。
如果要在**本地开发环境**（http://localhost:5173）调试，需要在后端 CORS 白名单里临时加上：

```
http://localhost:5173
```

线上部署不需要这一步。

---

## 第 4 步：博客里填配置

在 `D:\ZiYangC_boke` 根目录新建 `.env` 文件：

```env
VITE_API_URL=https://api.ivscl-ivsl.cn
VITE_WRITE_KEY=和后端 WRITE_KEY 一样的值
```

然后重新构建部署（见下一步）。

> ⚠️ `.env` 已在 .gitignore 里，不会被提交。
> 注意：前端打包会把写钥编译进 JS，所以**写钥只是轻量防护**（防止路人随便改）。
> 想更安全，可以把后端 `requireWrite` 中间件换成你现有的 JWT 管理员校验，
> 逻辑一样，只是把「比对写钥」改成「解析 token 判断 role === 'admin'」。

---

## 第 5 步：重新构建并部署博客

```bash
cd D:\ZiYangC_boke
npm run build
```

然后把 `docs\` 里的全部内容复制到官网仓库（IVSCL-IVSLweb）的 `blog\` 目录，提交推送：

```bash
cd D:\_deploy_ivscl
git add blog
git commit -m "update: 博客接入云端数据库"
git push
```

等 1-2 分钟部署生效。

---

## 验证

1. 打开 https://ivscl-ivsl.cn/blog/#/badminton
2. 工具栏应显示 **「☁️ 云端同步」** 徽章
3. 改一条拉线记录 → 底部提示 **「☁️ 已同步到云端」**
4. 用手机/另一台电脑打开 → 能看到刚改的内容 ✅

---

## 接口约定（供你核对）

| 方法 | 路径 | 权限 |
| --- | --- | --- |
| GET | /api/stringing | 公开 |
| POST | /api/stringing | X-Write-Key |
| PATCH | /api/stringing/:id | X-Write-Key |
| DELETE | /api/stringing/:id | X-Write-Key |
| GET | /api/inventory | 公开 |
| POST | /api/inventory | X-Write-Key |
| PATCH | /api/inventory/:id | X-Write-Key |
| DELETE | /api/inventory/:id | X-Write-Key |

拉线记录字段：`date, racket, brand, line, line_brand, tension, method, note, owner`
库存字段：`brand, model, spec, stock, unit, note`
