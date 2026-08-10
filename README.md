# Trphis的随想笔记

一个基于 Astro、Starlight、MDX、Tailwind CSS 和 Pagefind 的个人数字花园。网站以静态文件发布到 GitHub Pages，适合长期保存数学、编程、生物研究和其他分享内容。

## 你能得到什么

- Markdown/MDX 文章和类型安全的 frontmatter
- 自动生成的栏目侧栏和文章目录
- 中文标题与正文全文搜索
- 跟随系统、浅色和深色三种主题模式
- KaTeX 数学公式、代码高亮和 Mermaid 图表
- 图片、画廊、音频、本地视频、YouTube 和 Bilibili 组件
- 标签、相关文章、RSS、Sitemap、SEO 与自动部署
- GitHub Pages 项目子路径自动适配

## 1. 准备本地环境

如果只通过 GitHub 网页添加 Markdown，可以不在电脑上安装开发工具；GitHub Actions 会负责构建。

需要本地预览时：

1. 安装 [Node.js 24 LTS](https://nodejs.org/) 或项目当前支持的更新 LTS 版本。
2. 打开终端，运行：

   ```bash
   corepack enable
   corepack prepare pnpm@11.16.0 --activate
   ```

3. 在项目目录安装依赖并启动：

   ```bash
   pnpm install
   pnpm dev
   ```

4. 浏览器打开终端显示的本地地址，通常是 `http://localhost:4321/`。

全文搜索索引只在生产构建后生成。测试搜索请运行：

```bash
pnpm build
pnpm preview
```

## 2. 添加一篇文章

最简单的方法是复制 `templates/article.mdx`，放到对应栏目：

```text
src/content/docs/
├── mathematics/
├── programming/
├── biology/
└── other/
```

例如：

```text
src/content/docs/mathematics/linear-algebra/eigenvalues.mdx
```

它会生成：

```text
/mathematics/linear-algebra/eigenvalues/
```

普通文章 frontmatter：

```yaml
---
title: 特征值与特征向量
description: 从线性变换的方向理解特征值与特征向量。
date: 2026-08-09
updated: 2026-08-10
category: mathematics
tags: [线性代数, 特征值]
cover: ./cover.png
featured: false
draft: false
sidebar:
  order: 10
---
```

字段说明：

| 字段 | 必填 | 作用 |
| --- | --- | --- |
| `title` | 是 | 页面标题、搜索结果标题和 SEO 标题 |
| `description` | 是 | 首页摘要、搜索摘要与 SEO 描述 |
| `date` | 是 | 首次发布日期 |
| `updated` | 否 | 最近实质更新日期 |
| `category` | 是 | `mathematics`、`programming`、`biology` 或 `other` |
| `tags` | 否 | 标签数组，用于标签页和相关文章 |
| `cover` | 否 | 封面图片路径 |
| `featured` | 否 | 设为 `true` 后出现在首页精选区域 |
| `draft` | 否 | 草稿不会进入首页、标签、RSS 和相关文章；直接路由仍用于预览 |
| `sidebar.order` | 否 | 数字越小，在同一目录中越靠前 |

普通内容使用 `.md` 即可；需要导入多媒体组件时使用 `.mdx`。

## 3. 数学、代码与 Mermaid

行内公式：

```markdown
$E = mc^2$
```

块级公式：

```markdown
$$
\nabla f(x, y) = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)
$$
```

代码块：

````markdown
```python title="example.py" {2}
value = 42
print(value)
```
````

Mermaid：

````markdown
```mermaid
flowchart LR
  A[问题] --> B[实验]
  B --> C[结论]
```
````

Mermaid 只在含图表的页面加载，并会随浅色/深色主题重新渲染。

## 4. 图片与多媒体

### 普通图片

推荐把图片放在文章旁边并使用相对路径：

```markdown
![叶片形态照片](./images/leaf-01.jpg)
```

需要图注时，在 MDX 顶部导入组件：

```mdx
import Figure from '../../../components/media/Figure.astro';

<Figure
  src="/media/example.jpg"
  alt="必须填写的图片替代文字"
  caption="图片说明"
  credit="图片来源"
/>
```

可用媒体组件：

- `Figure`：`src`、`alt`、可选 `caption` 和 `credit`
- `Gallery`：`images` 数组、可选 `columns={2|3|4}` 和 `label`
- `AudioPlayer`：`src`、`title`、可选 `caption`
- `LocalVideo`：`src`、可选 `poster`、`caption` 和字幕 `tracks`
- `YouTube`：视频 `id` 和 `title`
- `Bilibili`：`bvid`、可选 `page` 和 `title`

体积较小的 MP3、MP4、WebM、字幕和封面可放在 `public/media/`，引用时写 `/media/文件名`。大视频请使用 YouTube、Bilibili 或其他视频平台。

不要把大文件加入 Git 历史，也不要为 GitHub Pages 使用 Git LFS。

## 5. 修改导航和样式

- 站点标题、栏目侧栏、SEO 描述和组件覆盖：`astro.config.mjs`
- 颜色、字体、阅读宽度、首页 Hero：`src/styles/global.css`
- 顶部导航：`src/components/shared/SiteHeader.astro`
- 首页栏目卡：`src/components/home/CategoryGrid.astro`
- 首页内容数量：`src/components/home/ContentShowcase.astro`

主要颜色通过 CSS 变量控制。修改时请同时检查浅色与深色主题的文字对比度。

## 6. 本地检查

```bash
pnpm check
pnpm build
pnpm preview
```

`pnpm build` 会自动检查：

- 内容 frontmatter 和 TypeScript 类型
- 关键栏目和文章路由
- RSS、Sitemap、robots.txt
- Pagefind 搜索文件
- 页面中文语言声明和明显的无效资源链接

## 7. 部署到 GitHub Pages

### 创建仓库

1. 在 GitHub 创建一个公开仓库，例如 `trphis-notes`。
2. 在本地项目目录运行：

   ```bash
   git init -b main
   git add .
   git commit -m "Initial digital garden"
   git remote add origin https://github.com/YOUR_USERNAME/trphis-notes.git
   git push -u origin main
   ```

3. 打开 GitHub 仓库的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。

以后更新只需要：

```bash
git add .
git commit -m "Add new note"
git push
```

工作流会从 `GITHUB_REPOSITORY` 自动推导站点地址和 `/仓库名/` 基础路径，不需要手工修改链接。

### 自定义域名

自定义域名时：

1. 在 `public/CNAME` 中写入域名。
2. 在 GitHub 仓库变量中设置 `SITE_URL=https://notes.example.com` 和 `BASE_PATH=/`，或直接在工作流中传入同名环境变量。
3. 按 GitHub Pages 提示配置 DNS。

## 8. 长期维护建议

- 每篇文章只解决一个相对清晰的问题。
- 大幅修改文章时更新 `updated`。
- 每季度运行一次 `pnpm outdated`，分批升级依赖并重新构建。
- 不要手工编辑 `dist/`；它是构建产物。
- 外部视频和音频应保留文字摘要，避免链接失效后损失核心信息。
- 仓库尽量保持在 1 GB 以下，单个媒体文件建议远低于 GitHub 的 100 MiB 硬限制。

## 常见问题

### 本地搜索框没有结果

Pagefind 在生产构建后才创建索引。先运行 `pnpm build`，再运行 `pnpm preview`。

### GitHub Pages 上样式或图片路径不正确

不要在组件里手工拼接仓库名。内部组件应使用 `src/lib/site.ts` 中的 `withBase()` 或 `mediaUrl()`；文章普通链接优先使用相对路径。

### 构建提示文章缺少字段

普通文章必须填写 `description`、`date` 和 `category`。栏目首页需使用 `kind: landing`，普通静态页使用 `kind: page`。

### 大视频无法推送

移除大文件并改用视频平台嵌入。如果文件已经进入 Git 历史，需要在继续推送前清理历史，而不只是删除工作区文件。
