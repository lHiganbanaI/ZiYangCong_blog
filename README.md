# ZiYangC_boke —— 紫洋葱的个人博客

一个用 **Vue 3 + Vite** 打造的博客网站，包含三大板块：

| 板块 | 页面 | 内容 |
| --- | --- | --- |
| 🏸 羽毛球 | `/badminton` | 个人资料、装备、训练日志、比赛战绩 |
| 🎭 第五人格 | `/idv` | 赛事公告、战队阵容、赛程、积分榜、战报 |
| 📁 文件小站 | `/files` | 存放并下载个人文件 |

## 🚀 快速开始

需要先安装 [Node.js](https://nodejs.org/zh-cn)（18 或更高版本，推荐 20+）。
装好后，在本文件夹打开终端（PowerShell 或 CMD）：

```bash
npm install     # 第一次运行：安装依赖
npm run dev     # 启动开发预览，浏览器会自动打开 http://localhost:5173
```

> ⚠️ 如果 PowerShell 提示「禁止运行脚本」，改用 `npm.cmd install`，或执行：
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

其他命令：

```bash
npm run build    # 打包生成 dist 文件夹（生产版本）
npm run preview  # 本地预览打包后的效果
```

## 📝 怎么改内容

网站的所有内容都集中在 `src/data/` 里，**改完刷新页面即可生效，不需要懂代码**：

| 想改什么 | 打开这个文件 |
| --- | --- |
| 羽毛球资料、装备、日志、战绩 | `src/data/badminton.js` |
| 比赛公告、战队、赛程、积分、战报 | `src/data/idv.js` |
| 文件小站的下载列表 | `src/data/files.js` |

### 📁 添加可下载的文件（三步）

1. 把文件复制到 `public/files/` 文件夹；
2. 打开 `src/data/files.js`，照着「示例文件」加一行；
3. 刷新页面即可看到下载按钮。

## 🌐 部署到网上

打包后 `dist/` 文件夹就是整个网站，任何静态托管都能用：

- **GitHub Pages**：把 `dist` 推送到仓库的 `gh-pages` 分支即可；
- **Vercel / Netlify**：导入项目，构建命令填 `npm run build`，输出目录填 `dist`；
- **国内**：Gitee Pages、腾讯云 COS、阿里云 OSS 都可以。

## 📂 目录结构

```
ZiYangC_boke/
├── public/
│   ├── favicon.svg
│   └── files/          ← 把要分享的文件放这里
├── src/
│   ├── assets/
│   │   └── main.css    ← 全局样式（改配色看这里顶部的 CSS 变量）
│   ├── data/           ← ★ 网站内容数据（日常改这里）
│   │   ├── badminton.js
│   │   ├── idv.js
│   │   └── files.js
│   ├── router/
│   │   └── index.js    ← 页面路由
│   ├── views/          ← 四个页面
│   │   ├── HomeView.vue
│   │   ├── BadmintonView.vue
│   │   ├── IdvView.vue
│   │   └── FilesView.vue
│   ├── App.vue         ← 导航栏 + 页脚
│   └── main.js
├── index.html
├── vite.config.js
└── package.json
```

## ❓ 常见问题

- **端口被占用**：改 `vite.config.js` 里的 `port: 5173` 为其他端口。
- **安装依赖很慢**：切换国内镜像 `npm config set registry https://registry.npmmirror.com`。
- **文件显示乱码**：内容文件请保持 UTF-8 编码。
