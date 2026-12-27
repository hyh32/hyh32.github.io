# Jokak 的小屋

一个用 Hugo 生成、部署在 [GitHub Pages](https://hyh32.github.io/) 的中文个人博客。首页可以点击小屋切换昼夜，文章支持分类、标签和站内搜索。

## 写文章

在 GitHub 仓库打开 `content/posts/`，选择 **Add file → Create new file**，输入文件名，例如 `my-first-note.md`。粘贴下面的内容，修改后提交到 `main` 即可自动部署。

```markdown
---
title: 我的第一篇笔记
date: 2026-12-27
category: 技术
tags: [学习, 编程]
description: 一句话介绍这篇文章。
cover: /images/desk.webp
---

在这里写正文。可以使用 Markdown 标题、列表和代码块。
```

`category` 用于首页分类筛选，`tags` 用于标签归档。封面可省略。修改或删除 `content/posts/` 中的示例文章即可替换首页内容。`content/about.md` 是关于页，站名、作者和简介在 `hugo.toml` 中设置。

## 更换封面

将图片上传到 `static/images/`，再把文章头部的 `cover` 改成对应路径，例如 `/images/my-cover.webp`。建议使用横向图片，约 840 × 500 像素。首页昼夜插画分别位于 `static/images/lakeside.webp` 和 `static/images/lakeside-night.webp`。

## 本地预览

在桌面项目目录里，使用本地的 Hugo 预览草稿。

```powershell
.\.local\hugo.exe server -D
```

首次从 GitHub 克隆仓库时，可安装 Hugo 0.173.1 并使用 `hugo server -D`。打开终端显示的本地地址。修改 Markdown 或样式后，预览会自动刷新。

## 自动部署

在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。推送到 `main` 或在 **Actions** 中手动运行工作流后，GitHub 会构建并发布站点。部署状态可以在 **Actions** 中查看。
