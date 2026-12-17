import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Flame,
  GraduationCap,
  Newspaper,
  Radio,
  Shield,
  Sparkles,
  Trophy,
  Tv,
} from 'lucide-react';
import { EquipmentVisual } from '../components/EquipmentVisual';
import { MatchCard } from '../components/MatchCard';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS, getLessonById } from '../data/lessons';
import { EquipmentProvider, ScheduleProvider } from '../providers';

const QUICK_TECH_ACTIONS = [
  { id: 'les-str-01', label: '正手高远球', tag: '发力核心' },
  { id: 'les-ftw-11', label: '六点步法', tag: '米字跑位' },
  { id: 'les-beg-12', label: '反手发球', tag: '前三拍' },
  { id: 'les-str-05', label: '正手杀球', tag: '重杀下压' },
  { id: 'les-str-10', label: '网前搓球', tag: '旋转滚网' },
  { id: 'les-dbl-04', label: '双打攻防转换', tag: '轮转配合' },
];

export const HomePage: React.FC = () => {
  const { allMatches, allNews, userState } = useApp();

  // Strictly derived from shared providers (zero duplicate fake home data!)
  const featuredMatches = useMemo(() => allMatches.filter((m) => m.featured).slice(0, 4), [allMatches]);
  const liveMatches = useMemo(() => allMatches.filter((m) => m.status === 'live'), [allMatches]);
  const upcomingMatches = useMemo(
    () => allMatches.filter((m) => m.status === 'upcoming' || m.status === 'no_live_data').slice(0, 3),
    [allMatches]
  );
  const topNews = useMemo(() => allNews.slice(0, 5), [allNews]);
  const hotEquipment = useMemo(() => EquipmentProvider.getAllEquipment().slice(0, 4), []);
  const spotlightTournaments = useMemo(
    () => ScheduleProvider.getTournaments().slice(0, 3),
    []
  );

  const completedCount = userState.completedLessonIds.length;
  const progressPct = Math.round((completedCount / ALL_LESSONS.length) * 100);
  const recentLesson = userState.recentLessonIds[0]
    ? getLessonById(userState.recentLessonIds[0])
    : ALL_LESSONS[0];
  const latestLog = userState.trainingLogs[0];

  return (
    <div className="min-h-screen">
      {/* 1. Pro Sports Broadcast Hero Banner */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-9">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-[#00D68F]">
                <Flame className="h-3.5 w-3.5 text-[#FF6B2C]" />
                <span>2026 杭州总决赛完整核实战报已上线 · 2027 马来西亚 Super 1000 赛历就绪</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                羽球学院 <span className="text-[#60A5FA]">Badminton Hub</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                专为中文羽毛球爱好者打造的一站式平台：81 节结构化系统教学、官方核实装备数据库、BWF Super 300+ 赛程比分与图文直播、羽坛权威新闻及本地训练管理。
              </p>

              {/* Prominent Primary Actions including Free/Official Watch Entry */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  to="/schedule"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#165DFF]/25"
                >
                  <Radio className="h-4 w-4" />
                  <span>赛程与图文直播</span>
                </Link>
                <Link
                  to="/watch"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B2C] hover:bg-[#EA580C] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#FF6B2C]/25"
                >
                  <Tv className="h-4 w-4" />
                  <span>官方免费/公开赛事观看</span>
                </Link>
                <Link
                  to="/academy"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white"
                >
                  <GraduationCap className="h-4 w-4 text-[#00D68F]" />
                  <span>81 节教学课</span>
                </Link>
              </div>
            </div>

            {/* Right Live Status & Personal Progress Quick Widget */}
            <div className="lg:col-span-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl bg-[#13234D]/95 border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        liveMatches.length > 0 ? 'bg-[#00D68F] animate-pulse' : 'bg-slate-400'
                      }`}
                    />
                    正在进行的比赛
                  </span>
                  <Link to="/schedule" className="text-[#60A5FA] hover:underline font-semibold">
                    赛程中心 →
                  </Link>
                </div>
                {liveMatches.length > 0 ? (
                  <p className="text-xs text-[#00D68F] font-semibold">
                    当前有 {liveMatches.length} 场正在进行的实时比赛
                  </p>
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    当前暂无正在进行的巡回赛（休赛期，状态：<span className="text-white font-semibold">暂无实时数据</span>）。2026 年终总决赛五项核实决赛战果与 2027 马来西亚 Super 1000 赛历已就绪。
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-[#13234D]/95 border border-white/10 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-200">最近学习与训练</span>
                    <span className="font-bold text-[#00D68F] tabular-nums">
                      {completedCount}/81 ({progressPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-2">
                    <div
                      style={{ width: `${progressPct}%` }}
                      className="h-full bg-[#00D68F]"
                    />
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">
                    {latestLog
                      ? `上次训练：${latestLog.date} ${latestLog.focusArea} (${latestLog.durationMinutes}m)`
                      : `推荐继续：${recentLesson?.title || '正手握拍'}`}
                  </div>
                </div>
                <Link
                  to="/profile?tab=logs"
                  className="shrink-0 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-white"
                >
                  打卡
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-8">
        {/* 2. Featured Matches & Scoreboard Section (from MatchProvider) */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1736] flex items-center gap-2">
                <Trophy className="h-5 w-5 text-[#FF6B2C]" />
                焦点赛事与核实比分
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                同步自赛程数据中心 · 点击任意比赛直达每局比分、图文直播、技术图表与赛后报道
              </p>
            </div>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-0.5 text-xs font-bold text-[#165DFF] hover:underline shrink-0"
            >
              全部赛程 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3.5 md:grid-cols-2">
            {featuredMatches.map((m) => (
              <MatchCard key={m.match_id} match={m} />
            ))}
          </div>
        </section>

        {/* 3. Main Split: Latest Super 300+ News + Upcoming Schedule & Tournament Spotlight */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* News Editorial Column (7 cols) */}
          <div className="lg:col-span-7 min-w-0 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1736] flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-[#165DFF]" />
                最新羽坛新闻（Super 300+ 优先）
              </h2>
              <Link
                to="/news"
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#165DFF] hover:underline"
              >
                进入新闻中心 <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              {topNews.map((article, idx) => (
                <Link
                  key={article.news_id}
                  to={`/news/${article.news_id}`}
                  className="block p-4 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-center gap-2 text-[11px] mb-1">
                    {idx === 0 && (
                      <span className="rounded bg-[#FF6B2C] px-1.5 py-0.5 font-bold text-white">
                        头条
                      </span>
                    )}
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 font-bold text-[#165DFF]">
                      {article.category}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {article.publishedAt.slice(0, 10)}
                    </span>
                    <span className="text-slate-400 truncate">· {article.source}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0B1736] leading-snug">
                    {article.title}
                  </h3>
                  {idx === 0 && (
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Major Tournament Spotlight + Upcoming Fixtures (5 cols) */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            {/* Tournament Spotlight */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-[#FF6B2C]" />
                  重要赛事专题
                </h3>
                <Link to="/schedule" className="text-xs font-semibold text-[#165DFF] hover:underline">
                  年度赛历
                </Link>
              </div>
              <div className="space-y-2.5">
                {spotlightTournaments.map((t) => (
                  <Link
                    key={t.tournament_id}
                    to={`/tournament/${t.tournament_id}`}
                    className="block rounded-xl border border-slate-100 bg-slate-50/80 hover:border-[#165DFF]/40 p-3 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#0B1736]">{t.nameZh}</span>
                      <span className="shrink-0 rounded bg-[#0F766E] px-2 py-0.5 text-[10px] font-bold text-white">
                        签表
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                      <span>{t.levelLabelZh} · {t.cityZh}</span>
                      <span>{t.startDate} ~ {t.endDate}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Upcoming Fixtures */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#0B1736]">即将开赛预告</h3>
              {upcomingMatches.map((um) => {
                const t = ScheduleProvider.getTournamentById(um.tournament_id);
                return (
                  <Link
                    key={um.match_id}
                    to={`/match/${um.match_id}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 hover:bg-blue-50/50 px-3 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#0B1736] truncate">{t?.nameZh}</div>
                      <div className="text-[11px] text-slate-500">{um.roundZh}</div>
                    </div>
                    <span className="shrink-0 ml-2 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-bold text-[#165DFF] tabular-nums">
                      {um.date}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Quick Technical Action Launchpad + Popular Academy Courses */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1736] flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#047857]" />
                热门教学与技术动作直达
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                全站 7 大体系 81 节完整课程 · 配高清矢量场地与发力分解图，离线可用
              </p>
            </div>
            <Link
              to="/academy"
              className="inline-flex items-center gap-0.5 text-xs font-bold text-[#165DFF] hover:underline"
            >
              全部 81 节课程 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {QUICK_TECH_ACTIONS.map((act) => (
              <Link
                key={act.id}
                to={`/academy/${act.id}`}
                className="rounded-xl border border-slate-200 bg-slate-50/70 hover:border-[#165DFF] hover:bg-blue-50/40 p-3 transition-all group"
              >
                <span className="inline-block rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-[#047857]">
                  {act.tag}
                </span>
                <div className="mt-1.5 text-xs sm:text-sm font-extrabold text-[#0B1736] group-hover:text-[#165DFF]">
                  {act.label}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Hot Equipment Database Spotlight */}
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1736] flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#165DFF]" />
                热门装备与最新测评参考
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                官方核实参数 · 支持 2-4 款球拍并排对比与个性化选拍助手
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/equipment"
                className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#165DFF] hover:bg-blue-100"
              >
                <Sparkles className="h-3.5 w-3.5" />
                选拍助手
              </Link>
              <Link
                to="/equipment"
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#165DFF] hover:underline"
              >
                装备数据库 <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {hotEquipment.map((item) => (
              <Link
                key={item.equipment_id}
                to={`/equipment/${item.equipment_id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-3 hover:border-[#165DFF]/50 hover:shadow-md transition-all"
              >
                <EquipmentVisual item={item} />
                <div className="mt-2.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1736] group-hover:text-[#165DFF] truncate">
                    {item.nameZh}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                    {item.positioning}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#165DFF] tabular-nums">
                      ¥{item.referencePriceMin}-{item.referencePriceMax}
                    </span>
                    <span className="text-[10px] text-slate-400">参考价</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Personal Training Shortcut Strip */}
        <section className="rounded-2xl bg-gradient-to-r from-[#0B1736] to-[#165DFF] p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00D68F]">
              <Activity className="h-4 w-4" />
              <span>个人训练管理（本地离线持久化）</span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold">
              记录每一次多球与实战复盘，看得见的涨球轨迹
            </h2>
            <p className="text-xs text-blue-100">
              目标：每周 {userState.trainingGoal.weeklySessions} 次 × {userState.trainingGoal.minutesPerSession} 分钟 · 支持 JSON 备份导出
            </p>
          </div>
          <Link
            to="/profile?tab=logs"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-[#0B1736] hover:bg-blue-50 px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-sm"
          >
            <span>记一笔训练日志</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};
