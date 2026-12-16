import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CalendarDays,
  ExternalLink,
  Filter,
  Flame,
  Info,
  Radio,
  Trophy,
  Tv,
} from 'lucide-react';
import { MatchCard } from '../components/MatchCard';
import { useApp } from '../context/AppContext';
import { AthleteProvider, ScheduleProvider } from '../providers';
import { DISCIPLINE_LABELS } from '../types/domain';
import type { Discipline, MatchStatus } from '../types/domain';

const LEVEL_OPTIONS = ['ALL', 'World Tour Finals', 'Super 1000', 'Super 750', 'Super 500', 'Super 300'];
const DISCIPLINE_OPTIONS: ('ALL' | Discipline)[] = ['ALL', 'MS', 'WS', 'MD', 'WD', 'XD'];
const STATUS_TABS: { key: 'ALL' | 'live' | 'upcoming' | 'finished' | 'calendar'; label: string }[] = [
  { key: 'ALL', label: '全部重点赛程' },
  { key: 'live', label: '正在进行' },
  { key: 'upcoming', label: '即将开始' },
  { key: 'finished', label: '已结束核实赛果' },
  { key: 'calendar', label: 'Super 300+ 赛历' },
];

export const SchedulePage: React.FC = () => {
  const { allMatches } = useApp();
  const tournaments = useMemo(() => ScheduleProvider.getTournaments(), []);
  const athletes = useMemo(() => AthleteProvider.getAllAthletes().slice(0, 8), []);

  const [activeTab, setActiveTab] = useState<'ALL' | 'live' | 'upcoming' | 'finished' | 'calendar'>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedDiscipline, setSelectedDiscipline] = useState<'ALL' | Discipline>('ALL');
  const [selectedTournamentId, setSelectedTournamentId] = useState<string>('ALL');
  const [selectedDate, setSelectedDate] = useState<string>('ALL');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('ALL');

  const uniqueDates = useMemo(() => {
    const set = new Set(allMatches.map((m) => m.date));
    return [...set].sort((a, b) => b.localeCompare(a));
  }, [allMatches]);

  const filteredMatches = useMemo(() => {
    return allMatches.filter((m) => {
      const tour = ScheduleProvider.getTournamentById(m.tournament_id);
      if (activeTab === 'live' && m.status !== 'live') return false;
      if (activeTab === 'upcoming' && m.status !== 'upcoming' && m.status !== 'no_live_data') return false;
      if (activeTab === 'finished' && m.status !== 'finished') return false;
      if (selectedLevel !== 'ALL' && tour?.level !== selectedLevel) return false;
      if (selectedDiscipline !== 'ALL' && m.discipline !== selectedDiscipline) return false;
      if (selectedTournamentId !== 'ALL' && m.tournament_id !== selectedTournamentId) return false;
      if (selectedDate !== 'ALL' && m.date !== selectedDate) return false;
      if (
        selectedAthleteId !== 'ALL' &&
        !m.sideA.athlete_ids.includes(selectedAthleteId) &&
        !m.sideB.athlete_ids.includes(selectedAthleteId)
      ) {
        return false;
      }
      return true;
    });
  }, [
    allMatches,
    activeTab,
    selectedLevel,
    selectedDiscipline,
    selectedTournamentId,
    selectedDate,
    selectedAthleteId,
  ]);

  // Group filtered matches by tournament_id
  const groupedByTournament = useMemo(() => {
    const groups = new Map<string, typeof filteredMatches>();
    for (const m of filteredMatches) {
      const arr = groups.get(m.tournament_id) || [];
      arr.push(m);
      groups.set(m.tournament_id, arr);
    }
    return [...groups.entries()];
  }, [filteredMatches]);

  const liveCount = allMatches.filter((m) => m.status === 'live').length;
  const upcomingCount = allMatches.filter((m) => m.status === 'upcoming' || m.status === 'no_live_data').length;
  const finishedCount = allMatches.filter((m) => m.status === 'finished').length;

  const statusBadge = (s: MatchStatus) => (s === 'live' ? 'text-[#00D68F]' : 'text-slate-400');

  return (
    <div className="min-h-screen">
      {/* Pro Scoreboard Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#00D68F] mb-2.5">
                <Radio className="h-3.5 w-3.5" />
                <span>BWF Super 300+ & 年终总决赛 · 统一赛事数据中心</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                比赛赛程与比分中心
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
                赛程列表、每局比分、图文直播、技术统计与赛后报道完全共用同一比赛数据模型。严格标注数据来源与状态，不伪造实时比分。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://bwfworldtour.bwfbadminton.com/calendar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold text-white border border-white/15"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>BWF 官方实时赛历</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
              <Link
                to="/watch"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
              >
                <Tv className="h-3.5 w-3.5" />
                <span>官方赛事观看</span>
              </Link>
            </div>
          </div>

          {/* Summary KPI Ribbon */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:max-w-lg">
            <div className="rounded-xl bg-white/8 border border-white/10 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-300">正在进行</div>
              <div className={`mt-0.5 text-xl font-extrabold tabular-nums ${statusBadge(liveCount > 0 ? 'live' : 'no_live_data')}`}>
                {liveCount}
              </div>
            </div>
            <div className="rounded-xl bg-white/8 border border-white/10 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-300">即将开赛</div>
              <div className="mt-0.5 text-xl font-extrabold tabular-nums text-[#60A5FA]">
                {upcomingCount}
              </div>
            </div>
            <div className="rounded-xl bg-white/8 border border-white/10 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-300">已核实赛果</div>
              <div className="mt-0.5 text-xl font-extrabold tabular-nums text-white">
                {finishedCount}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* Status Mode Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`shrink-0 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === t.key
                  ? 'bg-[#0B1736] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Honesty Notice for Real-Time Live Scores */}
        <div className="flex items-start gap-2.5 rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-3 text-xs text-slate-700">
          <Info className="h-4 w-4 text-[#165DFF] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-semibold text-[#0B1736]">数据真实性说明：</span>
            2026 年终总决赛于 12 月 13 日圆满落幕，当前处于赛季休赛期（下一站 Super 1000 为 2027年1月21日马来西亚公开赛）。因 BWF 未向纯前端开放免费实时比分接口，休赛期「正在进行」为 0 场，本站绝不虚构假实时比分；如需扩展场次，可在
            <Link to="/profile?tab=data" className="font-semibold text-[#165DFF] underline mx-1">
              个人中心 → 数据维护
            </Link>
            导入核实赛程 JSON。
          </div>
        </div>

        {activeTab === 'calendar' ? (
          /* Super 300+ Official Tournament Calendar View */
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tournaments.map((t) => {
              const count = allMatches.filter((m) => m.tournament_id === t.tournament_id).length;
              return (
                <div
                  key={t.tournament_id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          t.level === 'World Tour Finals'
                            ? 'bg-[#FF6B2C] text-white'
                            : t.level === 'Super 1000'
                            ? 'bg-[#0B1736] text-white'
                            : t.level === 'Super 750'
                            ? 'bg-[#165DFF] text-white'
                            : 'bg-slate-700 text-white'
                        }`}
                      >
                        {t.level}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          t.status === 'upcoming'
                            ? 'bg-blue-50 text-[#165DFF]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {t.status === 'upcoming' ? '即将开赛' : t.status === 'ongoing' ? '进行中' : '已完赛'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0B1736]">{t.nameZh}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{t.nameEn}</p>
                    <div className="mt-3 space-y-1 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 tabular-nums">
                        <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                        <span>{t.startDate} 至 {t.endDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Trophy className="h-3.5 w-3.5 text-slate-400" />
                        <span>
                          {t.countryZh} · {t.cityZh}
                          {t.venue ? `（${t.venue}）` : ''}
                        </span>
                      </div>
                      {t.prizeMoney && (
                        <div className="text-[11px] text-slate-500">总奖金：{t.prizeMoney}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTournamentId(t.tournament_id);
                        setActiveTab('ALL');
                      }}
                      className="font-semibold text-[#165DFF] hover:underline"
                    >
                      查看收录场次（{count}场）
                    </button>
                    <a
                      href={t.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
                    >
                      <span>官方页</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Main Scoreboard List Column */}
            <div className="lg:col-span-8 min-w-0 space-y-4">
              {/* Filter Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3 min-w-0 max-w-full">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1736]">
                    <Filter className="h-3.5 w-3.5 text-[#165DFF]" />
                    多维赛程筛选
                  </span>
                  {(selectedLevel !== 'ALL' ||
                    selectedDiscipline !== 'ALL' ||
                    selectedTournamentId !== 'ALL' ||
                    selectedDate !== 'ALL' ||
                    selectedAthleteId !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLevel('ALL');
                        setSelectedDiscipline('ALL');
                        setSelectedTournamentId('ALL');
                        setSelectedDate('ALL');
                        setSelectedAthleteId('ALL');
                      }}
                      className="text-xs font-semibold text-[#165DFF] hover:underline"
                    >
                      重置筛选
                    </button>
                  )}
                </div>

                {/* Date Picker Ribbon */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={() => setSelectedDate('ALL')}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium ${
                      selectedDate === 'ALL'
                        ? 'bg-[#165DFF] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    全部日期
                  </button>
                  {uniqueDates.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDate(d)}
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium tabular-nums ${
                        selectedDate === d
                          ? 'bg-[#165DFF] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                {/* Level & Discipline Filters */}
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="flex flex-wrap gap-1.5">
                    {DISCIPLINE_OPTIONS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDiscipline(d)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          selectedDiscipline === d
                            ? 'bg-[#0B1736] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {d === 'ALL' ? '全部单项' : DISCIPLINE_LABELS[d]}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      aria-label="赛事级别筛选"
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-[#165DFF] focus:outline-none"
                    >
                      {LEVEL_OPTIONS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl === 'ALL' ? '全部赛事级别 (Super 300+)' : lvl}
                        </option>
                      ))}
                    </select>
                    <select
                      value={selectedTournamentId}
                      onChange={(e) => setSelectedTournamentId(e.target.value)}
                      aria-label="指定赛事筛选"
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-[#165DFF] focus:outline-none"
                    >
                      <option value="ALL">全部赛事</option>
                      {tournaments.map((t) => (
                        <option key={t.tournament_id} value={t.tournament_id}>
                          {t.nameZh}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Grouped Matches */}
              {groupedByTournament.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <Radio className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                  <h3 className="text-sm font-bold text-slate-700">当前筛选条件下暂无对应场次</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {activeTab === 'live'
                      ? '当前暂无正在进行中的真实巡回赛实时数据流，您可以切换至「即将开始」查看 2027 开年赛历或「已结束核实赛果」查看 2026 总决赛/全英赛完整数据。'
                      : '请放宽筛选条件，或前往 BWF 官方网站查看实时抽签赛程。'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('ALL');
                      setSelectedLevel('ALL');
                      setSelectedDiscipline('ALL');
                      setSelectedTournamentId('ALL');
                      setSelectedDate('ALL');
                      setSelectedAthleteId('ALL');
                    }}
                    className="mt-4 inline-flex items-center rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0E4AD8]"
                  >
                    查看全部赛程
                  </button>
                </div>
              ) : (
                groupedByTournament.map(([tourId, matches]) => {
                  const tour = ScheduleProvider.getTournamentById(tourId);
                  return (
                    <div key={tourId} className="space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                          <Trophy className="h-4 w-4 text-[#FF6B2C]" />
                          <h2 className="text-sm font-extrabold text-[#0B1736]">
                            {tour?.nameZh || tourId}
                          </h2>
                          {tour && (
                            <span className="text-xs text-slate-500 hidden sm:inline">
                              · {tour.cityZh} ({tour.startDate} ~ {tour.endDate})
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-medium text-slate-400">{matches.length} 场</span>
                      </div>
                      <div className="space-y-2.5">
                        {matches.map((match) => (
                          <MatchCard key={match.match_id} match={match} />
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Sidebar: Key Athletes Filter & Upcoming Super 300+ Radar */}
            <aside className="lg:col-span-4 min-w-0 space-y-4">
              {/* Featured Athletes Quick Filter */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-[#0B1736] flex items-center gap-1.5">
                    <Flame className="h-4 w-4 text-[#FF6B2C]" />
                    重点运动员比赛追踪
                  </h3>
                  {selectedAthleteId !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setSelectedAthleteId('ALL')}
                      className="text-xs text-[#165DFF] hover:underline"
                    >
                      清除
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {athletes.map((a) => (
                    <button
                      key={a.athlete_id}
                      type="button"
                      onClick={() =>
                        setSelectedAthleteId(
                          selectedAthleteId === a.athlete_id ? 'ALL' : a.athlete_id
                        )
                      }
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                        selectedAthleteId === a.athlete_id
                          ? 'border-[#165DFF] bg-[#165DFF] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{a.flag}</span>
                      <span>{a.nameZh}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upcoming Major Tournaments */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-bold text-[#0B1736] mb-3 flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-[#165DFF]" />
                  2027 开年 Super 300+ 预告
                </h3>
                <div className="space-y-2.5">
                  {tournaments
                    .filter((t) => t.status === 'upcoming')
                    .sort((a, b) => a.startDate.localeCompare(b.startDate))
                    .map((t) => (
                      <button
                        key={t.tournament_id}
                        type="button"
                        onClick={() => {
                          setSelectedTournamentId(t.tournament_id);
                          setActiveTab('ALL');
                        }}
                        className="w-full text-left rounded-xl border border-slate-100 bg-slate-50/70 hover:border-[#165DFF]/40 hover:bg-blue-50/40 p-3 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0B1736]">{t.nameZh}</span>
                          <span className="shrink-0 rounded bg-[#0B1736] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {t.level}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                          <span>{t.cityZh} · {t.countryZh}</span>
                          <span>{t.startDate}</span>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
