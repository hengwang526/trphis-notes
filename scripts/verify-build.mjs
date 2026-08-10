import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const output = new URL('../dist/', import.meta.url);
const requiredFiles = [
  'index.html',
  '404.html',
  'mathematics/index.html',
  'mathematics/calculus-gradient/index.html',
  'programming/reproducible-experiments/index.html',
  'biology/plant-observation/index.html',
  'other/multimedia-note/index.html',
  'about/index.html',
  'tags/index.html',
  'rss.xml',
  'robots.txt',
  'sitemap-index.xml',
  'pagefind/pagefind.js',
];

const failures = [];
for (const file of requiredFiles) {
  try {
    await access(new URL(file, output));
  } catch {
    failures.push(`缺少构建产物：${file}`);
  }
}

const htmlFiles = await collectHtml(new URL('.', output));
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('<html lang="zh-CN"')) failures.push(`页面未声明中文语言：${file}`);
  if (html.includes('href="/undefined')) failures.push(`页面含无效链接：${file}`);
  if (html.includes('src="/undefined')) failures.push(`页面含无效资源：${file}`);
}

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`构建验证通过：${htmlFiles.length} 个 HTML 页面，关键路由、RSS、Sitemap 与 Pagefind 均已生成。`);

async function collectHtml(directoryUrl) {
  const directoryPath = directoryUrl.pathname.startsWith('/') && process.platform === 'win32'
    ? decodeURIComponent(directoryUrl.pathname.slice(1))
    : decodeURIComponent(directoryUrl.pathname);
  const entries = await readdir(directoryPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = join(directoryPath, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtml(new URL(`${entry.name}/`, directoryUrl)));
    else if (entry.name.endsWith('.html')) files.push(target);
  }
  return files;
}
