import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Activity,
  Award,
  BookOpen,
  Bookmark,
  Calendar,
  CheckCircle2,
  Database,
  Download,
  Plus,
  Shield,
  Target,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS, LESSON_CATEGORIES, getLessonById } from '../data/lessons';
import { DATA_SOURCE_AUDIT, EquipmentProvider } from '../providers';
import type { TrainingLog } from '../types/domain';

type ProfileTab = 'overview' | 'logs' | 'collections' | 'data';

export const ProfilePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as ProfileTab) || 'overview';
  const presetFocus = searchParams.get('preset') || '';

  const {
    userState,
    allMatches,
    allNews,
    addTrainingLog,
    deleteTrainingLog,
    updateTrainingGoal,
    exportAllUserData,
    importFullUserBackup,
    importCustomData,
  } = useApp();

  const [activeTab, setActiveTab] = useState<ProfileTab>(initialTab);

  // Training Log Form
  const todayStr = new Date().toISOString().slice(0, 10);
  const [logDate, setLogDate] = useState(todayStr);
  const [logDuration, setLogDuration] = useState(60);
  const [logFocus, setLogFocus] = useState(presetFocus || '正手高远球 + 六点步法');
  const [logReps, setLogReps] = useState('4组 × 25球');
  const [logFeeling, setLogFeeling] = useState<TrainingLog['feeling']>('良好');
  const [logRating, setLogRating] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [logNotes, setLogNotes] = useState('');

  // Goal Editor
  const [goalWeekly, setGoalWeekly] = useState(userState.trainingGoal.weeklySessions);
  const [goalMinutes, setGoalMinutes] = useState(userState.trainingGoal.minutesPerSession);
  const [goalStage, setGoalStage] = useState(userState.trainingGoal.currentStage);
  const [goalSkillsStr, setGoalSkillsStr] = useState(userState.trainingGoal.targetSkills.join('、'));
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Manual Data Import State
  const [customJsonText, setCustomJsonText] = useState('');

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logFocus.trim()) return;
    addTrainingLog({
      date: logDate,
      durationMinutes: Number(logDuration) || 30,
      focusArea: logFocus.trim(),
      repsOrSets: logReps.trim() || '常规训练',
      feeling: logFeeling,
      selfRating: logRating,
      notes: logNotes.trim(),
    });
    setLogNotes('');
    showToast('训练记录已保存至本地 IndexedDB');
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    updateTrainingGoal({
      weeklySessions: Number(goalWeekly) || 3,
      minutesPerSession: Number(goalMinutes) || 60,
      currentStage: goalStage,
      targetSkills: goalSkillsStr
        .split(/[、,，\s]+/)
        .map((s) => s.trim())
        .filter(Boolean),
    });
    showToast('训练目标已更新');
  };

  const handleExportBackup = () => {
    const json = exportAllUserData();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `badminton-hub-backup-${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出本地学习与训练备份文件');
  };

  const handleImportBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importFullUserBackup(String(reader.result || ''));
      showToast(ok ? '数据备份恢复成功！' : '备份文件格式无效，请检查 JSON 内容。');
    };
    reader.readAsText(file);
  };

  const handleImportCustomMatchesOrNews = () => {
    try {
      const parsed = JSON.parse(customJsonText);
      const res = importCustomData(parsed);
      showToast(`导入成功：新增/更新 ${res.addedMatches} 场比赛、${res.addedNews} 条新闻`);
      setCustomJsonText('');
    } catch {
      showToast('JSON 解析失败，请检查格式是否符合 { "matches": [...], "news": [...] }');
    }
  };

  // Compute last 7 days training minutes for chart
  const weeklyChartData = useMemo(() => {
    const days: { date: string; label: string; minutes: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const mins = userState.trainingLogs
        .filter((l) => l.date === iso)
        .reduce((sum, l) => sum + l.durationMinutes, 0);
      days.push({
        date: iso,
        label: iso.slice(5),
        minutes: mins,
      });
    }
    return days;
  }, [userState.trainingLogs]);

  const totalTrainingMinutes = userState.trainingLogs.reduce((s, l) => s + l.durationMinutes, 0);
  const completedCount = userState.completedLessonIds.length;
  const completedPct = Math.round((completedCount / ALL_LESSONS.length) * 100);

  const favLessons = userState.favoriteLessonIds
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const favMatches = allMatches.filter((m) => userState.favoriteMatchIds.includes(m.match_id));
  const favNews = allNews.filter((n) => userState.favoriteNewsIds.includes(n.news_id));
  const myEquipment = userState.myEquipmentIds
    .map((id) => EquipmentProvider.getEquipmentById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const switchTab = (t: ProfileTab) => {
    setActiveTab(t);
    setSearchParams({ tab: t }, { replace: true });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#165DFF] to-[#00D68F] text-white font-extrabold text-xl shadow-md">
                羽
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold">我的羽球成长中心</h1>
                <p className="text-xs text-slate-300 mt-0.5">
                  当前阶段：{userState.trainingGoal.currentStage} · 无需注册账号，数据自动持久化至本地浏览器存储
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <div className="text-lg font-extrabold text-[#00D68F] tabular-nums">{completedCount}</div>
                <div className="text-[10px] text-slate-300">已完成课程</div>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <div className="text-lg font-extrabold text-white tabular-nums">
                  {userState.trainingLogs.length}
                </div>
                <div className="text-[10px] text-slate-300">训练打卡</div>
              </div>
              <div className="rounded-xl bg-white/10 px-3 py-2">
                <div className="text-lg font-extrabold text-[#60A5FA] tabular-nums">
                  {totalTrainingMinutes}m
                </div>
                <div className="text-[10px] text-slate-300">累计训练</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'overview' as const, label: '学习路线与目标', icon: Target },
              { id: 'logs' as const, label: '训练记录与日历', icon: Calendar },
              { id: 'collections' as const, label: '我的收藏与装备', icon: Bookmark },
              { id: 'data' as const, label: '数据备份与接口审计', icon: Database },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => switchTab(id)}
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

      {statusMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#0B1736] text-[#00D68F] px-4 py-2.5 text-xs font-bold shadow-xl border border-white/15">
          {statusMsg}
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 space-y-5">
        {/* TAB 1: Overview & Roadmap & Goal */}
        {activeTab === 'overview' && (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Learning Roadmap */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#165DFF]" />
                  我的 7 阶羽毛球学习路线
                </h2>
                <span className="text-xs font-bold text-[#047857] tabular-nums">
                  总进度 {completedPct}%
                </span>
              </div>
              <div className="space-y-3">
                {LESSON_CATEGORIES.map((cat) => {
                  const lessons = ALL_LESSONS.filter((l) => l.categoryId === cat.id);
                  const done = lessons.filter((l) =>
                    userState.completedLessonIds.includes(l.lesson_id)
                  ).length;
                  const pct = Math.round((done / lessons.length) * 100);
                  return (
                    <div key={cat.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0B1736]">{cat.name}</span>
                        <span className="text-slate-500 tabular-nums">
                          {done} / {lessons.length} 节 ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#165DFF] to-[#00D68F]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <Link
                to="/academy"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#165DFF] hover:underline"
              >
                前往教学中心继续打卡 →
              </Link>
            </div>

            {/* Training Goal Editor + Weekly Chart */}
            <div className="lg:col-span-5 space-y-4">
              <form
                onSubmit={handleSaveGoal}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-[#FF6B2C]" />
                  个人训练目标设置
                </h2>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">每周训练次数</label>
                    <input
                      type="number"
                      min={1}
                      max={14}
                      value={goalWeekly}
                      onChange={(e) => setGoalWeekly(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">每次时长(分钟)</label>
                    <input
                      type="number"
                      min={15}
                      max={240}
                      step={15}
                      value={goalMinutes}
                      onChange={(e) => setGoalMinutes(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    />
                  </div>
                </div>
                <div className="text-xs">
                  <label className="block font-semibold text-slate-600 mb-1">当前学习阶段</label>
                  <select
                    value={goalStage}
                    onChange={(e) => setGoalStage(e.target.value as typeof goalStage)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="零基础入门">零基础入门</option>
                    <option value="基础定型">基础定型</option>
                    <option value="进阶实战">进阶实战</option>
                    <option value="业余高阶">业余高阶</option>
                  </select>
                </div>
                <div className="text-xs">
                  <label className="block font-semibold text-slate-600 mb-1">
                    近期重点打磨技术（顿号或逗号分隔）
                  </label>
                  <input
                    type="text"
                    value={goalSkillsStr}
                    onChange={(e) => setGoalSkillsStr(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0B1736] hover:bg-[#13234D] py-2 text-xs font-bold text-white"
                >
                  保存训练目标
                </button>
              </form>

              {/* 7-day Training Duration Chart */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-xs font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-3">
                  <Activity className="h-4 w-4 text-[#047857]" />
                  近 7 天训练时长统计（分钟）
                </h3>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyChartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                      <Tooltip />
                      <Bar dataKey="minutes" name="训练时长(分)" fill="#165DFF" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Training Logs & Calendar */}
        {activeTab === 'logs' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <form
              onSubmit={handleAddLog}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-xs h-fit"
            >
              <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
                <Plus className="h-4 w-4 text-[#165DFF]" />
                新增训练打卡记录
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">训练日期</label>
                  <input
                    type="date"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">训练时长(分钟)</label>
                  <input
                    type="number"
                    min={5}
                    max={300}
                    value={logDuration}
                    onChange={(e) => setLogDuration(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">训练项目</label>
                <input
                  type="text"
                  value={logFocus}
                  onChange={(e) => setLogFocus(e.target.value)}
                  placeholder="如：正手高远球、六点步法、双打对抗"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">训练次数/组数</label>
                  <input
                    type="text"
                    value={logReps}
                    onChange={(e) => setLogReps(e.target.value)}
                    placeholder="如：4组×20球"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">身体感受</label>
                  <select
                    value={logFeeling}
                    onChange={(e) => setLogFeeling(e.target.value as TrainingLog['feeling'])}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="极佳">极佳</option>
                    <option value="良好">良好</option>
                    <option value="一般">一般</option>
                    <option value="偏累">偏累</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  自评打分 ({logRating} / 5 星)
                </label>
                <div className="flex gap-1.5">
                  {([1, 2, 3, 4, 5] as const).map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setLogRating(star)}
                      className={`flex-1 rounded-lg py-1.5 font-bold border ${
                        logRating >= star
                          ? 'border-[#165DFF] bg-blue-50 text-[#165DFF]'
                          : 'border-slate-200 text-slate-400'
                      }`}
                    >
                      {star} ★
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">复盘备注</label>
                <textarea
                  rows={3}
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="记录本场动作亮点、失误点或下次要改进的细节…"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] py-2.5 text-xs font-bold text-white"
              >
                保存训练记录
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              <h2 className="text-base font-extrabold text-[#0B1736]">
                历史训练日志 ({userState.trainingLogs.length} 条)
              </h2>
              {userState.trainingLogs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                  还没有训练打卡记录，填写左侧表单记录你的第一场羽毛球训练吧！
                </div>
              ) : (
                userState.trainingLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-[#165DFF] tabular-nums">{log.date}</span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 tabular-nums">
                          {log.durationMinutes} 分钟
                        </span>
                        <span className="rounded bg-emerald-50 px-2 py-0.5 font-semibold text-[#047857]">
                          状态：{log.feeling}
                        </span>
                        <span className="text-orange-500 font-bold">{'★'.repeat(log.selfRating)}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[#0B1736]">{log.focusArea}</h3>
                      <p className="text-xs text-slate-500">量纲：{log.repsOrSets}</p>
                      {log.notes && (
                        <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2 mt-1">
                          {log.notes}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTrainingLog(log.id)}
                      className="text-slate-400 hover:text-red-500 p-1"
                      aria-label="删除记录"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Collections & My Gear */}
        {activeTab === 'collections' && (
          <div className="grid gap-4 md:grid-cols-2">
            {/* My Equipment Bag */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-[#165DFF]" />
                我的装备包 ({myEquipment.length})
              </h2>
              {myEquipment.length === 0 ? (
                <p className="text-xs text-slate-400">
                  暂无收录装备，前往 <Link to="/equipment" className="text-[#165DFF] underline">装备数据库</Link> 添加你的主力战拍与球鞋。
                </p>
              ) : (
                myEquipment.map((eq) => (
                  <Link
                    key={eq.equipment_id}
                    to={`/equipment/${eq.equipment_id}`}
                    className="block rounded-xl bg-slate-50 hover:bg-blue-50/50 p-3 text-xs"
                  >
                    <div className="font-bold text-[#0B1736]">{eq.nameZh}</div>
                    <div className="text-slate-500 mt-0.5">{eq.positioning}</div>
                  </Link>
                ))
              )}
            </div>

            {/* Favorite Lessons */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#047857]" />
                收藏课程 ({favLessons.length})
              </h2>
              {favLessons.length === 0 ? (
                <p className="text-xs text-slate-400">暂未收藏课程</p>
              ) : (
                favLessons.map((l) => (
                  <Link
                    key={l.lesson_id}
                    to={`/academy/${l.lesson_id}`}
                    className="block rounded-xl bg-slate-50 hover:bg-emerald-50/50 p-3 text-xs"
                  >
                    <div className="font-bold text-[#0B1736]">{l.title}</div>
                    <div className="text-slate-500 mt-0.5">{l.categoryName} · {l.difficulty}</div>
                  </Link>
                ))
              )}
            </div>

            {/* Favorite Matches */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-[#0B1736]">收藏赛事 ({favMatches.length})</h2>
              {favMatches.length === 0 ? (
                <p className="text-xs text-slate-400">暂未收藏比赛</p>
              ) : (
                favMatches.map((m) => (
                  <Link
                    key={m.match_id}
                    to={`/match/${m.match_id}`}
                    className="block rounded-xl bg-slate-50 hover:bg-blue-50/50 p-3 text-xs"
                  >
                    <div className="font-bold text-[#0B1736]">
                      {m.sideA.flag} {m.sideA.displayNameZh} vs {m.sideB.flag} {m.sideB.displayNameZh}
                    </div>
                    <div className="text-slate-500 mt-0.5 tabular-nums">{m.date} · {m.roundZh}</div>
                  </Link>
                ))
              )}
            </div>

            {/* Favorite News */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-sm font-extrabold text-[#0B1736]">收藏新闻 ({favNews.length})</h2>
              {favNews.length === 0 ? (
                <p className="text-xs text-slate-400">暂未收藏新闻</p>
              ) : (
                favNews.map((n) => (
                  <Link
                    key={n.news_id}
                    to={`/news/${n.news_id}`}
                    className="block rounded-xl bg-slate-50 hover:bg-blue-50/50 p-3 text-xs"
                  >
                    <div className="font-bold text-[#0B1736]">{n.title}</div>
                    <div className="text-slate-500 mt-0.5">{n.source} · {n.publishedAt.slice(0, 10)}</div>
                  </Link>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Data Backup, Manual Importer & Third-Party API Audit Report */}
        {activeTab === 'data' && (
          <div className="space-y-5">
            {/* Backup & Restore */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-[#0B1736]">本地个人数据导出与恢复</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  包含你的 81 节课程进度、所有收藏、装备对比栏、训练记录与目标。支持导出为 JSON 文件备份或在新设备恢复。
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    导出 JSON 备份
                  </button>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
                    <Upload className="h-3.5 w-3.5" />
                    导入 JSON 恢复
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportBackupFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Manual Maintenance Importer for Matches/News */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                <h2 className="text-sm font-extrabold text-[#0B1736]">手动维护 / 导入赛程与新闻 JSON</h2>
                <p className="text-xs text-slate-500">
                  在无官方付费实时接口时，可按统一数据模型粘贴核实的新比赛或新闻 JSON（格式：<code className="bg-slate-100 px-1 rounded">{`{"matches":[], "news":[]}`}</code>）。
                </p>
                <textarea
                  rows={3}
                  value={customJsonText}
                  onChange={(e) => setCustomJsonText(e.target.value)}
                  placeholder='{"matches": [], "news": []}'
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={handleImportCustomMatchesOrNews}
                  disabled={!customJsonText.trim()}
                  className="rounded-xl bg-[#0B1736] hover:bg-[#13234D] disabled:opacity-40 px-4 py-2 text-xs font-bold text-white"
                >
                  解析并导入本地数据层
                </button>
              </div>
            </div>

            {/* Transparent Third-Party Data Interface Audit Report */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                  第三方数据接口实测核查与合规说明
                </h2>
                <span className="text-xs text-slate-400">实测日期：2026-12-16</span>
              </div>
              <div className="space-y-3">
                {DATA_SOURCE_AUDIT.map((row) => (
                  <div
                    key={row.targetSource}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-[#0B1736]">{row.targetSource}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          row.status === 'active_verified'
                            ? 'bg-emerald-100 text-[#047857]'
                            : row.status === 'fallback_manual'
                            ? 'bg-blue-100 text-[#165DFF]'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {row.status === 'active_verified'
                          ? '已合规接入外链'
                          : row.status === 'fallback_manual'
                          ? '自动同步预留 + 人工核实'
                          : '无公开授权接口（合规降级）'}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">实测原因：</strong>
                      {row.reason}
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">当前方案：</strong>
                      {row.fallbackStrategy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
