# 🚀 部署到 GitHub Pages 完整指南

本文档一步步教你把博客发布到 GitHub Pages，得到一个公网可访问的网址。

---

## 📋 前提

- 有 GitHub 账号（没有就去 https://github.com/signup 注册）
- 项目已在本地初始化 git（✅ 已帮你完成）

---

## 第 1 步：在 GitHub 创建仓库

1. 打开 https://github.com/new
2. 填写：
   - **Repository name**：`ZiYangC_boke`（建议与本地文件夹同名）
   - **Visibility**：选 **Public**（GitHub Pages 免费版必须公开）
   - ⚠️ **不要**勾选 "Add a README file"、"Add .gitignore"、"Choose a license"
     （保持空仓库，否则推送会冲突）
3. 点击 **Create repository**

创建后会看到类似这样的页面，记下你的用户名：

```
https://github.com/<你的用户名>/ZiYangC_boke
```

---

## 第 2 步：把本地代码推送到 GitHub

在 `D:\ZiYangC_boke` 文件夹打开终端（PowerShell 或 Git Bash），依次运行：

```bash
# 关联远程仓库（把 <你的用户名> 换成实际的）
git remote add origin https://github.com/<你的用户名>/ZiYangC_boke.git

# 推送代码
git push -u origin main
```

> 💡 第一次推送会弹出登录窗口，用浏览器登录 GitHub 授权即可。
> 如果弹出的是输入密码框，需要用 **Personal Access Token**（不是账号密码）：
> GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token，
> 勾选 `repo` 和 `workflow` 权限，生成后复制粘贴当密码用。

---

## 第 3 步：启用 GitHub Pages

1. 进入你的仓库页面 → 点击 **Settings**（设置）
2. 左侧菜单找到 **Pages**
3. 在 **Build and deployment** 下：
   - **Source** 选择 **GitHub Actions**（不是 "Deploy from a branch"）
4. 保存后不用其他操作

---

## 第 4 步：等待自动部署

项目里已经配置好了 `.github/workflows/deploy.yml`，推送后会自动：

1. 安装依赖
2. 构建项目（`npm run build`）
3. 发布 `dist` 文件夹到 GitHub Pages

**查看进度**：
- 进入仓库 → 点击 **Actions** 标签页
- 看到 `Deploy to GitHub Pages` 工作流在运行
- 绿色 ✅ 表示成功（约 1-2 分钟）

---

## 第 5 步：访问你的网站 🎉

部署成功后，网址是：

```
https://<你的用户名>.github.io/ZiYangC_boke/
```

也可以在 **Settings → Pages** 页面顶部看到这个链接。

> 例如：用户名是 `lHiganbanaI`，网址就是
> `https://lHiganbanaI.github.io/ZiYangC_boke/`

---

## 🔄 以后怎么更新内容

每次修改完内容（比如加了新的拉线记录），在 `D:\ZiYangC_boke` 里运行：

```bash
git add -A
git commit -m "更新拉线记录"
git push
```

推送后会自动重新部署，等 1-2 分钟刷新网页就能看到新内容。

---

## ❓ 常见问题

### Q1：部署成功了但页面空白 / 样式丢失
本项目 `vite.config.js` 已设置 `base: './'`，正常不会出现。如果仍有问题，
检查浏览器控制台（F12）看是否有 404 报错，把报错内容发给我。

### Q2：Actions 里显示红色 ❌ 失败
点进失败的那次运行，展开红色步骤看错误信息。常见原因：
- `npm ci` 失败 → 检查 `package-lock.json` 是否已提交
- 权限不足 → Settings → Actions → General → Workflow permissions 选 **Read and write permissions**

### Q3：想用自己的域名
Settings → Pages → Custom domain 里填域名，然后去域名服务商加 CNAME 记录指向
`<你的用户名>.github.io`。

### Q4：仓库是 Private 能用 Pages 吗？
免费账号的 Private 仓库**不能**用 GitHub Pages，必须设为 Public。

### Q5：怎么关掉或重新部署
- 重新部署：Actions → 选工作流 → **Re-run all jobs**
- 手动触发：Actions → 左侧 `Deploy to GitHub Pages` → **Run workflow**

---

## 📁 相关文件说明

| 文件 | 作用 |
| --- | --- |
| `.github/workflows/deploy.yml` | 自动部署工作流（已配好） |
| `vite.config.js` 里的 `base: './'` | 保证子路径下资源路径正确 |
| `.gitignore` | 忽略 `node_modules`、`dist` 等不必要的文件 |
