import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  Filter,
  Radio,
  Trophy,
  Tv,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScheduleProvider } from '../providers';
import type { Tournament } from '../types/domain';

const MONTHS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; // 0 = 全部

const DRAW_BTN_STYLES: Record<Tournament['badgeColor'], string> = {
  teal: 'bg-[#0F766E] hover:bg-[#115E59] text-white',
  amber: 'bg-[#C27803] hover:bg-[#A16207] text-white',
  blue: 'bg-[#165DFF] hover:bg-[#0E4AD8] text-white',
  slate: 'bg-slate-600 hover:bg-slate-700 text-white',
  crimson: 'bg-[#B91C1C] hover:bg-[#991B1B] text-white',
  purple: 'bg-[#4338CA] hover:bg-[#3730A3] text-white',
};

const CREST_STYLES: Record<Tournament['badgeColor'], string> = {
  teal: 'from-[#0F766E] to-[#14B8A6] text-white',
  amber: 'from-[#B45309] to-[#F59E0B] text-white',
  blue: 'from-[#0B1736] to-[#165DFF] text-white',
  slate: 'from-[#334155] to-[#64748B] text-white',
  crimson: 'from-[#7F1D1D] to-[#DC2626] text-white',
  purple: 'from-[#312E81] to-[#6366F1] text-white',
};

const TITLE_ACCENT: Record<Tournament['badgeColor'], string> = {
  teal: 'text-[#B91C1C]',
  amber: 'text-[#B45309]',
  crimson: 'text-[#B91C1C]',
  purple: 'text-[#3730A3]',
  blue: 'text-[#0B1736]',
  slate: 'text-slate-800',
};

function formatDayRange(startDate: string, endDate: string): string {
  const s = startDate.slice(8, 10);
  const e = endDate.slice(8, 10);
  return `${s}-${e}`;
}

export const SchedulePage: React.FC = () => {
  const { allMatches } = useApp();
  const allTournaments = useMemo(() => ScheduleProvider.getTournaments(), []);

  const [season, setSeason] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(0); // 0 = 全部
  const [seriesFilter, setSeriesFilter] = useState<string>('ALL');
  const [showStats, setShowStats] = useState(false);

  const seasonTournaments = useMemo(
    () =>
      allTournaments
        .filter((t) => t.season === season)
        .sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [allTournaments, season]
  );

  const filteredTournaments = useMemo(() => {
    return seasonTournaments.filter((t) => {
      if (selectedMonth !== 0 && t.month !== selectedMonth) return false;
      if (seriesFilter === 'SUPER1000' && t.level !== 'Super 1000') return false;
      if (seriesFilter === 'SUPER750' && t.level !== 'Super 750') return false;
      if (seriesFilter === 'SUPER500' && t.level !== 'Super 500') return false;
      if (seriesFilter === 'SUPER300' && t.level !== 'Super 300') return false;
      if (
        seriesFilter === 'MAJORS' &&
        !['World Tour Finals', 'World Championships', 'Thomas & Uber Cup', 'Asian Games', 'Olympics'].includes(
          t.level
        )
      ) {
        return false;
      }
      return true;
    });
  }, [seasonTournaments, selectedMonth, seriesFilter]);

  // 近期/重点焦点赛事（2026 年底刚结束的总决赛 + 2027 即将开赛的马来西亚公开赛）
  const spotlightTournaments = useMemo(() => {
    const wtf = allTournaments.find((t) => t.tournament_id === 'tour-2026-wtf');
    const nextOpen = allTournaments.find((t) => t.tournament_id === 'tour-2027-malaysia-open');
    return [wtf, nextOpen].filter((t): t is Tournament => Boolean(t));
  }, [allTournaments]);

  // 按月份分组
  const groupedByMonth = useMemo(() => {
    const map = new Map<number, Tournament[]>();
    for (const t of filteredTournaments) {
      const list = map.get(t.month) || [];
      list.push(t);
      map.set(t.month, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filteredTournaments]);

  const seasonStats = useMemo(() => {
    const s1000 = seasonTournaments.filter((t) => t.level === 'Super 1000').length;
    const s750 = seasonTournaments.filter((t) => t.level === 'Super 750').length;
    const s500_300 = seasonTournaments.filter(
      (t) => t.level === 'Super 500' || t.level === 'Super 300'
    ).length;
    const majors = seasonTournaments.length - s1000 - s750 - s500_300;
    return { total: seasonTournaments.length, s1000, s750, s500_300, majors };
  }, [seasonTournaments]);

  const renderTournamentRow = (t: Tournament, highlightBg = false) => {
    const matchCount = allMatches.filter((m) => m.tournament_id === t.tournament_id).length;
    const statusText =
      t.status === 'ongoing' ? '进行中' : t.status === 'upcoming' ? '将开始' : '已完赛';
    const statusColor =
      t.status === 'ongoing'
        ? 'text-[#DC2626]'
        : t.status === 'upcoming'
        ? 'text-[#165DFF]'
        : 'text-slate-400';

    return (
      <Link
        key={t.tournament_id}
        to={`/tournament/${t.tournament_id}`}
        className={`flex items-center gap-3 px-3.5 sm:px-5 py-3.5 transition-colors hover:bg-blue-50/40 active:bg-blue-50/70 ${
          highlightBg ? 'bg-rose-50/40' : 'bg-white'
        }`}
      >
        {/* Left Date & Status Column (BadmintonCN style) */}
        <div className="w-12 sm:w-14 shrink-0 text-center leading-tight">
          <div className="text-xs sm:text-[13px] font-bold text-slate-700 tabular-nums">
            {formatDayRange(t.startDate, t.endDate)}
          </div>
          <div className={`mt-1 text-[11px] font-bold ${statusColor}`}>{statusText}</div>
        </div>

        {/* Tournament Crest Badge */}
        <div
          className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br shadow-xs ${CREST_STYLES[t.badgeColor]}`}
        >
          <span className="text-[10px] font-black tracking-tight leading-none">
            {t.shortCode}
          </span>
          <span className="text-[8px] opacity-85 mt-0.5 tabular-nums">{t.season}</span>
        </div>

        {/* Middle Tournament Name & Metadata */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3
              className={`truncate text-sm sm:text-[15px] font-extrabold leading-snug ${TITLE_ACCENT[t.badgeColor]}`}
            >
              {t.nameZh}
            </h3>
            {t.champions && t.champions.length > 0 && (
              <span className="hidden sm:inline-flex items-center gap-0.5 rounded bg-amber-50 border border-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 shrink-0">
                <Trophy className="h-2.5 w-2.5" />
                含冠军签表
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-[11px] sm:text-xs text-slate-500">
            <span>{t.levelLabelZh}</span>
            <span className="mx-1.5 text-slate-300">|</span>
            {t.prizeMoney ? (
              <span>赛事奖金：{t.prizeMoney}</span>
            ) : (
              <span>
                {t.countryZh} · {t.cityZh}
              </span>
            )}
            {matchCount > 0 && (
              <span className="hidden md:inline text-[#165DFF] font-medium ml-2">
                · 收录 {matchCount} 场焦点战报
              </span>
            )}
          </p>
        </div>

        {/* Right Colored 「签表」 Action Pill */}
        <div className="shrink-0">
          <span
            className={`inline-flex items-center justify-center rounded-md px-3 py-1.5 text-xs font-extrabold tracking-wider shadow-xs transition-colors ${DRAW_BTN_STYLES[t.badgeColor]}`}
          >
            签表
          </span>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      {/* Top Broadcast Red/Navy Hybrid Month Calendar Header (Inspired by BadmintonCN) */}
      <section className="bg-gradient-to-b from-[#0B1736] to-[#13234D] text-white border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-5 pb-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#00D68F]">
                <Radio className="h-3.5 w-3.5" />
                <span>BWF Super 300+ & 世界大赛全年日历</span>
              </div>
              <h1 className="mt-0.5 text-xl sm:text-2xl font-black tracking-tight">
                {season}年世界羽联重点赛事
              </h1>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/watch"
                className="inline-flex items-center gap-1 rounded-xl bg-[#FF6B2C] hover:bg-[#EA580C] px-3 py-1.5 text-xs font-bold text-white"
              >
                <Tv className="h-3.5 w-3.5" />
                <span>站内看球</span>
              </Link>
              <a
                href="https://bwfworldtour.bwfbadminton.com/calendar/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-semibold text-white"
              >
                <span>BWF官网</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Horizontal Scrollable Month Navigation Strip (1月 ~ 12月) */}
          <div className="mt-4 flex items-center gap-1 overflow-x-auto no-scrollbar pb-2">
            {MONTHS.map((m) => {
              const active = selectedMonth === m;
              const count =
                m === 0
                  ? seasonTournaments.length
                  : seasonTournaments.filter((t) => t.month === m).length;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMonth(m)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#165DFF] text-white shadow-sm'
                      : count > 0
                      ? 'text-slate-200 hover:bg-white/10'
                      : 'text-slate-500 hover:bg-white/5'
                  }`}
                >
                  {m === 0 ? '全年' : `${m}月`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-3 sm:px-6 py-4 space-y-4">
        {/* Concise Year Highlights Intro Card (Just like the reference screenshot) */}
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-xs sm:text-sm leading-relaxed text-slate-700 shadow-xs">
          {season === 2026 ? (
            <p>
              世界羽联 2026 年全年重点赛事涵盖{' '}
              <strong className="text-[#0B1736]">4月丹麦汤姆斯杯&尤伯杯</strong>、
              <strong className="text-[#0B1736]">8月新德里世锦赛</strong>、
              <strong className="text-[#0B1736]">9月名古屋亚运会</strong> 以及{' '}
              <strong className="text-[#0B1736]">12月杭州年终总决赛</strong>。点击任意赛事右侧
              <span className="font-bold text-[#0F766E] mx-1">「签表」</span>
              即可进入查看五项对阵签表、比分统计、图文复盘与站内视频回放。
            </p>
          ) : (
            <p>
              2027 赛季 BWF 世界巡回赛将于{' '}
              <strong className="text-[#0B1736]">1月21日马来西亚公开赛（Super 1000）</strong>{' '}
              正式揭幕，2月连续上演印度公开赛、印尼大师赛与泰国大师赛。
              <span className="font-bold text-[#047857] ml-1">官方抽签签表将在赛前陆续更新。</span>
            </p>
          )}
        </div>

        {/* Compact Toolbar: Year Dropdown | Season Stats | Series Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs">
          <div className="relative inline-flex items-center">
            <select
              value={season}
              onChange={(e) => {
                setSeason(Number(e.target.value));
                setSelectedMonth(0);
              }}
              aria-label="选择赛季年份"
              className="appearance-none rounded-lg bg-slate-100 hover:bg-slate-200 pl-3 pr-7 py-1.5 font-extrabold text-[#0B1736] focus:outline-none cursor-pointer"
            >
              <option value={2026}>2026年</option>
              <option value={2027}>2027年</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500" />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowStats((v) => !v)}
              className={`inline-flex items-center gap-1 font-bold transition-colors ${
                showStats ? 'text-[#165DFF]' : 'text-slate-700 hover:text-[#165DFF]'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5 text-[#165DFF]" />
              <span>赛季统计</span>
            </button>
            <span className="text-slate-300">|</span>
            <div className="inline-flex items-center gap-1">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={seriesFilter}
                onChange={(e) => setSeriesFilter(e.target.value)}
                aria-label="赛事系列筛选"
                className="bg-transparent font-bold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="ALL">赛事系列：全部</option>
                <option value="MAJORS">总决赛与世界大赛</option>
                <option value="SUPER1000">超级1000</option>
                <option value="SUPER750">超级750</option>
                <option value="SUPER500">超级500</option>
                <option value="SUPER300">超级300</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expandable Season Stats Drawer */}
        {showStats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5 text-center">
            <div className="rounded-xl bg-white p-2.5 border border-slate-100">
              <div className="text-lg font-black text-[#0B1736] tabular-nums">{seasonStats.total}</div>
              <div className="text-[11px] text-slate-500">{season}年收录重点站</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-slate-100">
              <div className="text-lg font-black text-[#0F766E] tabular-nums">{seasonStats.s1000}</div>
              <div className="text-[11px] text-slate-500">Super 1000</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-slate-100">
              <div className="text-lg font-black text-[#C27803] tabular-nums">{seasonStats.s750}</div>
              <div className="text-[11px] text-slate-500">Super 750</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-slate-100">
              <div className="text-lg font-black text-[#B91C1C] tabular-nums">{seasonStats.majors}</div>
              <div className="text-[11px] text-slate-500">总决赛 / 团体 / 世锦赛</div>
            </div>
          </div>
        )}

        {/* Main BadmintonCN-style Tournament Schedule Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {/* Table Top Banner Bar */}
          <div className="bg-gradient-to-r from-[#0B1736] via-[#13295A] to-[#165DFF] px-4 py-2.5 text-center text-sm font-extrabold tracking-wide text-white">
            {season}年世界羽联重点赛事一览表
          </div>

          {/* Highlight Section: Recent & Upcoming Flagship Events */}
          {selectedMonth === 0 && seriesFilter === 'ALL' && (
            <div>
              <div className="bg-slate-100/90 px-4 py-2 text-xs font-bold text-slate-600 border-b border-slate-200/80 flex items-center justify-between">
                <span>近期完赛焦点 & 即将开赛首站</span>
                <span className="text-[11px] font-medium text-slate-400">点击右侧「签表」查看详情</span>
              </div>
              <div className="divide-y divide-slate-100">
                {spotlightTournaments.map((t) => renderTournamentRow(t, true))}
              </div>
            </div>
          )}

          {/* Monthly Grouped Tournament Rows */}
          {groupedByMonth.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500">
              <CalendarDays className="mx-auto h-7 w-7 text-slate-300 mb-2" />
              <p className="font-bold text-slate-700">
                {season}年{selectedMonth > 0 ? `${selectedMonth}月` : ''}暂无该系列重点赛事
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedMonth(0);
                  setSeriesFilter('ALL');
                }}
                className="mt-3 rounded-xl bg-[#165DFF] px-4 py-1.5 text-xs font-bold text-white"
              >
                查看全年赛事
              </button>
            </div>
          ) : (
            groupedByMonth.map(([monthNum, list]) => (
              <div key={monthNum}>
                <div className="bg-slate-100/85 px-4 py-2 text-xs font-extrabold text-slate-600 border-y border-slate-200/80 flex items-center justify-between">
                  <span>{monthNum}月赛事</span>
                  <span className="text-[11px] font-medium text-slate-400">{list.length} 站</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {list.map((t) => renderTournamentRow(t, false))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
