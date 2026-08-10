import type { CollectionEntry } from 'astro:content';

export const categoryLabels = {
  mathematics: '数学',
  programming: '编程',
  biology: '生物研究',
  other: '其他分享',
} as const;

export type Category = keyof typeof categoryLabels;
export type DocsEntry = CollectionEntry<'docs'>;

/** Prefix an internal link with Astro's configured GitHub Pages base path. */
export function withBase(path = '/') {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${base}${cleanPath}` : base;
}

export function routeForEntry(entry: Pick<DocsEntry, 'id'>) {
  let slug = entry.id.replace(/\.(md|mdx)$/u, '');
  if (slug === 'index') slug = '';
  if (slug.endsWith('/index')) slug = slug.slice(0, -'/index'.length);
  return withBase(slug ? `${slug}/` : '/');
}

export function mediaUrl(source: string) {
  if (/^(?:https?:|data:|blob:)/u.test(source)) return source;
  return withBase(source);
}

export function isPublishedArticle(entry: DocsEntry) {
  return entry.data.kind === 'article' && !entry.data.draft;
}

export function sortByPublishedDate(a: DocsEntry, b: DocsEntry) {
  return (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);
}

export function sortByUpdatedDate(a: DocsEntry, b: DocsEntry) {
  const aTime = a.data.updated?.getTime() ?? a.data.date?.getTime() ?? 0;
  const bTime = b.data.updated?.getTime() ?? b.data.date?.getTime() ?? 0;
  return bTime - aTime;
}

export function formatDate(date?: Date) {
  if (!date) return '';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function relatedArticles(current: DocsEntry, entries: DocsEntry[], limit = 4) {
  const currentTags = new Set(current.data.tags);
  return entries
    .filter((entry) => isPublishedArticle(entry) && entry.id !== current.id)
    .map((entry) => {
      const commonTags = entry.data.tags.filter((tag) => currentTags.has(tag)).length;
      const sameCategory = entry.data.category === current.data.category ? 1 : 0;
      return { entry, score: commonTags * 10 + sameCategory };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || sortByPublishedDate(a.entry, b.entry))
    .slice(0, limit)
    .map(({ entry }) => entry);
}
