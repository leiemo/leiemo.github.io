# leiemo 的博客

个人博客源码。基于 [Astro](https://astro.build) 构建，纯静态、零后端，托管在 GitHub Pages。

线上地址：<https://leiemo.github.io>

## 写一篇新文章

所有文章放在 `src/content/blog/` 这一个总文件夹里，再按**第一个标签**分到小文件夹里，例如 `src/content/blog/随笔/hello-world.md`，对应的地址是 `/posts/随笔/hello-world/`。

新建文件时放进标签对应的小文件夹（没有就先建一个），文件名就是 URL 的最后一段：

```md
---
title: 文章标题
description: 一句话摘要，会用在列表和 SEO 描述里
pubDate: 2026-12-10
tags: [随笔, 读书]
---

正文用 Markdown 写。
```

保存后本地预览：

```bash
npm run dev      # http://localhost:4321
```

## 发布

推送到 `main` 分支即可，GitHub Actions 会自动构建并部署：

```bash
git add -A
git commit -m "post: 新文章标题"
git push
```

不需要手动 `build`，也不要把 `dist/` 提交进仓库。

## 目录结构

```text
├── .github/workflows/deploy.yml   # 自动构建与部署
├── public/                        # 原样复制的静态资源（favicon 等）
├── src/
│   ├── content.config.ts          # 文章集合的字段校验
│   ├── content/blog/              # 全部文章，按第一个标签分子文件夹
│   ├── components/                # PostItem（文章列表项）等组件
│   ├── layouts/BaseLayout.astro   # 页面骨架、SEO、页头页脚
│   ├── pages/                     # 路由：首页/文章/归档/标签/关于/404/RSS
│   ├── styles/global.css          # 全站样式（含深色模式）
│   ├── consts.ts                  # 站点名、导航等常量
│   └── utils.ts                   # 日期、阅读时长等工具
└── astro.config.mjs               # site、sitemap 等配置
```

## 改站点信息

- 站点名、作者、描述、导航：`src/consts.ts`
- 域名：`astro.config.mjs` 里的 `site`（换域名时两处都要改）

## 首次部署要做的设置

仓库 **Settings → Pages → Source** 选择 **GitHub Actions**，之后每次推送都会自动发布。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发服务器 |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 预览构建产物 |
