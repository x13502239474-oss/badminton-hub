import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bookmark,
  Clock,
  ExternalLink,
  Flame,
  Newspaper,
  Search,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AthleteProvider, RankingProvider, ScheduleProvider } from '../providers';
import type { NewsArticle, NewsCategory } from '../types/domain';

const CATEGORIES: ('ALL' | NewsCategory)[] = [
  'ALL',
  '赛事焦点',
  '比赛战报',
  '赛后报道',
  '赛前分析',
  '排名变化',
  '赛事公告',
  '球员动态',
  '装备资讯',
  '规则变化',
  '羽坛动态',
];

const PRIORITY_BADGE: Record<number, { label: string; cls: string }> = {
  1: { label: '核心顶级赛事', cls: 'bg-[#FF6B2C] text-white' },
  2: { label: 'Super 500/300', cls: 'bg-[#165DFF] text-white' },
  3: { label: '羽坛/排名动态', cls: 'bg-[#0B1736] text-white' },
  4: { label: '装备与行业', cls: 'bg-slate-600 text-white' },
};

const THEME_GRADIENT: Record<NewsArticle['accentTheme'], string> = {
  navy: 'from-[#0B1736] via-[#13295A] to-[#1D4ED8]',
  blue: 'from-[#0F2557] via-[#165DFF] to-[#0284C7]',
  orange: 'from-[#0B1736] via-[#1E293B] to-[#C2410C]',
  emerald: 'from-[#0B1736] via-[#0F3D3E] to-[#047857]',
};

export const NewsPage: React.FC = () => {
  const { allNews, userState, toggleNewsFavorite } = useApp();
  const tournaments = useMemo(() => ScheduleProvider.getTournaments(), []);
  const athletes = useMemo(() => AthleteProvider.getAllAthletes(), []);
  const msRankings = useMemo(() => RankingProvider.getRankings('MS'), []);
  const wsRankings = useMemo(() => RankingProvider.getRankings('WS'), []);

  const [category, setCategory] = useState<'ALL' | NewsCategory>('ALL');
  const [sortBy, setSortBy] = useState<'priority' | 'latest'>('priority');
  const [tournamentFilter, setTournamentFilter] = useState<string>('ALL');
  const [athleteFilter, setAthleteFilter] = useState<string>('ALL');
  const [keyword, setKeyword] = useState('');
  const [rankTab, setRankTab] = useState<'MS' | 'WS'>('MS');

  const filteredNews = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = allNews.filter((n) => {
      if (category !== 'ALL' && n.category !== category) return false;
      if (tournamentFilter !== 'ALL' && n.tournament_id !== tournamentFilter) return false;
      if (athleteFilter !== 'ALL' && !n.athlete_ids?.includes(athleteFilter)) return false;
      if (q) {
        const hay = `${n.title} ${n.summary} ${n.tags.join(' ')} ${n.source}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'latest') {
      return [...list].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
    return list;
  }, [allNews, category, tournamentFilter, athleteFilter, keyword, sortBy]);

  const leadStory = filteredNews[0];
  const restStories = filteredNews.slice(1);

  return (
    <div className="min-h-screen">
      {/* Sports Editorial Header */}
      <section className="bg-[#0B1736] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#60A5FA] mb-2">
                <Newspaper className="h-3.5 w-3.5" />
                <span>专注 BWF Super 300+、总决赛与世界羽坛重要动态 · 不区分国内外</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                羽毛球新闻中心
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
                按赛事级别、热度与发布时间统一编排，每一篇赛事报道均直接关联对应赛程、比分、运动员与装备数据。
              </p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="搜索赛事、球员或新闻关键词…"
                className="w-full rounded-xl bg-white/10 border border-white/15 pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#165DFF] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* Category Tag Bar + Secondary Filters */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === c
                    ? 'bg-[#165DFF] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {c === 'ALL' ? '全部头条' : c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setSortBy('priority')}
                className={`rounded-lg px-3 py-1 font-semibold ${
                  sortBy === 'priority' ? 'bg-[#0B1736] text-white' : 'text-slate-600'
                }`}
              >
                重要赛事优先
              </button>
              <button
                type="button"
                onClick={() => setSortBy('latest')}
                className={`rounded-lg px-3 py-1 font-semibold ${
                  sortBy === 'latest' ? 'bg-[#0B1736] text-white' : 'text-slate-600'
                }`}
              >
                最新发布
              </button>
            </div>

            <select
              value={tournamentFilter}
              onChange={(e) => setTournamentFilter(e.target.value)}
              aria-label="按赛事筛选新闻"
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-[#165DFF] focus:outline-none"
            >
              <option value="ALL">全部 Super 300+ 赛事</option>
              {tournaments.map((t) => (
                <option key={t.tournament_id} value={t.tournament_id}>
                  {t.nameZh}
                </option>
              ))}
            </select>

            <select
              value={athleteFilter}
              onChange={(e) => setAthleteFilter(e.target.value)}
              aria-label="按运动员筛选新闻"
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-[#165DFF] focus:outline-none"
            >
              <option value="ALL">全部重点运动员</option>
              {athletes.map((a) => (
                <option key={a.athlete_id} value={a.athlete_id}>
                  {a.flag} {a.nameZh}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Editorial 2-Column Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Lead Story + News Feed */}
          <div className="lg:col-span-8 min-w-0 space-y-5">
            {!leadStory ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <Newspaper className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                <p className="text-sm font-bold text-slate-700">当前筛选条件下暂无匹配新闻</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('ALL');
                    setTournamentFilter('ALL');
                    setAthleteFilter('ALL');
                    setKeyword('');
                  }}
                  className="mt-3 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
                >
                  重置筛选
                </button>
              </div>
            ) : (
              <>
                {/* Editorial Lead Hero Story */}
                <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <Link
                    to={`/news/${leadStory.news_id}`}
                    className={`block bg-[#0B1736] bg-gradient-to-br ${THEME_GRADIENT[leadStory.accentTheme]} p-5 sm:p-7 text-white relative overflow-hidden`}
                  >
                    <div className="pointer-events-none absolute inset-0 court-grid-bg opacity-80" />
                    <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          PRIORITY_BADGE[leadStory.priority]?.cls
                        }`}
                      >
                        {PRIORITY_BADGE[leadStory.priority]?.label}
                      </span>
                      <span className="rounded bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {leadStory.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-200 tabular-nums">
                        <Clock className="h-3 w-3" />
                        {leadStory.publishedAt.slice(0, 10)}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold leading-snug tracking-tight text-white">
                      {leadStory.title}
                    </h2>
                    {leadStory.subtitle && (
                      <p className="mt-2 text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                        {leadStory.subtitle}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
                      <span>来源：{leadStory.source}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#00D68F]">
                        阅读完整报道与关联赛程
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    </div>
                  </Link>
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 bg-white">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                      {leadStory.summary}
                    </p>
                    {leadStory.match_ids && leadStory.match_ids.length > 0 && (
                      <Link
                        to={`/match/${leadStory.match_ids[0]}`}
                        className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-[#165DFF] hover:bg-blue-100"
                      >
                        <Trophy className="h-3.5 w-3.5" />
                        <span>直达关联决赛比分</span>
                      </Link>
                    )}
                  </div>
                </article>

                {/* Editorial Feed List */}
                <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  {restStories.map((article) => {
                    const isFav = userState.favoriteNewsIds.includes(article.news_id);
                    const tour = article.tournament_id
                      ? ScheduleProvider.getTournamentById(article.tournament_id)
                      : undefined;
                    return (
                      <article
                        key={article.news_id}
                        className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1.5">
                              <span
                                className={`rounded px-1.5 py-0.5 font-bold ${
                                  PRIORITY_BADGE[article.priority]?.cls
                                }`}
                              >
                                {article.category}
                              </span>
                              {tour && (
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
                                  {tour.level}
                                </span>
                              )}
                              <span className="text-slate-500">{article.source}</span>
                              <span className="text-slate-400 tabular-nums">
                                · {article.publishedAt.slice(0, 10)}
                              </span>
                            </div>
                            <Link to={`/news/${article.news_id}`} className="group block">
                              <h3 className="text-base font-bold text-[#0B1736] group-hover:text-[#165DFF] transition-colors leading-snug">
                                {article.title}
                              </h3>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                                {article.summary}
                              </p>
                            </Link>
                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {article.tags.slice(0, 4).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {article.match_ids && article.match_ids.length > 0 && (
                                <Link
                                  to={`/match/${article.match_ids[0]}`}
                                  className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#165DFF] hover:bg-blue-100"
                                >
                                  关联赛程 ({article.match_ids.length})
                                </Link>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleNewsFavorite(article.news_id)}
                            className={`shrink-0 rounded-lg p-2 border transition-colors ${
                              isFav
                                ? 'border-orange-200 bg-orange-50 text-[#FF6B2C]'
                                : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700'
                            }`}
                            aria-label="收藏新闻"
                          >
                            <Bookmark className="h-4 w-4" fill={isFav ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Right 4 Columns: World Rankings Widget + Official Channels */}
          <aside className="lg:col-span-4 min-w-0 space-y-4">
            {/* BWF World Rankings Snapshot */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-[#FF6B2C]" />
                  BWF 世界排名焦点
                </h3>
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setRankTab('MS')}
                    className={`rounded-md px-2 py-0.5 font-bold ${
                      rankTab === 'MS' ? 'bg-[#0B1736] text-white' : 'text-slate-600'
                    }`}
                  >
                    男单
                  </button>
                  <button
                    type="button"
                    onClick={() => setRankTab('WS')}
                    className={`rounded-md px-2 py-0.5 font-bold ${
                      rankTab === 'WS' ? 'bg-[#0B1736] text-white' : 'text-slate-600'
                    }`}
                  >
                    女单
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {(rankTab === 'MS' ? msRankings : wsRankings).map((entry) => (
                  <div
                    key={`${entry.discipline}-${entry.rank}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                          entry.rank === 1
                            ? 'bg-[#FF6B2C] text-white'
                            : entry.rank <= 3
                            ? 'bg-[#0B1736] text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {entry.rank}
                      </span>
                      <span className="text-base leading-none">{entry.flag}</span>
                      <div className="min-w-0">
                        <div className="font-bold text-[#0B1736] truncate">{entry.displayNameZh}</div>
                        <div className="text-[10px] text-slate-400 truncate">{entry.displayNameEn}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {entry.association}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>核实自 2026年第51周 BWF 排名</span>
                <a
                  href="https://bwfbadminton.com/rankings/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-[#165DFF] hover:underline"
                >
                  官方全榜 <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Official News Sources Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#0B1736]">权威羽坛信息源直达</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                遵守版权规范：外部新闻仅呈现经核实摘要与来源链接，点击可直达官方原文页面。
              </p>
              <div className="space-y-2 text-xs">
                {[
                  { name: 'BWF World Tour 官网新闻', url: 'https://bwfworldtour.bwfbadminton.com/news/' },
                  { name: 'BWF 世界羽联官网', url: 'https://bwfbadminton.com/news/' },
                  { name: '中羽在线资讯参考', url: 'https://www.badmintoncn.com/' },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 font-semibold text-slate-700 hover:border-[#165DFF]/40 hover:text-[#165DFF]"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
