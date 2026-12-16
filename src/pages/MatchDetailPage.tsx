import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bookmark,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Info,
  Newspaper,
  Radio,
  Trophy,
  Tv,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MatchCard } from '../components/MatchCard';
import { ProvenanceBadge } from '../components/ProvenanceBadge';
import { useApp } from '../context/AppContext';
import {
  AthleteProvider,
  LiveScoreProvider,
  LiveTextProvider,
  MatchProvider,
  NewsProvider,
  ScheduleProvider,
  VideoProvider,
} from '../providers';
import { DISCIPLINE_LABELS, MATCH_STATUS_LABELS } from '../types/domain';

type DetailTab = 'overview' | 'live' | 'stats' | 'news' | 'watch';

export const MatchDetailPage: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    allMatches,
    allNews,
    userState,
    toggleMatchFavorite,
    recordRecentView,
  } = useApp();

  const match = useMemo(
    () => (matchId ? MatchProvider.getMatchById(matchId, userState.customMatches) : undefined),
    [matchId, userState.customMatches]
  );

  const activeTab = (searchParams.get('tab') as DetailTab) || 'overview';
  const setTab = (tab: DetailTab) => setSearchParams({ tab }, { replace: true });

  useEffect(() => {
    if (match) {
      recordRecentView(
        'match',
        match.match_id,
        `${match.sideA.displayNameZh} vs ${match.sideB.displayNameZh}`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match?.match_id]);

  if (!match) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-[#0B1736]">未找到对应比赛记录</h1>
        <p className="mt-2 text-xs text-slate-500">该比赛 ID 不存在或已被移除。</p>
        <Link
          to="/schedule"
          className="mt-4 inline-flex items-center gap-1 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
        >
          返回赛程中心
        </Link>
      </div>
    );
  }

  const tournament = ScheduleProvider.getTournamentById(match.tournament_id);
  const liveScoreInfo = LiveScoreProvider.getLiveStatus(match);
  const liveTextData = LiveTextProvider.getLiveText(match);
  const relatedNews = NewsProvider.getNewsByMatch(match.match_id, allNews);
  const relatedVideos = VideoProvider.getVideosByMatch(match);
  const relatedMatches = allMatches
    .filter((m) => m.match_id !== match.match_id && m.tournament_id === match.tournament_id)
    .slice(0, 3);
  const isFav = userState.favoriteMatchIds.includes(match.match_id);

  const sideAAthletes = match.sideA.athlete_ids
    .map((id) => AthleteProvider.getAthleteById(id))
    .filter(Boolean);
  const sideBAthletes = match.sideB.athlete_ids
    .map((id) => AthleteProvider.getAthleteById(id))
    .filter(Boolean);

  const gameChartData = match.scores.map((g) => ({
    name: `第${g.game}局`,
    [match.sideA.displayNameZh]: g.scoreA,
    [match.sideB.displayNameZh]: g.scoreB,
  }));

  const tabs: { id: DetailTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: '赛况概览', icon: FileText },
    { id: 'live', label: '图文直播', icon: Radio, badge: liveTextData.events.length || undefined },
    { id: 'stats', label: '技术统计', icon: BarChart3 },
    { id: 'news', label: '赛后报道', icon: Newspaper, badge: relatedNews.length || undefined },
    { id: 'watch', label: '视频观看', icon: Tv, badge: relatedVideos.length || undefined },
  ];

  return (
    <div className="min-h-screen">
      {/* Broadcast Scoreboard Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4 pb-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/15 px-2.5 py-1.5 text-xs font-medium text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>返回</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleMatchFavorite(match.match_id)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isFav
                    ? 'bg-[#FF6B2C] text-white'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
                <span>{isFav ? '已收藏' : '收藏比赛'}</span>
              </button>
              <a
                href={match.officialMatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-[#165DFF] hover:bg-[#0E4AD8] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <span>BWF 官方页</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Tournament & Status Strip */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-4">
            {tournament && (
              <span className="rounded bg-[#FF6B2C] px-2 py-0.5 text-[11px] font-bold text-white">
                {tournament.level}
              </span>
            )}
            <span className="font-semibold text-white">
              {tournament?.nameZh || match.tournament_id}
            </span>
            <span>·</span>
            <span>
              {DISCIPLINE_LABELS[match.discipline]} {match.roundZh}
            </span>
            <span>·</span>
            <span className="tabular-nums">
              {match.date} {match.scheduledTime}
            </span>
            {match.court && <span>· {match.court}</span>}
          </div>

          {/* Unified Scoreboard Matrix */}
          <div className="rounded-2xl bg-[#13234D]/90 border border-white/10 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-4 pb-2.5 border-b border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D68F]">
                <Radio className="h-3.5 w-3.5" />
                {liveScoreInfo.statusLabel}
              </span>
              <span className="text-[11px] text-slate-300">
                状态：{MATCH_STATUS_LABELS[match.status]}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-11 items-center gap-4">
              {/* Side A */}
              <div className="sm:col-span-4 flex items-center gap-3">
                <span className="text-3xl leading-none">{match.sideA.flag}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-extrabold text-white truncate">
                      {match.sideA.displayNameZh}
                    </span>
                    {match.winnerSide === 'A' && (
                      <span className="rounded bg-[#00D68F] px-1.5 py-0.5 text-[10px] font-extrabold text-[#0B1736]">
                        胜出
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 truncate">{match.sideA.displayNameEn}</p>
                  <p className="text-[11px] text-slate-400">{match.sideA.association}</p>
                </div>
              </div>

              {/* Center Big Score */}
              <div className="sm:col-span-3 flex flex-col items-center justify-center py-2 sm:py-0 border-y sm:border-y-0 border-white/10">
                {match.scores.length > 0 && match.stats ? (
                  <>
                    <div className="text-3xl font-black tracking-tight tabular-nums text-white">
                      {match.stats.derived.gamesWonA}
                      <span className="mx-2 text-slate-400">:</span>
                      {match.stats.derived.gamesWonB}
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs tabular-nums">
                      {match.scores.map((g) => (
                        <span
                          key={g.game}
                          className="rounded-md bg-white/10 px-2 py-0.5 font-bold text-slate-100"
                        >
                          {g.scoreA}-{g.scoreB}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="text-xl font-extrabold text-slate-300">VS</div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      {match.status === 'upcoming' ? '待开赛与官方抽签' : '暂无实时比分'}
                    </div>
                  </div>
                )}
              </div>

              {/* Side B */}
              <div className="sm:col-span-4 flex items-center sm:flex-row-reverse sm:text-right gap-3">
                <span className="text-3xl leading-none">{match.sideB.flag}</span>
                <div className="min-w-0">
                  <div className="flex items-center sm:justify-end gap-2">
                    <span className="text-base sm:text-lg font-extrabold text-white truncate">
                      {match.sideB.displayNameZh}
                    </span>
                    {match.winnerSide === 'B' && (
                      <span className="rounded bg-[#00D68F] px-1.5 py-0.5 text-[10px] font-extrabold text-[#0B1736]">
                        胜出
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 truncate">{match.sideB.displayNameEn}</p>
                  <p className="text-[11px] text-slate-400">{match.sideB.association}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Feature Tabs */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {tabs.map(({ id, label, icon: Icon, badge }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  activeTab === id
                    ? 'bg-white text-[#0B1736] shadow-sm'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
                {badge !== undefined && badge > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      activeTab === id
                        ? 'bg-[#165DFF] text-white'
                        : 'bg-white/20 text-white'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content Body */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 space-y-5">
        <ProvenanceBadge provenance={match.provenance} />

        {/* TAB 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              {match.summaryZh && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="text-base font-extrabold text-[#0B1736] mb-2">比赛简报</h2>
                  <p className="text-sm leading-relaxed text-slate-700">{match.summaryZh}</p>
                  {match.keyTurningPointZh && (
                    <div className="mt-3 rounded-xl bg-orange-50/70 border border-orange-200/70 p-3 text-xs text-slate-700">
                      <span className="font-bold text-[#FF6B2C]">关键转折点：</span>
                      {match.keyTurningPointZh}
                    </div>
                  )}
                  {match.nextRoundNote && (
                    <p className="mt-3 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">后续赛程：</span>
                      {match.nextRoundNote}
                    </p>
                  )}
                </div>
              )}

              {/* Per-game Score Table */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 overflow-x-auto">
                <h2 className="text-base font-extrabold text-[#0B1736] mb-3">每局比分明细</h2>
                {match.scores.length > 0 ? (
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="py-2 font-semibold">参赛选手 / 组合</th>
                        {match.scores.map((g) => (
                          <th key={g.game} className="py-2 text-center font-semibold">
                            第 {g.game} 局
                          </th>
                        ))}
                        <th className="py-2 text-center font-semibold">总得分</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      <tr>
                        <td className="py-3 font-bold text-[#0B1736]">
                          {match.sideA.flag} {match.sideA.displayNameZh}
                        </td>
                        {match.scores.map((g) => (
                          <td
                            key={g.game}
                            className={`py-3 text-center font-bold ${
                              g.scoreA > g.scoreB ? 'text-[#165DFF]' : 'text-slate-500'
                            }`}
                          >
                            {g.scoreA}
                          </td>
                        ))}
                        <td className="py-3 text-center font-extrabold text-[#0B1736]">
                          {match.stats?.derived.totalPointsA ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 font-bold text-[#0B1736]">
                          {match.sideB.flag} {match.sideB.displayNameZh}
                        </td>
                        {match.scores.map((g) => (
                          <td
                            key={g.game}
                            className={`py-3 text-center font-bold ${
                              g.scoreB > g.scoreA ? 'text-[#165DFF]' : 'text-slate-500'
                            }`}
                          >
                            {g.scoreB}
                          </td>
                        ))}
                        <td className="py-3 text-center font-extrabold text-[#0B1736]">
                          {match.stats?.derived.totalPointsB ?? '-'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                ) : (
                  <p className="text-xs text-slate-500 py-4 text-center">
                    比赛尚未开打或官方暂未提供实时比分数据。
                  </p>
                )}
              </div>

              {/* Quick Switch Cards to Live Text & Stats */}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setTab('live')}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-[#165DFF]/50 transition-colors"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#165DFF]">图文直播 / 复盘节点</div>
                    <div className="mt-0.5 text-sm font-bold text-[#0B1736]">
                      {liveTextData.events.length > 0
                        ? `查看 ${liveTextData.events.length} 条赛事进程节点`
                        : '暂无逐球文字直播（直达官方）'}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => setTab('stats')}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-[#165DFF]/50 transition-colors"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#047857]">比赛技术统计</div>
                    <div className="mt-0.5 text-sm font-bold text-[#0B1736]">
                      {match.stats ? '查看每局得分对比图表' : '暂未产生比赛统计'}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Right Column: Athlete Cards & Post-match Linked News */}
            <div className="lg:col-span-4 space-y-4">
              {(sideAAthletes.length > 0 || sideBAthletes.length > 0) && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                  <h3 className="text-sm font-bold text-[#0B1736]">双方运动员档案</h3>
                  {[...sideAAthletes, ...sideBAthletes].map((ath) => {
                    if (!ath) return null;
                    return (
                      <div
                        key={ath.athlete_id}
                        className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#0B1736]">
                            {ath.flag} {ath.nameZh} ({ath.nameEn})
                          </span>
                          {ath.worldRank && (
                            <span className="rounded bg-[#0B1736] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              世界第 {ath.worldRank}
                            </span>
                          )}
                        </div>
                        {ath.playStyle && (
                          <p className="text-slate-600 leading-relaxed">风格：{ath.playStyle}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href={ath.officialProfileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-[#165DFF] hover:underline"
                          >
                            BWF 档案 <ExternalLink className="h-3 w-3" />
                          </a>
                          {ath.equipmentIds?.[0] && (
                            <Link
                              to={`/equipment/${ath.equipmentIds[0]}`}
                              className="font-semibold text-slate-600 hover:text-[#165DFF]"
                            >
                              关联参考球拍 →
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Shared Linked Post-match News */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-sm font-bold text-[#0B1736]">关联赛事报道</h3>
                  <button
                    type="button"
                    onClick={() => setTab('news')}
                    className="text-xs font-semibold text-[#165DFF] hover:underline"
                  >
                    全部 ({relatedNews.length})
                  </button>
                </div>
                {relatedNews.length > 0 ? (
                  <div className="space-y-2.5">
                    {relatedNews.slice(0, 2).map((n) => (
                      <Link
                        key={n.news_id}
                        to={`/news/${n.news_id}`}
                        className="block rounded-xl border border-slate-100 bg-slate-50/70 p-3 hover:border-[#165DFF]/40 transition-colors"
                      >
                        <span className="inline-block rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-[#165DFF]">
                          {n.category}
                        </span>
                        <h4 className="mt-1 text-xs font-bold text-[#0B1736] line-clamp-2">
                          {n.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">暂无关联报道，可前往 BWF 官方新闻页查阅。</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Live Text (图文直播) */}
        {activeTab === 'live' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#165DFF]" />
                  <span>图文直播与关键进程节点</span>
                </h2>
                <p className="mt-1 text-xs text-slate-500">{liveTextData.disclaimer}</p>
              </div>
              <a
                href={match.officialMatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-[#0B1736] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#13234D]"
              >
                <span>BWF 官方 Match Centre</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {liveTextData.events.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                <AlertTriangle className="mx-auto h-7 w-7 text-orange-400 mb-2" />
                <h3 className="text-sm font-bold text-[#0B1736]">暂无第三方实时图文直播</h3>
                <p className="mt-1.5 text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  本站严禁生成虚假实时文字解说。比赛尚未开打或当前未接入付费逐球推送流时，请直接前往 BWF 官方比赛中心或官方视频频道追踪实时进展。
                </p>
              </div>
            ) : (
              <ol className="relative border-l-2 border-slate-200 ml-3 space-y-5 py-1">
                {liveTextData.events.map((ev) => (
                  <li key={ev.id} className="pl-5 relative">
                    <span
                      className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white shadow-xs ${
                        ev.type === 'match_end'
                          ? 'bg-[#00D68F]'
                          : ev.type === 'turning_point'
                          ? 'bg-[#FF6B2C]'
                          : 'bg-[#165DFF]'
                      }`}
                    />
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#0B1736] px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                            第 {ev.game} 局 · {ev.scoreText}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <Clock className="h-3 w-3" />
                            {ev.timestampLabel}
                          </span>
                        </div>
                        {ev.isDerivedSummary && (
                          <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                            赛果节点复盘
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-[#0B1736]">{ev.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{ev.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}

        {/* TAB 3: Technical Statistics & Visualization */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            {!match.stats ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <BarChart3 className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                <h3 className="text-sm font-bold text-[#0B1736]">暂无比赛技术统计</h3>
                <p className="mt-1 text-xs text-slate-500">
                  待比赛产生官方每局比分或导入授权技术统计后，图表区域将自动渲染。
                </p>
              </div>
            ) : (
              <>
                {/* Derived Objective Score Stats Banner */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="text-base font-extrabold text-[#0B1736]">
                        客观比分统计对比（基于官方每局比分推算）
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        以下指标 100% 依据官方完赛比分直接计算，绝不含任何虚构估算。
                      </p>
                    </div>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-[#165DFF]">
                      比分推算指标
                    </span>
                  </div>

                  {/* Side-by-side comparison bars */}
                  <div className="space-y-3.5 mb-6">
                    {[
                      {
                        label: '总得分',
                        valA: match.stats.derived.totalPointsA,
                        valB: match.stats.derived.totalPointsB,
                      },
                      {
                        label: '胜局数',
                        valA: match.stats.derived.gamesWonA,
                        valB: match.stats.derived.gamesWonB,
                      },
                      {
                        label: '单局最大净胜分',
                        valA: match.stats.derived.largestGameMarginA,
                        valB: match.stats.derived.largestGameMarginB,
                      },
                    ].map((row) => {
                      const total = Math.max(1, row.valA + row.valB);
                      const pctA = Math.round((row.valA / total) * 100);
                      return (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs font-bold mb-1 tabular-nums">
                            <span className="text-[#165DFF]">
                              {match.sideA.displayNameZh} · {row.valA}
                            </span>
                            <span className="text-slate-500 font-medium">{row.label}</span>
                            <span className="text-[#FF6B2C]">
                              {row.valB} · {match.sideB.displayNameZh}
                            </span>
                          </div>
                          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              style={{ width: `${pctA}%` }}
                              className="bg-[#165DFF] transition-all"
                            />
                            <div
                              style={{ width: `${100 - pctA}%` }}
                              className="bg-[#FF6B2C] transition-all"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recharts Per-Game Bar Chart */}
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={gameChartData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                        <YAxis domain={[0, 25]} tick={{ fontSize: 12, fill: '#475569' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '12px',
                            borderColor: '#E2E8F0',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Bar
                          dataKey={match.sideA.displayNameZh}
                          fill="#165DFF"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={44}
                        />
                        <Bar
                          dataKey={match.sideB.displayNameZh}
                          fill="#FF6B2C"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={44}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Official Fine-Grained Stats Transparency Section */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 leading-relaxed">
                      <h3 className="font-bold text-[#0B1736] text-sm mb-1">
                        官方精细技术统计（杀球制胜分 / 非受迫失误 / 回合数）
                      </h3>
                      {match.stats.hasOfficialDetailStats && match.stats.verifiedOfficial ? (
                        <p>已加载授权官方精细技术统计。</p>
                      ) : (
                        <p>
                          由于 BWF 免费公开渠道未提供本场逐球击球统计字段（发球得分、进攻制胜分、非受迫性失误、最长回合数等），依据「无可靠数据绝不编造」原则，本区域暂不展示虚假数字。若未来接入 Sportradar 等授权数据商或手动导入官方技术报表，将在此自动呈现。
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 4: Post-Match News (Shared with NewsProvider) */}
        {activeTab === 'news' && (
          <div className="space-y-3">
            {relatedNews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <Newspaper className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                <h3 className="text-sm font-bold text-[#0B1736]">暂无关联赛后报道</h3>
                <p className="mt-1 text-xs text-slate-500">
                  本站新闻与赛程共享同一新闻库。当前暂无关联本场的赛后新闻，您可直达 BWF 官方网站阅读最新资讯。
                </p>
                <a
                  href={match.officialMatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
                >
                  前往 BWF 官方报道 <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              relatedNews.map((article) => (
                <Link
                  key={article.news_id}
                  to={`/news/${article.news_id}`}
                  className="block rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#165DFF]/50 hover:shadow-sm transition-all"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                    <span className="rounded bg-[#165DFF]/10 px-2 py-0.5 font-semibold text-[#165DFF]">
                      {article.category}
                    </span>
                    <span className="text-slate-400">{article.source}</span>
                    <span className="text-slate-400 tabular-nums">
                      · {article.publishedAt.slice(0, 10)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0B1736]">{article.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {article.summary}
                  </p>
                </Link>
              ))
            )}
          </div>
        )}

        {/* TAB 5: Watch Hub */}
        {activeTab === 'watch' && (
          <div className="space-y-3">
            {relatedVideos.map((vid) => (
              <div
                key={vid.video_id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#0B1736] px-2 py-0.5 text-[11px] font-bold text-white">
                      {vid.platform}
                    </span>
                    {vid.isFreePublic && (
                      <span className="rounded bg-[#00D68F]/15 px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                        官方公开入口
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1736]">{vid.title}</h3>
                  <p className="text-xs text-slate-600">{vid.note}</p>
                  <p className="text-[11px] text-orange-700 bg-orange-50 border border-orange-200/70 rounded-lg px-2.5 py-1.5">
                    {vid.regionNotice}
                  </p>
                </div>
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2.5 text-xs font-bold text-white"
                >
                  <Tv className="h-4 w-4" />
                  <span>前往观看</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Related Matches from Same Tournament */}
        {relatedMatches.length > 0 && (
          <section className="pt-4 border-t border-slate-200">
            <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-3">
              <Trophy className="h-4 w-4 text-[#FF6B2C]" />
              同赛事其他焦点场次
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {relatedMatches.map((rm) => (
                <MatchCard key={rm.match_id} match={rm} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
