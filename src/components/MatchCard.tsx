import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Bookmark, ChevronRight, Radio, Tv } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScheduleProvider } from '../providers';
import { DISCIPLINE_LABELS, MATCH_STATUS_LABELS } from '../types/domain';
import type { Match } from '../types/domain';

const STATUS_BADGE: Record<Match['status'], string> = {
  live: 'bg-[#00D68F]/15 text-[#047857] border-[#00D68F]/40',
  upcoming: 'bg-blue-50 text-[#165DFF] border-blue-200',
  finished: 'bg-slate-100 text-slate-600 border-slate-200',
  retired: 'bg-orange-50 text-orange-700 border-orange-200',
  walkover: 'bg-orange-50 text-orange-700 border-orange-200',
  no_live_data: 'bg-slate-100 text-slate-500 border-slate-200',
};

const LEVEL_COLOR: Record<string, string> = {
  'World Tour Finals': 'bg-[#FF6B2C] text-white',
  'Super 1000': 'bg-[#0B1736] text-white',
  'Super 750': 'bg-[#165DFF] text-white',
  'Super 500': 'bg-sky-600 text-white',
  'Super 300': 'bg-slate-700 text-white',
};

export const MatchCard: React.FC<{
  match: Match;
  compact?: boolean;
}> = ({ match, compact = false }) => {
  const { userState, toggleMatchFavorite } = useApp();
  const tournament = ScheduleProvider.getTournamentById(match.tournament_id);
  const isFav = userState.favoriteMatchIds.includes(match.match_id);

  return (
    <div className="group rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(11,23,54,0.04)] hover:border-[#165DFF]/40 hover:shadow-md transition-all overflow-hidden">
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[11px]">
        <div className="flex items-center gap-1.5 min-w-0">
          {tournament && (
            <span
              className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${
                LEVEL_COLOR[tournament.level] || 'bg-slate-700 text-white'
              }`}
            >
              {tournament.level === 'World Tour Finals' ? '总决赛' : tournament.level}
            </span>
          )}
          <span className="truncate font-semibold text-slate-700">
            {tournament?.nameZh || match.tournament_id}
          </span>
          <span className="shrink-0 text-slate-400">·</span>
          <span className="shrink-0 font-medium text-[#165DFF]">
            {DISCIPLINE_LABELS[match.discipline]} {match.roundZh}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STATUS_BADGE[match.status]}`}
          >
            {match.status === 'live' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D68F] animate-pulse" />
            )}
            {MATCH_STATUS_LABELS[match.status]}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleMatchFavorite(match.match_id);
            }}
            className={`p-1 rounded-md transition-colors ${
              isFav ? 'text-[#FF6B2C] bg-orange-50' : 'text-slate-400 hover:text-slate-600'
            }`}
            aria-label={isFav ? '取消收藏比赛' : '收藏比赛'}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Scoreboard Body */}
      <Link to={`/match/${match.match_id}`} className="block px-3.5 py-3">
        <div className="space-y-2">
          {/* Side A */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base leading-none shrink-0">{match.sideA.flag}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`truncate text-sm ${
                      match.winnerSide === 'A'
                        ? 'font-bold text-[#0B1736]'
                        : 'font-medium text-slate-700'
                    }`}
                  >
                    {match.sideA.displayNameZh}
                  </span>
                  <span className="shrink-0 rounded bg-slate-100 px-1 py-0.5 text-[10px] font-semibold text-slate-500">
                    {match.sideA.association}
                  </span>
                  {match.winnerSide === 'A' && (
                    <span className="shrink-0 text-[10px] font-bold text-[#047857] bg-[#00D68F]/15 px-1.5 py-0.5 rounded">
                      胜
                    </span>
                  )}
                </div>
                {!compact && (
                  <p className="truncate text-[11px] text-slate-400">{match.sideA.displayNameEn}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
              {match.scores.length > 0 ? (
                match.scores.map((g) => (
                  <span
                    key={g.game}
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${
                      g.scoreA > g.scoreB
                        ? 'bg-[#0B1736] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {g.scoreA}
                  </span>
                ))
              ) : (
                <span className="text-xs font-medium text-slate-400">--</span>
              )}
            </div>
          </div>

          {/* Side B */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base leading-none shrink-0">{match.sideB.flag}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`truncate text-sm ${
                      match.winnerSide === 'B'
                        ? 'font-bold text-[#0B1736]'
                        : 'font-medium text-slate-700'
                    }`}
                  >
                    {match.sideB.displayNameZh}
                  </span>
                  <span className="shrink-0 rounded bg-slate-100 px-1 py-0.5 text-[10px] font-semibold text-slate-500">
                    {match.sideB.association}
                  </span>
                  {match.winnerSide === 'B' && (
                    <span className="shrink-0 text-[10px] font-bold text-[#047857] bg-[#00D68F]/15 px-1.5 py-0.5 rounded">
                      胜
                    </span>
                  )}
                </div>
                {!compact && (
                  <p className="truncate text-[11px] text-slate-400">{match.sideB.displayNameEn}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
              {match.scores.length > 0 ? (
                match.scores.map((g) => (
                  <span
                    key={g.game}
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${
                      g.scoreB > g.scoreA
                        ? 'bg-[#0B1736] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {g.scoreB}
                  </span>
                ))
              ) : (
                <span className="text-xs font-medium text-slate-400">--</span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-3.5 py-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-2 tabular-nums">
          <span>{match.date}</span>
          <span>{match.scheduledTime}</span>
          {match.court && <span className="hidden sm:inline text-slate-400">· {match.court}</span>}
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            to={`/match/${match.match_id}?tab=live`}
            className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-1 font-semibold text-[#165DFF] hover:bg-blue-100"
          >
            <Radio className="h-3 w-3" />
            <span>图文</span>
          </Link>
          {match.stats && (
            <Link
              to={`/match/${match.match_id}?tab=stats`}
              className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-slate-200"
            >
              <BarChart3 className="h-3 w-3" />
              <span>数据</span>
            </Link>
          )}
          <Link
            to={`/match/${match.match_id}?tab=watch`}
            className="hidden sm:inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-slate-200"
          >
            <Tv className="h-3 w-3" />
            <span>观看</span>
          </Link>
          <Link
            to={`/match/${match.match_id}`}
            className="inline-flex items-center font-semibold text-slate-600 hover:text-[#165DFF]"
          >
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
