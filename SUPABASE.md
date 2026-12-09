# ☁️ Supabase 云端数据库配置指南

让你的拉线记录和球线库存**在任何设备上都能修改和同步**。

---

## 为什么要用云端

| 方式 | 能保存 | 换电脑能看到 | 手机能看到 |
| --- | --- | --- | --- |
| 改代码文件 | ✅ | ✅（需重新部署）| ✅ |
| localStorage（当前） | ✅ | ❌ | ❌ |
| **Supabase（目标）** | ✅ | ✅ | ✅ |

---

## 第 1 步：注册 Supabase（3 分钟，免费）

1. 打开 👉 https://supabase.com
2. 点 **Start your project** → 用 GitHub 账号登录（最方便）
3. 点 **New project**，填写：
   - **Name**：`ziyangc-blog`
   - **Database Password**：随便设一个强密码（**记下来**，以后可能用到）
   - **Region**：选 **Northeast Asia (Tokyo)** 或 **Southeast Asia (Singapore)**（离中国近，速度快）
4. 点 **Create new project**，等 1-2 分钟初始化

---

## 第 2 步：建表（复制粘贴即可）

1. 项目创建好后，左侧菜单点 **SQL Editor**（图标是 `>_`）
2. 点 **New query**
3. 打开本项目的文件 <D:\ZiYangC_boke\supabase-schema.sql>，**全选复制**所有内容
4. 粘贴到 SQL Editor 里
5. 点右下角 **Run**（或按 Ctrl+Enter）
6. 看到 **Success. No rows returned** 就成功了 ✅

> 这一步会创建两张表：`stringing_records`（拉线记录）和 `line_inventory`（球线库存）

---

## 第 3 步：拿到 API 配置

1. 左侧菜单 → **Project Settings**（齿轮图标）
2. 点 **API**
3. 找到并复制这两个值：

```
Project URL
https://xxxxxxxxxxxx.supabase.co

Project API keys → anon / public
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....
```

⚠️ 复制 **anon public** 那个（不是 `service_role`，那个不能放前端）

---

## 第 4 步：填进项目

在 `D:\ZiYangC_boke` 根目录，新建一个名为 `.env` 的文件，内容：

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9....
```

把上面两个值替换成你复制的实际内容即可。

> ⚠️ `.env` 已经在 `.gitignore` 里，不会被提交到 GitHub，key 是安全的。

---

## 第 5 步：重新构建并部署

```bash
cd D:\ZiYangC_boke
npm run build
```

然后把 `docs\` 里的内容复制到官网仓库的 `blog\` 目录，推送即可。

（如果你想要一键脚本，告诉我，我帮你写好）

---

## 验证是否成功

打开博客的羽毛球页：
- 修改一条拉线记录 → 底部提示 **「☁️ 已同步到云端」**
- 换一个浏览器/手机打开 → 能看到刚改的内容 ✅

---

## 常见问题

### Q：数据库会不会被人乱改？
当前配置是"任何人都能读写"（个人博客的简单做法）。
如果你担心，可以改成**只读公开 + 仅你能写**，需要登录鉴权。告诉我就帮你改。

### Q：数据量有限制吗？
Supabase 免费版：
- 数据库 500 MB（你的拉线记录只有几 KB，够用几辈子）
- 每月 5 GB 流量
- 项目连续 7 天无访问会被暂停（重新访问自动唤醒）

### Q：怎么备份数据？
1. 博客里点「⬇ 备份」导出 JSON
2. 或在 Supabase → Table Editor → 选中表 → 右上角导出 CSV

### Q：能把现有 56 条记录导进去吗？
可以。建表后我帮你生成导入语句，或者你导出 JSON 后我处理。
