/**
 * 羽球学院 Badminton Hub — 10 大独立数据适配器层
 * 设计原则：
 * 1. 所有前端页面只通过 Provider 获取数据，未来切换至官方授权 API / 后端代理时无需重写 UI。
 * 2. 严格区分真实实时数据、定时同步数据、历史核实数据与人工维护数据，绝不伪造实时比分或新闻。
 */
import { ATHLETES, WORLD_RANKINGS } from '../data/athletes';
import { EQUIPMENT_ITEMS } from '../data/equipment';
import { MATCHES } from '../data/matches';
import { NEWS_ARTICLES } from '../data/news';
import { TOURNAMENTS } from '../data/tournaments';
import { VIDEO_RESOURCES } from '../data/videos';
import type { Athlete, Discipline, EquipmentCategory, EquipmentItem, LiveTextEvent, Match, NewsArticle, NewsCategory, Tournament, VideoResource, WorldRankingEntry } from '../types/domain';

export interface ProviderAuditRecord {
  provider: string;
  targetSource: string;
  status: 'active_verified' | 'blocked_no_public_api' | 'fallback_manual';
  reason: string;
  fallbackStrategy: string;
  checkedAt: string;
}

export const DATA_SOURCE_AUDIT: ProviderAuditRecord[] = [
  {
    provider: 'EquipmentProvider / RankingProvider / NewsProvider',
    targetSource: '中羽在线 (https://www.badmintoncn.com/)',
    status: 'blocked_no_public_api',
    reason:
      '实地核查确认：中羽在线未向公众提供 OpenAPI 或开发者文档，且 https://www.badmintoncn.com/robots.txt 明确对所有客户端 Disallow /api/、/cbo_mobile/、/cbo_client/、/wechat/。遵守合规原则，不绕过权限、不做未授权爬虫。',
    fallbackStrategy:
      '使用品牌官网公开核实参数维护本地结构化装备库，并为每款产品提供合法的中羽在线外部查询入口；未来获官方合作授权后可直接替换 EquipmentProvider。',
    checkedAt: '2026-12-16',
  },
  {
    provider: 'NewsProvider',
    targetSource: 'BWF 官方网站 RSS (bwfworldtour.bwfbadminton.com/feed/)',
    status: 'fallback_manual',
    reason:
      '实地核查确认：BWF 默认 WordPress RSS 返回 HTTP 200 但无 CORS 响应头且当前通道内容为空（lastBuildDate 停留在 2023-06-19），/news/feed/ 返回 HTTP 403。',
    fallbackStrategy:
      '保留 GitHub Actions 定时同步脚本（scripts/sync-bwf-rss.mjs，支持接入任意合规授权 RSS/JSON 源），首版结合人工核实的 2026 Super 300+ / 总决赛官方赛果与报道摘要运行，并提供用户本地 JSON 导入维护能力。',
    checkedAt: '2026-12-16',
  },
  {
    provider: 'LiveScoreProvider / LiveTextProvider',
    targetSource: 'BWF 官方实时比分与逐球技术统计接口',
    status: 'blocked_no_public_api',
    reason:
      'BWF 实时逐球比分与高阶技术统计由 Sportradar 等商业体育数据商授权分发，无免费公开免鉴权 REST API，且纯前端 GitHub Pages 不允许内置私有 API Key。',
    fallbackStrategy:
      '已完赛顶级赛事严格展示官方核实每局比分与基于比分推算的客观统计图表（绝不编造杀球/失误细项）；未来赛事显示「即将开始/暂无实时数据」并直达 BWF Match Centre；支持用户在个人中心手动导入比赛 JSON 扩展。',
    checkedAt: '2026-12-16',
  },
  {
    provider: 'ProductPriceProvider',
    targetSource: '京东 / 天猫 / 淘宝实时商品价格 API',
    status: 'blocked_no_public_api',
    reason: '电商开放平台实时价格接口需要企业认证与服务端签名密钥，纯前端静态站严禁暴露密钥。',
    fallbackStrategy:
      '展示标明更新日期的「市场参考价区间」，并提供真实有效的京东、天猫、品牌官网检索与直达链接，不虚构实时现货状态。',
    checkedAt: '2026-12-16',
  },
  {
    provider: 'VideoProvider',
    targetSource: '国内免梯直连视频源（Bilibili 站内播放 / 央视频正版直播）',
    status: 'active_verified',
    reason: '全部比赛回放与教学视频均采用国内免梯直连可播的公开 Bilibili 视频源（不收录任何需梯子访问的 YouTube 视频），并接入央视频正规赛事直播入口。',
    fallbackStrategy: '所有视频支持站内高清直接播放，无需跳转站外或使用代理工具。',
    checkedAt: '2026-12-17',
  },
];

// 1. ScheduleProvider
export const ScheduleProvider = {
  getTournaments(filters?: { level?: string; status?: Tournament['status'] }): Tournament[] {
    return TOURNAMENTS.filter((t) => {
      if (filters?.level && filters.level !== 'ALL' && t.level !== filters.level) return false;
      if (filters?.status && t.status !== filters.status) return false;
      return true;
    }).sort((a, b) => b.startDate.localeCompare(a.startDate));
  },

  getTournamentById(id: string): Tournament | undefined {
    return TOURNAMENTS.find((t) => t.tournament_id === id);
  },
};

// 2. MatchProvider（赛程、比分、图文直播、统计、赛后新闻共享同一数据源）
export const MatchProvider = {
  getAllMatches(customMatches: Match[] = []): Match[] {
    const map = new Map<string, Match>();
    for (const m of MATCHES) map.set(m.match_id, m);
    for (const m of customMatches) map.set(m.match_id, m);
    return [...map.values()].sort((a, b) => {
      // 进行中 > 即将开始 > 已结束（按日期倒序）
      const order: Record<string, number> = { live: 0, upcoming: 1, no_live_data: 2, finished: 3, retired: 4, walkover: 5 };
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      return b.date.localeCompare(a.date);
    });
  },

  getMatchById(matchId: string, customMatches: Match[] = []): Match | undefined {
    return this.getAllMatches(customMatches).find((m) => m.match_id === matchId);
  },

  getMatchesByTournament(tournamentId: string, customMatches: Match[] = []): Match[] {
    return this.getAllMatches(customMatches).filter((m) => m.tournament_id === tournamentId);
  },

  getMatchesByAthlete(athleteId: string, customMatches: Match[] = []): Match[] {
    return this.getAllMatches(customMatches).filter(
      (m) =>
        m.sideA.athlete_ids.includes(athleteId) || m.sideB.athlete_ids.includes(athleteId)
    );
  },
};

// 3. LiveScoreProvider
export const LiveScoreProvider = {
  getLiveStatus(match: Match): {
    isRealtimeConnected: boolean;
    statusLabel: string;
    message: string;
  } {
    if (match.status === 'live') {
      return {
        isRealtimeConnected: match.provenance.freshness === 'realtime',
        statusLabel: '正在进行',
        message: '来自已导入或授权实时数据流。',
      };
    }
    if (match.status === 'finished') {
      return {
        isRealtimeConnected: false,
        statusLabel: '已结束（历史核实赛果）',
        message: '本场已完赛，展示官方核实最终比分。',
      };
    }
    return {
      isRealtimeConnected: false,
      statusLabel: match.status === 'upcoming' ? '未开始' : '暂无实时数据',
      message: '当前无免费公开实时比分接口，开赛时请通过 BWF Match Centre 或官方直播查看实时分数。',
    };
  },
};

// 4. LiveTextProvider
export const LiveTextProvider = {
  getLiveText(match: Match): {
    mode: Match['liveTextMode'];
    events: LiveTextEvent[];
    disclaimer: string;
  } {
    if (match.liveTextMode === 'official_live' && match.liveText.length > 0) {
      return {
        mode: 'official_live',
        events: match.liveText,
        disclaimer: `数据来源：${match.provenance.source}（更新于 ${match.provenance.updatedAt}）`,
      };
    }
    if (match.liveTextMode === 'verified_recap' && match.liveText.length > 0) {
      return {
        mode: 'verified_recap',
        events: match.liveText,
        disclaimer:
          '声明：当前为基于官方完赛比分整理的关键局点与赛果复盘节点（非逐球实时解说），不编造未核实的单分回合过程。',
      };
    }
    return {
      mode: 'unavailable',
      events: [],
      disclaimer:
        '当前第三方数据源暂未提供本场实时文字直播，请通过官方赛果中心或站内视频回放追踪赛况。',
    };
  },
};

// 5. NewsProvider
export const NewsProvider = {
  async loadSyncedRss(): Promise<NewsArticle[]> {
    try {
      const res = await fetch('./data/bwf-rss.json');
      if (!res.ok) return [];
      const payload = await res.json();
      if (!Array.isArray(payload.items)) return [];
      return payload.items.map((item: Record<string, unknown>) => ({
        news_id: String(item.news_id || ''),
        title: String(item.title || ''),
        summary: String(item.summary || ''),
        contentParagraphs: [String(item.summary || '')],
        isSummaryOnly: true,
        category: (item.category as NewsCategory) || '赛事焦点',
        priority: ([1, 2, 3, 4].includes(Number(item.priority)) ? Number(item.priority) : 2) as 1 | 2 | 3 | 4,
        publishedAt: String(item.publishedAt || new Date().toISOString()),
        source: String(item.source || 'BWF 官方 RSS'),
        sourceUrl: String(item.sourceUrl || 'https://bwfworldtour.bwfbadminton.com/'),
        accentTheme: 'blue' as const,
        tags: Array.isArray(item.tags) ? (item.tags as string[]) : ['BWF'],
        provenance: {
          source: String(item.source || 'BWF 官方 RSS'),
          sourceUrl: String(item.sourceUrl || ''),
          updatedAt: String(payload.syncedAt || ''),
          freshness: 'scheduled' as const,
        },
      }));
    } catch {
      return [];
    }
  },

  getAllNews(extraNews: NewsArticle[] = []): NewsArticle[] {
    const map = new Map<string, NewsArticle>();
    for (const n of NEWS_ARTICLES) map.set(n.news_id, n);
    for (const n of extraNews) map.set(n.news_id, n);
    return [...map.values()].sort((a, b) => {
      // 优先按重要等级与发布时间综合排序（Super 1000/750/总决赛优先）
      const timeA = new Date(a.publishedAt).getTime();
      const timeB = new Date(b.publishedAt).getTime();
      const priorityWeightA = (5 - a.priority) * 1000 * 60 * 60 * 24 * 12;
      const priorityWeightB = (5 - b.priority) * 1000 * 60 * 60 * 24 * 12;
      return timeB + priorityWeightB - (timeA + priorityWeightA);
    });
  },

  getNewsById(newsId: string, extraNews: NewsArticle[] = []): NewsArticle | undefined {
    return this.getAllNews(extraNews).find((n) => n.news_id === newsId);
  },

  getNewsByMatch(matchId: string, extraNews: NewsArticle[] = []): NewsArticle[] {
    return this.getAllNews(extraNews).filter((n) => n.match_ids?.includes(matchId));
  },

  getNewsByTournament(tournamentId: string, extraNews: NewsArticle[] = []): NewsArticle[] {
    return this.getAllNews(extraNews).filter((n) => n.tournament_id === tournamentId);
  },
};

// 6. AthleteProvider
export const AthleteProvider = {
  getAllAthletes(): Athlete[] {
    return ATHLETES;
  },
  getAthleteById(id: string): Athlete | undefined {
    return ATHLETES.find((a) => a.athlete_id === id);
  },
};

// 7. RankingProvider
export const RankingProvider = {
  getRankings(discipline?: Discipline): WorldRankingEntry[] {
    if (!discipline) return WORLD_RANKINGS;
    return WORLD_RANKINGS.filter((r) => r.discipline === discipline);
  },
};

// 8. EquipmentProvider
export const EquipmentProvider = {
  getAllEquipment(category?: EquipmentCategory | 'all'): EquipmentItem[] {
    if (!category || category === 'all') return EQUIPMENT_ITEMS;
    return EQUIPMENT_ITEMS.filter((e) => e.category === category);
  },
  getEquipmentById(id: string): EquipmentItem | undefined {
    return EQUIPMENT_ITEMS.find((e) => e.equipment_id === id);
  },
};

// 9. ProductPriceProvider
export const ProductPriceProvider = {
  formatPriceRange(item: EquipmentItem): {
    display: string;
    isRealtime: boolean;
    updatedAt: string;
    note: string;
  } {
    return {
      display: `¥${item.referencePriceMin} - ¥${item.referencePriceMax}`,
      isRealtime: false,
      updatedAt: item.priceUpdatedAt,
      note: item.priceNote,
    };
  },
};

// 10. VideoProvider
export const VideoProvider = {
  getAllVideos(): VideoResource[] {
    return VIDEO_RESOURCES;
  },
  getVideosByMatch(match: Match): VideoResource[] {
    return VIDEO_RESOURCES.filter(
      (v) =>
        match.video_ids.includes(v.video_id) ||
        v.match_id === match.match_id ||
        (v.tournament_id && v.tournament_id === match.tournament_id)
    );
  },
};
