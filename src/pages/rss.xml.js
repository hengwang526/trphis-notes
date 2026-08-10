import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isPublishedArticle, routeForEntry, sortByPublishedDate } from '../lib/site';

export async function GET(context) {
  const entries = (await getCollection('docs')).filter(isPublishedArticle).sort(sortByPublishedDate);
  return rss({
    title: 'Trphis的随想笔记',
    description: '记录持续学习、科学探索、编程实践与生活发现的个人知识花园。',
    site: context.site,
    trailingSlash: true,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: routeForEntry(entry),
      categories: entry.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  });
}
