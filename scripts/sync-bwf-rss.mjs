/**
 * BWF 官方公开 RSS 同步脚本（构建期 / GitHub Actions 定时运行）
 * 仅拉取 BWF 官方公开提供的 RSS Feed，不绕过任何权限、不抓取非公开接口。
 * 数据来源：
 *   1. https://bwfworldtour.bwfbadminton.com/feed/
 *   2. https://bwfbadminton.com/feed/
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const FEEDS = [
  {
    source: 'BWF World Tour 官网 RSS',
    url: 'https://bwfworldtour.bwfbadminton.com/feed/',
    tierHint: 'World Tour',
  },
  {
    source: 'BWF 世界羽联官网 RSS',
    url: 'https://bwfbadminton.com/feed/',
    tierHint: 'BWF Official',
  },
];

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? decodeEntities(match[1]) : '';
}

function extractCategories(block) {
  const matches = [...block.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)];
  return matches.map((m) => decodeEntities(m[1])).filter(Boolean);
}

function inferPriority(title, categories) {
  const text = `${title} ${categories.join(' ')}`.toLowerCase();
  if (/finals|super 1000|all england|malaysia open|indonesia open|china open|world championships|olympic|thomas|uber|sudirman/.test(text)) {
    return 1;
  }
  if (/super 750|india open|singapore open|japan open|denmark open|french open|china masters/.test(text)) {
    return 1;
  }
  if (/super 500|super 300|masters|open/.test(text)) {
    return 2;
  }
  if (/ranking|world tour|bwf|schedule|rules|calendar/.test(text)) {
    return 3;
  }
  return 4;
}

function inferNewsCategory(title, categories) {
  const text = `${title} ${categories.join(' ')}`.toLowerCase();
  if (/ranking/.test(text)) return '排名变化';
  if (/rule|calendar|statement|announcement|host/.test(text)) return '赛事公告';
  if (/preview|draw|seed|return|injury/.test(text)) return '赛前分析';
  if (/final|crown|champion|win|defeat|triumph|title|beats|clinch/.test(text)) return '比赛战报';
  if (/interview|react|says|reflects/.test(text)) return '赛后报道';
  return '赛事焦点';
}

async function fetchFeed(feed) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'BadmintonHub-RSS-Sync/1.0 (+https://github.com)' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const xml = await res.text();
    const itemBlocks = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 15);
    return itemBlocks.map((m, idx) => {
      const block = m[1];
      const title = extractTag(block, 'title');
      const link = extractTag(block, 'link');
      const pubDateRaw = extractTag(block, 'pubDate');
      const description = extractTag(block, 'description');
      const categories = extractCategories(block);
      const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
      const isoDate = Number.isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      return {
        news_id: `bwf-rss-${Buffer.from(link || `${feed.source}-${idx}`).toString('base64url').slice(0, 14)}`,
        title,
        summary: description.slice(0, 220) + (description.length > 220 ? '…' : ''),
        source: feed.source,
        sourceUrl: link,
        publishedAt: isoDate,
        category: inferNewsCategory(title, categories),
        priority: inferPriority(title, categories),
        tags: categories.slice(0, 4),
        freshness: 'scheduled',
        isOfficialRss: true,
      };
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const outPath = path.resolve(process.cwd(), 'public', 'data', 'bwf-rss.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });

  const allItems = [];
  const statuses = [];

  for (const feed of FEEDS) {
    try {
      const items = await fetchFeed(feed);
      allItems.push(...items);
      statuses.push({ source: feed.source, url: feed.url, status: 'ok', count: items.length });
    } catch (err) {
      statuses.push({
        source: feed.source,
        url: feed.url,
        status: 'error',
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // 按原文链接去重并按重要度+时间排序
  const deduped = [];
  const seen = new Set();
  for (const item of allItems) {
    if (!item.title || !item.sourceUrl || seen.has(item.sourceUrl)) continue;
    seen.add(item.sourceUrl);
    deduped.push(item);
  }

  deduped.sort((a, b) => {
    const timeDiff = new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    if (Math.abs(timeDiff) > 1000 * 60 * 60 * 48) return timeDiff;
    return a.priority - b.priority;
  });

  if (deduped.length === 0) {
    console.warn('[sync-bwf-rss] 未能拉取到新条目，保留已有缓存文件（如有）。');
    try {
      await fs.access(outPath);
      return;
    } catch {
      // 首次无文件时写入空状态元数据
    }
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    freshness: 'scheduled',
    note: '由官方 BWF 公开 RSS 自动同步，仅保留标题、摘要、发布时间与原文链接，不全文转载。',
    feeds: statuses,
    items: deduped.slice(0, 24),
  };

  await fs.writeFile(outPath, JSON.stringify(payload, null, 2), 'utf-8');
  console.log(`[sync-bwf-rss] 同步完成：共 ${payload.items.length} 条，写入 ${outPath}`);
}

main().catch((err) => {
  console.error('[sync-bwf-rss] 运行异常:', err);
  process.exit(0); // 不阻塞构建
});
