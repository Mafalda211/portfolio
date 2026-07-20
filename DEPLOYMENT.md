# 部署指南 - Vercel

## 一键部署

点击下方按钮直接部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/portfolio)

## 手动部署步骤

### 1. 准备项目

确保你的项目已提交到 GitHub/GitLab/Bitbucket 仓库。

### 2. 创建 Vercel 项目

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "New Project"
3. 选择你的 GitHub 仓库
4. 配置项目名称和域名

### 3. 配置构建设置

Vercel 会自动检测 Next.js 项目，以下是默认配置：

- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Node.js Version**: 18.x+

### 4. 环境变量（可选）

如果需要配置环境变量，在 Vercel Dashboard 的项目设置中添加：

```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=王雨欣 Portfolio
NEXT_PUBLIC_AUTHOR_NAME=王雨欣
```

### 5. 部署

点击 "Deploy" 按钮开始部署。

部署成功后，你会获得一个 `.vercel.app` 域名。

## 自定义域名（可选）

1. 在 Vercel Dashboard 中选择你的项目
2. 点击 "Settings" -> "Domains"
3. 添加你的自定义域名
4. 在域名注册商处配置 DNS 记录

## CI/CD

每次推送到主分支，Vercel 会自动触发部署。

## 检查清单

- [x] `vercel.json` - Vercel 配置文件
- [x] `.gitignore` - Git 忽略文件
- [x] `next.config.js` - Next.js 配置（含 `output: 'standalone'`）
- [x] `tailwind.config.js` - Tailwind CSS 配置
- [x] `postcss.config.js` - PostCSS 配置
- [x] `robots.txt` - 搜索引擎爬虫配置
- [x] `sitemap.xml` - 站点地图
- [x] SEO Metadata - 在 `layout.tsx` 中配置
