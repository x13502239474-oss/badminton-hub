import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  Clock,
  Newspaper,
  Search,
  Shield,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS } from '../data/lessons';
import { AthleteProvider, EquipmentProvider, ScheduleProvider } from '../providers';

const SUGGESTED_KEYWORDS = [
  '高远球',
  '六点步法',
  '100ZZ',
  '安东森',
  '王祉怡',
  '总决赛',
  '全英',
  '双打轮转',
  '65Z3',
  'BG80',
];

type ResultTab = 'all' | 'lessons' | 'equipment' | 'matches' | 'news' | 'athletes';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [tab, setTab] = useState<ResultTab>('all');

  const { allMatches, allNews, userState, addSearchHistory, clearSearchHistory } = useApp();
  const allEquipment = useMemo(() => EquipmentProvider.getAllEquipment(), []);
  const allAthletes = useMemo(() => AthleteProvider.getAllAthletes(), []);
  const allTournaments = useMemo(() => ScheduleProvider.getTournaments(), []);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return { lessons: [], equipment: [], matches: [], news: [], athletes: [], tournaments: [] };
    }
    return {
      lessons: ALL_LESSONS.filter((l) =>
        `${l.title} ${l.categoryName} ${l.summary} ${l.tags.join(' ')}`.toLowerCase().includes(q)
      ),
      equipment: allEquipment.filter((e) =>
        `${e.nameZh} ${e.brand} ${e.brandZh} ${e.model} ${e.positioning} ${e.shortDesc}`
          .toLowerCase()
          .includes(q)
      ),
      matches: allMatches.filter((m) => {
        const t = ScheduleProvider.getTournamentById(m.tournament_id);
        return `${m.sideA.displayNameZh} ${m.sideA.displayNameEn} ${m.sideB.displayNameZh} ${m.sideB.displayNameEn} ${t?.nameZh || ''} ${t?.nameEn || ''} ${m.roundZh}`
          .toLowerCase()
          .includes(q);
      }),
      news: allNews.filter((n) =>
        `${n.title} ${n.summary} ${n.tags.join(' ')} ${n.category}`.toLowerCase().includes(q)
      ),
      athletes: allAthletes.filter((a) =>
        `${a.nameZh} ${a.nameEn} ${a.countryZh} ${a.association}`.toLowerCase().includes(q)
      ),
      tournaments: allTournaments.filter((t) =>
        `${t.nameZh} ${t.nameEn} ${t.level} ${t.cityZh}`.toLowerCase().includes(q)
      ),
    };
  }, [q, allEquipment, allMatches, allNews, allAthletes, allTournaments]);

  const totalCount =
    results.lessons.length +
    results.equipment.length +
    results.matches.length +
    results.news.length +
    results.athletes.length;

  const triggerSearch = (term: string) => {
    setQuery(term);
    if (term.trim()) {
      setSearchParams({ q: term.trim() }, { replace: true });
      addSearchHistory(term.trim());
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Search Input Bar */}
      <div className="rounded-2xl bg-[#0B1736] p-4 sm:p-6 text-white">
        <h1 className="text-lg sm:text-xl font-extrabold mb-3">全站统一搜索</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            triggerSearch(query);
          }}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入课程、动作、球拍型号、品牌、比赛、赛事、新闻或运动员…"
              className="w-full rounded-xl bg-white px-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#165DFF]"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => triggerSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2.5 text-sm font-bold text-white"
          >
            搜索
          </button>
        </form>

        {/* Suggestions */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-400 mr-1">热门联想：</span>
          {SUGGESTED_KEYWORDS.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => triggerSearch(word)}
              className="rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium text-slate-200"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {!q ? (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Search History */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#0B1736] flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-slate-400" />
                历史搜索
              </h2>
              {userState.searchHistory.length > 0 && (
                <button
                  type="button"
                  onClick={clearSearchHistory}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  清空
                </button>
              )}
            </div>
            {userState.searchHistory.length === 0 ? (
              <p className="text-xs text-slate-400">暂无历史搜索记录</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {userState.searchHistory.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => triggerSearch(h)}
                    className="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {h}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Recent Viewed */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-[#0B1736] mb-3">最近浏览</h2>
            {userState.recentViewed.length === 0 ? (
              <p className="text-xs text-slate-400">浏览课程、装备、比赛或新闻后将自动记录在此</p>
            ) : (
              <div className="space-y-2">
                {userState.recentViewed.slice(0, 6).map((item) => {
                  const href =
                    item.type === 'lesson'
                      ? `/academy/${item.id}`
                      : item.type === 'match'
                      ? `/match/${item.id}`
                      : item.type === 'news'
                      ? `/news/${item.id}`
                      : `/equipment/${item.id}`;
                  return (
                    <Link
                      key={`${item.type}-${item.id}`}
                      to={href}
                      className="flex items-center justify-between rounded-xl bg-slate-50 hover:bg-blue-50/50 px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-slate-700 truncate">{item.title}</span>
                      <span className="shrink-0 ml-2 text-[10px] text-slate-400 uppercase">
                        {item.type}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Result Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { key: 'all' as const, label: `全部 (${totalCount})` },
              { key: 'lessons' as const, label: `教学课程 (${results.lessons.length})` },
              { key: 'equipment' as const, label: `装备 (${results.equipment.length})` },
              { key: 'matches' as const, label: `比赛 (${results.matches.length})` },
              { key: 'news' as const, label: `新闻 (${results.news.length})` },
              { key: 'athletes' as const, label: `运动员 (${results.athletes.length})` },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                  tab === t.key
                    ? 'bg-[#0B1736] text-white'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {totalCount === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
              未找到与「{query}」直接匹配的结果，请尝试缩短关键词或点击上方热门联想词。
            </div>
          ) : (
            <div className="space-y-4">
              {(tab === 'all' || tab === 'lessons') && results.lessons.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <h2 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-[#047857]" />
                    教学课程 ({results.lessons.length})
                  </h2>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {results.lessons.slice(0, tab === 'all' ? 6 : 50).map((l) => (
                      <Link
                        key={l.lesson_id}
                        to={`/academy/${l.lesson_id}`}
                        className="rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3"
                      >
                        <div className="text-xs font-bold text-[#0B1736]">{l.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {l.categoryName} · {l.difficulty} · {l.summary}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {(tab === 'all' || tab === 'equipment') && results.equipment.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <h2 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-[#165DFF]" />
                    专业装备 ({results.equipment.length})
                  </h2>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {results.equipment.map((e) => (
                      <Link
                        key={e.equipment_id}
                        to={`/equipment/${e.equipment_id}`}
                        className="rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3"
                      >
                        <div className="text-xs font-bold text-[#0B1736]">{e.nameZh}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          参考价 ¥{e.referencePriceMin}-{e.referencePriceMax} · {e.positioning}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {(tab === 'all' || tab === 'matches') && results.matches.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <h2 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-[#FF6B2C]" />
                    赛程与比分 ({results.matches.length})
                  </h2>
                  <div className="space-y-2">
                    {results.matches.map((m) => (
                      <Link
                        key={m.match_id}
                        to={`/match/${m.match_id}`}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3 text-xs"
                      >
                        <span className="font-bold text-[#0B1736]">
                          {m.sideA.flag} {m.sideA.displayNameZh} vs {m.sideB.flag} {m.sideB.displayNameZh}
                        </span>
                        <span className="tabular-nums text-slate-500">{m.date}</span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {(tab === 'all' || tab === 'news') && results.news.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <h2 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <Newspaper className="h-4 w-4 text-[#165DFF]" />
                    羽坛新闻 ({results.news.length})
                  </h2>
                  <div className="space-y-2">
                    {results.news.map((n) => (
                      <Link
                        key={n.news_id}
                        to={`/news/${n.news_id}`}
                        className="block rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3"
                      >
                        <div className="text-xs font-bold text-[#0B1736]">{n.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {n.category} · {n.publishedAt.slice(0, 10)} · {n.source}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {(tab === 'all' || tab === 'athletes') && results.athletes.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <h2 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5">
                    <User className="h-4 w-4 text-slate-600" />
                    运动员 ({results.athletes.length})
                  </h2>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {results.athletes.map((a) => (
                      <a
                        key={a.athlete_id}
                        href={a.officialProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3"
                      >
                        <div className="text-xs font-bold text-[#0B1736]">
                          {a.flag} {a.nameZh} ({a.nameEn})
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {a.countryZh} · {a.playStyle}
                        </div>
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
