# ☁️ 云端存储方案已变更

> 本文件已废弃。现在的方案是**复用你自己的官网后端**（Node.js + Cloudflare D1），
> 不再使用 Supabase。

请改看 👉 **`backend/README.md`**（后端接入指南）

核心文件一览：

| 文件 | 作用 |
| --- | --- |
| `backend/README.md` | 接入指南（5 步） |
| `backend/d1-seed.sql` | D1 建表 SQL + 现有 56 条记录种子数据 |
| `backend/stringing-api.js` | Node.js 接口代码（CRUD + 写钥鉴权） |
| `.env.example` | 博客端环境变量模板 |
| `src/utils/cloud.js` | 博客端云端调用层（已改指向 api.ivscl-ivsl.cn） |
