# ZiYangC_boke —— 紫洋葱的个人博客

一个用 **Vue 3 + Vite** 打造的像素风博客，包含以下板块：

| 板块 | 页面 | 内容 |
| --- | --- | --- |
| 🏠 首页 | `/` | 个人介绍、数据面板、最新动态 |
| 🏸 羽毛球 | `/badminton` | 装备库、比赛经历、**穿线工作台账**、**球线库存** |
| 🎭 第五人格 | `/idv` | 赛事公告、战队阵容、赛程、战报 |
| 📁 文件小站 | `/files` | 存放并下载个人文件 |

## 🚀 本地开发

需要 [Node.js](https://nodejs.org/zh-cn) 18+（推荐 20+）。在本文件夹打开终端：

```bash
npm install     # 第一次运行：安装依赖
npm run dev     # 启动预览，浏览器打开 http://localhost:5173
npm run build   # 打包生成 dist
```

## 🌐 部署到 GitHub Pages

**完整图文步骤见 [DEPLOY.md](./DEPLOY.md)**

简要流程：
1. GitHub 新建 Public 仓库（不要勾选 README/gitignore）
2. 本地执行 `git remote add origin <仓库地址>` 然后 `git push -u origin main`
3. 仓库 Settings → Pages → Source 选 **GitHub Actions**
4. 等 Actions 跑完，访问 `https://<用户名>.github.io/ZiYangC_boke/`

## 📝 怎么改内容

所有内容都在 `src/data/` 里，改完刷新页面即生效：

| 想改什么 | 打开这个文件 |
| --- | --- |
| 球员信息、装备库、比赛 | `src/data/badminton.js` |
| 拉线记录（含主人、品牌） | `src/data/stringing.js` |
| 球线库存 | `src/data/inventory.js` |
| 第五人格赛事 | `src/data/idv.js` |
| 文件小站列表 | `src/data/files.js` |

### 拉线记录字段说明

```js
{
  date: '12.7',           // 日期，或 '忘了'
  racket: '战戟9000',      // 球拍型号
  brand: '李宁',           // 球拍品牌
  line: 'n63',            // 球线型号
  lineBrand: '李宁',       // 球线品牌
  tension: '26 28',       // 磅数
  method: 'sz',           // 拉线方法
  note: '预拉10%',         // 备注
  owner: '李昌贵'          // 球拍主人
}
```

### 品牌自动识别

系统内置了型号→品牌的识别规则（`src/data/stringing.js` 底部）：

- 输入 `龙二p` → 自动补全为 **龙牙二代Pro**（威克多）
- 输入 `88dt` → 自动补全为 **天斧88dtour**（尤尼克斯）
- 输入 `js63` → 自动识别品牌为 **熏风**
- 输入 `n63` → 自动识别品牌为 **李宁**

### 添加可下载的文件

1. 文件复制到 `public/files/`
2. 在 `src/data/files.js` 里登记一行
3. 刷新页面

## 📂 目录结构

```
ZiYangC_boke/
├── .github/workflows/deploy.yml   ← 自动部署
├── public/
│   ├── favicon.svg
│   └── files/                     ← 要分享的文件放这里
├── src/
│   ├── assets/main.css            ← 全局样式
│   ├── data/                      ← ★ 网站内容（日常改这里）
│   ├── router/index.js
│   ├── views/                     ← 四个页面
│   ├── App.vue
│   └── main.js
├── DEPLOY.md                      ← 部署指南
├── index.html
├── vite.config.js
└── package.json
```

## ⚠️ 常见问题

- **PowerShell 提示"禁止运行脚本"**：改用 `npm.cmd install` / `npm.cmd run dev`
- **安装慢**：`npm config set registry https://registry.npmmirror.com`
- **端口占用**：改 `vite.config.js` 里的 `port`
