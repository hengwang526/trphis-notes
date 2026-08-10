import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import rehypeMermaid from './src/plugins/rehype-mermaid.mjs';

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner = '', repo = ''] = repository.split('/');
const isUserSite = repo !== '' && repo === `${owner}.github.io`;
const site = process.env.SITE_URL?.trim() || (owner ? `https://${owner}.github.io` : 'https://example.com');
const base = process.env.BASE_PATH?.trim() || (repo && !isUserSite ? `/${repo}` : '/');

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: {
    // Astro 6's processor handles `.md`; MDX currently still consumes these
    // compatibility arrays, so keep both until the MDX integration migrates.
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeMermaid],
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeMermaid],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    starlight({
      title: 'Trphis的随想笔记',
      description: '记录持续学习、科学探索、编程实践与生活发现的个人知识花园。',
      favicon: '/icons/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      disable404Route: true,
      lastUpdated: true,
      pagefind: true,
      expressiveCode: {
        themes: ['github-light', 'github-dark'],
        styleOverrides: {
          borderRadius: '0.75rem',
        },
      },
      customCss: ['./src/styles/global.css'],
      components: {
        Header: './src/components/shared/SiteHeader.astro',
        Footer: './src/components/shared/SiteFooter.astro',
        PageTitle: './src/components/shared/ArticleTitle.astro',
      },
      sidebar: [
        { label: '首页', link: '/' },
        {
          label: '数学',
          collapsed: true,
          items: [{ autogenerate: { directory: 'mathematics', collapsed: true } }],
        },
        {
          label: '编程',
          collapsed: true,
          items: [{ autogenerate: { directory: 'programming', collapsed: true } }],
        },
        {
          label: '生物研究',
          collapsed: true,
          items: [{ autogenerate: { directory: 'biology', collapsed: true } }],
        },
        {
          label: '其他分享',
          collapsed: true,
          items: [{ autogenerate: { directory: 'other', collapsed: true } }],
        },
        { label: '关于', link: '/about/' },
      ],
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#071b2b' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'Trphis的随想笔记' },
        },
      ],
    }),
  ],
});
