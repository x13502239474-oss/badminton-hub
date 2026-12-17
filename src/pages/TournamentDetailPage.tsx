import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  ExternalLink,
  GitBranch,
  MapPin,
  Newspaper,
  Radio,
  Trophy,
  Tv,
} from 'lucide-react';
import { InAppVideoPlayer } from '../components/InAppVideoPlayer';
import { MatchCard } from '../components/MatchCard';
import { ProvenanceBadge } from '../components/ProvenanceBadge';
import { useApp } from '../context/AppContext';
import { MatchProvider, NewsProvider, ScheduleProvider, VideoProvider } from '../providers';
import { DISCIPLINE_LABELS } from '../types/domain';
import type { Discipline } from '../types/domain';

type TourTab = 'draw' | 'matches' | 'news' | 'videos';
const DISCIPLINES: Discipline[] = ['MS', 'WS', 'MD', 'WD', 'XD'];

export const TournamentDetailPage: React.FC = () => {
  const { tournamentId } = useParams<{ tournamentId: string }>();
  const navigate = useNavigate();
  const { allNews, userState } = useApp();

  const [activeTab, setActiveTab] = useState<TourTab>('draw');
  const [discipline, setDiscipline] = useState<Discipline>('WS');

  const tournament = useMemo(
    () => (tournamentId ? ScheduleProvider.getTournamentById(tournamentId) : undefined),
    [tournamentId]
  );

  const matches = useMemo(
    () =>
      tournamentId
        ? MatchProvider.getMatchesByTournament(tournamentId, userState.customMatches)
        : [],
    [tournamentId, userState.customMatches]
  );

  const newsList = useMemo(
    () => (tournamentId ? NewsProvider.getNewsByTournament(tournamentId, allNews) : []),
    [tournamentId, allNews]
  );

  const videos = useMemo(() => {
    if (!tournamentId) return [];
    return VideoProvider.getAllVideos().filter((v) => v.tournament_id === tournamentId);
  }, [tournamentId]);

  if (!tournament) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-[#0B1736]">未找到该赛事</h1>
        <Link
          to="/schedule"
          className="mt-4 inline-flex items-center rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-bold text-white"
        >
          返回赛程中心
        </Link>
      </div>
    );
  }

  const disciplineMatches = matches.filter((m) => m.discipline === discipline);
  const disciplineChampion = tournament.champions?.find((c) => c.discipline === discipline);

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      {/* Tournament Hero Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4 pb-5">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <button
              type="button"
              onClick={() => navigate('/schedule')}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>赛事日历</span>
            </button>
            <a
              href={tournament.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#165DFF] hover:bg-[#0E4AD8] px-3 py-1.5 text-xs font-bold text-white"
            >
              <span>BWF 官方签表页</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
            <span className="rounded bg-[#FF6B2C] px-2 py-0.5 font-extrabold text-white">
              {tournament.levelLabelZh}
            </span>
            <span className="rounded bg-white/15 px-2 py-0.5 font-semibold text-slate-200">
              {tournament.status === 'upcoming'
                ? '即将开赛'
                : tournament.status === 'ongoing'
                ? '正在进行'
                : '已完赛'}
            </span>
            {tournament.prizeMoney && (
              <span className="text-[#00D68F] font-semibold">奖金：{tournament.prizeMoney}</span>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight">{tournament.nameZh}</h1>
          <p className="text-xs text-slate-300 mt-0.5">{tournament.nameEn}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5 text-[#60A5FA]" />
              {tournament.startDate} ~ {tournament.endDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#00D68F]" />
              {tournament.countryZh} · {tournament.cityZh}
              {tournament.venue ? `（${tournament.venue}）` : ''}
            </span>
          </div>

          {/* 4 Sub-tabs */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'draw' as const, label: '签表与夺冠之路', icon: GitBranch },
              { id: 'matches' as const, label: `全部赛程 (${matches.length})`, icon: Radio },
              { id: 'videos' as const, label: `站内视频 (${videos.length})`, icon: Tv },
              { id: 'news' as const, label: `赛事新闻 (${newsList.length})`, icon: Newspaper },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeTab === id
                    ? 'bg-white text-[#0B1736]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 space-y-5">
        {/* TAB 1: DRAW & BRACKET (签表) */}
        {activeTab === 'draw' && (
          <div className="space-y-4">
            {/* 5 Disciplines Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {DISCIPLINES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiscipline(d)}
                  className={`shrink-0 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors ${
                    discipline === d
                      ? 'bg-[#0B1736] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {DISCIPLINE_LABELS[d]} ({d})
                </button>
              ))}
            </div>

            {/* Visual Draw / Bracket Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <GitBranch className="h-4 w-4 text-[#165DFF]" />
                    {DISCIPLINE_LABELS[discipline]}签表与决赛对阵图
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    点击签表内比赛卡片可直达每局比分、图文直播、技术统计图表与站内视频回放
                  </p>
                </div>
                <a
                  href={tournament.bwfMatchCentreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#165DFF] hover:underline"
                >
                  查看完整32/64强官方签表 <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {disciplineChampion ? (
                <div className="space-y-5">
                  {/* Visual Bracket Flow: Final -> Champion Podium */}
                  <div className="grid gap-4 md:grid-cols-12 items-center">
                    {/* Finalist Match Box */}
                    <div className="md:col-span-7">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                        决赛签位 (FINAL)
                      </div>
                      <div className="rounded-2xl border-2 border-[#165DFF]/30 bg-slate-50/80 overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{disciplineChampion.winnerFlag}</span>
                            <div>
                              <div className="text-sm font-extrabold text-[#0B1736]">
                                {disciplineChampion.winnerZh}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {disciplineChampion.winnerEn}
                              </div>
                            </div>
                          </div>
                          <span className="rounded-md bg-[#00D68F]/20 px-2 py-0.5 text-xs font-extrabold text-[#047857]">
                            冠军胜出
                          </span>
                        </div>

                        {disciplineChampion.runnerUpZh ? (
                          <div className="flex items-center justify-between px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{disciplineChampion.runnerUpFlag || '🏸'}</span>
                              <span className="text-sm font-semibold text-slate-700">
                                {disciplineChampion.runnerUpZh}
                              </span>
                            </div>
                            <span className="text-xs font-medium text-slate-400">亚军</span>
                          </div>
                        ) : (
                          <div className="px-4 py-2.5 text-xs text-slate-500">
                            （完整逐轮对手签位请查看上方 BWF 官方签表链接）
                          </div>
                        )}

                        {disciplineChampion.scoreText && (
                          <div className="flex items-center justify-between bg-[#0B1736] px-4 py-2 text-xs text-white">
                            <span className="font-bold tabular-nums">
                              决赛比分：{disciplineChampion.scoreText}
                            </span>
                            {disciplineChampion.match_id && (
                              <Link
                                to={`/match/${disciplineChampion.match_id}`}
                                className="inline-flex items-center gap-0.5 font-bold text-[#00D68F] hover:underline"
                              >
                                进入统计/图文/视频 <ChevronRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Visual Connector + Champion Trophy Card */}
                    <div className="md:col-span-5">
                      <div className="rounded-2xl bg-gradient-to-br from-[#0B1736] via-[#13295A] to-[#165DFF] p-5 text-white text-center shadow-md">
                        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 mb-2">
                          <Trophy className="h-6 w-6" />
                        </div>
                        <div className="text-[11px] font-bold tracking-wider text-[#00D68F]">
                          {tournament.season} {DISCIPLINE_LABELS[discipline]}冠军
                        </div>
                        <div className="mt-1 text-lg font-black">
                          {disciplineChampion.winnerFlag} {disciplineChampion.winnerZh}
                        </div>
                        <div className="text-xs text-slate-300">{disciplineChampion.winnerEn}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center space-y-2">
                  <GitBranch className="mx-auto h-8 w-8 text-slate-300" />
                  <h3 className="text-sm font-bold text-[#0B1736]">
                    {tournament.status === 'upcoming'
                      ? `${tournament.nameZh} · ${DISCIPLINE_LABELS[discipline]}官方签表待抽签公布`
                      : `本站 ${DISCIPLINE_LABELS[discipline]} 详细逐轮签表暂未本地收录`}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    本站严禁编造虚假球员对阵签表。您可直接点击下方按钮访问 BWF 官方赛果/抽签页面，或查看已收录的「2026 年终总决赛」「2026 全英公开赛」「2026 中国公开赛」完整冠军签表。
                  </p>
                  <a
                    href={tournament.bwfMatchCentreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-bold text-white"
                  >
                    前往 BWF 官方签表中心 <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {/* All 5 Champions Overview Strip (when available) */}
              {tournament.champions && tournament.champions.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-extrabold text-slate-500 mb-2.5">
                    本站五项冠军总览（点击切换对应单项签表）
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {tournament.champions.map((c) => (
                      <button
                        key={c.discipline}
                        type="button"
                        onClick={() => setDiscipline(c.discipline)}
                        className={`rounded-xl border p-2.5 text-left transition-all ${
                          discipline === c.discipline
                            ? 'border-[#165DFF] bg-blue-50/70'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="text-[10px] font-bold text-[#165DFF]">
                          {DISCIPLINE_LABELS[c.discipline]}
                        </div>
                        <div className="mt-0.5 text-xs font-extrabold text-[#0B1736] truncate">
                          {c.winnerFlag} {c.winnerZh}
                        </div>
                        {c.scoreText && (
                          <div className="mt-0.5 text-[10px] text-slate-400 tabular-nums truncate">
                            {c.scoreText}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Linked Discipline Matches */}
            {disciplineMatches.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-[#0B1736]">
                  {DISCIPLINE_LABELS[discipline]} 已收录赛果与统计入口
                </h3>
                {disciplineMatches.map((m) => (
                  <MatchCard key={m.match_id} match={m} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ALL MATCHES */}
        {activeTab === 'matches' && (
          <div className="space-y-3">
            {matches.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                本站详细单场赛程暂未本地录入，可前往 BWF 官方比赛中心查阅全部场次。
              </div>
            ) : (
              matches.map((m) => <MatchCard key={m.match_id} match={m} />)
            )}
          </div>
        )}

        {/* TAB 3: IN-APP VIDEOS */}
        {activeTab === 'videos' && (
          <div className="space-y-4">
            {videos.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                本站暂无本地关联视频，您可前往 <Link to="/watch" className="text-[#165DFF] font-bold underline">赛事观看中心</Link> 观看总决赛与全英赛站内全场录像。
              </div>
            ) : (
              videos.map((v) => (
                <InAppVideoPlayer
                  key={v.video_id}
                  title={v.title}
                  bilibiliBvid={v.embedBilibiliBvid}
                  youtubeId={v.embedYoutubeId}
                  externalUrl={v.url}
                  note={v.note}
                  regionNotice={v.regionNotice}
                />
              ))
            )}
          </div>
        )}

        {/* TAB 4: NEWS */}
        {activeTab === 'news' && (
          <div className="space-y-3">
            {newsList.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                暂无关联本站的中文报道。
              </div>
            ) : (
              newsList.map((n) => (
                <Link
                  key={n.news_id}
                  to={`/news/${n.news_id}`}
                  className="block rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#165DFF]/50 transition-colors"
                >
                  <div className="flex items-center gap-2 text-[11px] mb-1">
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 font-bold text-[#165DFF]">
                      {n.category}
                    </span>
                    <span className="text-slate-400 tabular-nums">{n.publishedAt.slice(0, 10)}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0B1736]">{n.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{n.summary}</p>
                </Link>
              ))
            )}
          </div>
        )}

        <ProvenanceBadge provenance={tournament.provenance} />
      </div>
    </div>
  );
};
