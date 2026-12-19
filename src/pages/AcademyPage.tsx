import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Compass,
  Play,
  Search,
  Sparkles,
  Tv,
  X,
} from 'lucide-react';
import { LessonThumbSvg } from '../components/InteractiveLessonStage';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS, getLessonById } from '../data/lessons';
import type { Lesson, LessonCategoryId } from '../types/domain';

interface StageConfig {
  id: 'stage1' | 'stage2' | 'stage3' | 'stage4';
  stepNum: string;
  title: string;
  subtitle: string;
  badge?: string;
  categories: LessonCategoryId[];
}

const LEARNING_STAGES: StageConfig[] = [
  {
    id: 'stage1',
    stepNum: '第 1 阶段',
    title: '零基础入门',
    subtitle: '懂规则 · 会握拍 · 能发球对打',
    badge: '新手先学',
    categories: ['beginner'],
  },
  {
    id: 'stage2',
    stepNum: '第 2 阶段',
    title: '核心基本功',
    subtitle: '基础击球 (15) + 步法跑位 (15)',
    categories: ['basic_strokes', 'footwork'],
  },
  {
    id: 'stage3',
    stepNum: '第 3 阶段',
    title: '实战与战术',
    subtitle: '进阶 (9) · 单打 (8) · 双打 (10)',
    categories: ['advanced', 'singles_tactics', 'doubles_tactics'],
  },
  {
    id: 'stage4',
    stepNum: '第 4 阶段',
    title: '专项训练课',
    subtitle: '球馆多球与实战提分套餐',
    categories: ['drills'],
  },
];

interface SubChapter {
  heading: string;
  tip: string;
  lessons: Lesson[];
}

function buildStageChapters(stageId: StageConfig['id']): SubChapter[] {
  if (stageId === 'stage1') {
    const beg = ALL_LESSONS.filter((l) => l.categoryId === 'beginner');
    return [
      {
        heading: '1.1 先看懂场地和比赛规则',
        tip: '上场前 10 分钟必看：认识界线、发球区和 21 分制',
        lessons: beg.slice(0, 5),
      },
      {
        heading: '1.2 学会正确握拍与准备姿势',
        tip: '告别苍蝇拍，建立正确发力与防伤基础',
        lessons: beg.slice(5, 10),
      },
      {
        heading: '1.3 学会发球就能上场对打',
        tip: '掌握正反手发球、接发与连贯拉球',
        lessons: beg.slice(10, 14),
      },
    ];
  }
  if (stageId === 'stage2') {
    return [
      {
        heading: '2.1 基础击球技术（15 课）',
        tip: '从正手高远球起步，逐一掌握吊、杀、挑、搓、推、抽、接杀',
        lessons: ALL_LESSONS.filter((l) => l.categoryId === 'basic_strokes'),
      },
      {
        heading: '2.2 步法与全场跑位（15 课）',
        tip: '启动步 + 护膝弓箭步 + 六点米字步，跑到位才能打好球',
        lessons: ALL_LESSONS.filter((l) => l.categoryId === 'footwork'),
      },
    ];
  }
  if (stageId === 'stage3') {
    return [
      {
        heading: '3.1 进阶技术（9 课）',
        tip: '跳杀、劈杀、反手后场、假动作与变速控场',
        lessons: ALL_LESSONS.filter((l) => l.categoryId === 'advanced'),
      },
      {
        heading: '3.2 单打战术（8 课）',
        tip: '动态回中、四方球拉吊突击与关键分策略',
        lessons: ALL_LESSONS.filter((l) => l.categoryId === 'singles_tactics'),
      },
      {
        heading: '3.3 双打战术（10 课）',
        tip: '前后进攻、左右平行防守、发接发与轮转配合',
        lessons: ALL_LESSONS.filter((l) => l.categoryId === 'doubles_tactics'),
      },
    ];
  }
  return [
    {
      heading: '4.1 球馆专项跟练套餐（10 课）',
      tip: '直接照着练：发球、高远、杀防、步法与单双打结构化训练课',
      lessons: ALL_LESSONS.filter((l) => l.categoryId === 'drills'),
    },
  ];
}

export const AcademyPage: React.FC = () => {
  const { userState, toggleLessonComplete } = useApp();
  const [activeStage, setActiveStage] = useState<StageConfig['id']>('stage1');
  const [searchTerm, setSearchTerm] = useState('');

  const completedSet = useMemo(
    () => new Set(userState.completedLessonIds),
    [userState.completedLessonIds]
  );

  const progressPct = Math.round((completedSet.size / ALL_LESSONS.length) * 100);

  // Recommend next uncompleted lesson in order (starts at Lesson #1 for brand-new beginners)
  const nextRecommended = useMemo(() => {
    const firstUnfinished = ALL_LESSONS.find((l) => !completedSet.has(l.lesson_id));
    if (userState.recentLessonIds[0]) {
      const recent = getLessonById(userState.recentLessonIds[0]);
      if (recent && !completedSet.has(recent.lesson_id)) return recent;
    }
    return firstUnfinished || ALL_LESSONS[0];
  }, [completedSet, userState.recentLessonIds]);

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return null;
    return ALL_LESSONS.filter((l) =>
      `${l.title} ${l.categoryName} ${l.tags.join(' ')}`.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const chapters = useMemo(() => buildStageChapters(activeStage), [activeStage]);

  const renderLessonItem = (lesson: Lesson) => {
    const isDone = completedSet.has(lesson.lesson_id);
    return (
      <div
        key={lesson.lesson_id}
        className={`flex items-center gap-3 rounded-2xl border bg-white p-2.5 sm:p-3 transition-all ${
          isDone
            ? 'border-[#00D68F]/60 bg-emerald-50/20'
            : 'border-slate-200 hover:border-[#165DFF]/50 hover:shadow-xs'
        }`}
      >
        {/* Left Visual Real-Court Thumbnail */}
        <Link
          to={`/academy/${lesson.lesson_id}`}
          className="relative w-24 h-14 sm:w-28 sm:h-16 shrink-0 rounded-xl overflow-hidden block"
        >
          <LessonThumbSvg lessonId={lesson.lesson_id} type={lesson.diagramType} />
          <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.2 text-[10px] font-bold text-[#00D68F] tabular-nums">
            第{lesson.order}课
          </span>
        </Link>

        {/* Middle Clean Info (Minimal text, instant scan) */}
        <Link to={`/academy/${lesson.lesson_id}`} className="min-w-0 flex-1 group">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B1736] group-hover:text-[#165DFF] truncate">
              {lesson.title}
            </h3>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-50 px-1.5 py-0.5 font-semibold text-[#047857]">
              <Sparkles className="h-3 w-3" />
              动态图解
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-md bg-blue-50 px-1.5 py-0.5 font-semibold text-[#165DFF]">
              <Tv className="h-3 w-3" />
              站内视频
            </span>
            <span className="inline-flex items-center gap-0.5 text-slate-400 tabular-nums">
              <Clock className="h-3 w-3" />
              {lesson.durationMinutes}分钟
            </span>
          </div>
        </Link>

        {/* Right Checkmark + Go Arrow */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.lesson_id)}
            className={`p-1.5 rounded-lg transition-colors ${
              isDone ? 'text-[#047857] bg-emerald-50' : 'text-slate-300 hover:text-[#165DFF]'
            }`}
            aria-label={isDone ? '取消已完成' : '标记已学完'}
            title={isDone ? '已学完' : '点击标记学完'}
          >
            {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
          </button>
          <Link
            to={`/academy/${lesson.lesson_id}`}
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 hover:bg-[#165DFF] text-slate-500 hover:text-white transition-colors"
            aria-label={`进入${lesson.title}`}
          >
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      {/* Clean Beginner-First Header */}
      <section className="bg-[#0B1736] text-white border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 sm:py-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00D68F]">
                <Compass className="h-4 w-4" />
                <span>新手从零到实战 · 4 步清晰路线（共 81 课）</span>
              </div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight">羽毛球教学中心</h1>
            </div>

            {/* Single Clean Search Box */}
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="找动作（如：握拍、高远球、步法）"
                className="w-full rounded-xl bg-white/10 border border-white/15 pl-9 pr-8 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#00D68F] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="清空搜索"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Highlighted "Start Here / Continue Next" Guided Action Card */}
          <div className="rounded-2xl bg-gradient-to-r from-[#165DFF] to-[#0E4AD8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-bold text-blue-100">
                <span className="rounded bg-white/20 px-2 py-0.5 text-white">
                  {completedSet.size === 0 ? '新手第 1 步推荐' : '推荐下一课'}
                </span>
                <span className="tabular-nums">
                  当前进度 {completedSet.size} / {ALL_LESSONS.length} 课 ({progressPct}%)
                </span>
              </div>
              <div className="text-base sm:text-lg font-black text-white truncate">
                第 {nextRecommended.order} 课 · {nextRecommended.title}
              </div>
            </div>
            <Link
              to={`/academy/${nextRecommended.lesson_id}`}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white text-[#0B1736] hover:bg-blue-50 px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-xs"
            >
              <Play className="h-4 w-4 fill-current text-[#165DFF]" />
              <span>立即跟练</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 space-y-5">
        {searchResults ? (
          /* Instant Search Mode */
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#0B1736]">
                搜索「{searchTerm}」找到 {searchResults.length} 节课程
              </h2>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-xs font-bold text-[#165DFF] hover:underline"
              >
                返回 4 阶段路线
              </button>
            </div>
            {searchResults.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                没有找到相关动作，试试搜索「握拍」「发球」「高远球」「步法」或「杀球」。
              </div>
            ) : (
              <div className="grid gap-2.5 md:grid-cols-2">
                {searchResults.map(renderLessonItem)}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 4-Step Guided Learning Stage Selector (Crystal Clear!) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {LEARNING_STAGES.map((stage) => {
                const stageLessons = ALL_LESSONS.filter((l) =>
                  stage.categories.includes(l.categoryId)
                );
                const stageDone = stageLessons.filter((l) =>
                  completedSet.has(l.lesson_id)
                ).length;
                const isSelected = activeStage === stage.id;
                const pct = Math.round((stageDone / stageLessons.length) * 100);

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStage(stage.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'border-[#165DFF] bg-[#0B1736] text-white shadow-md'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[11px] font-extrabold ${
                            isSelected ? 'text-[#00D68F]' : 'text-[#165DFF]'
                          }`}
                        >
                          {stage.stepNum}
                        </span>
                        {stage.badge && (
                          <span className="rounded-full bg-[#FF6B2C] px-2 py-0.2 text-[10px] font-bold text-white">
                            {stage.badge}
                          </span>
                        )}
                      </div>
                      <div
                        className={`mt-1 text-sm sm:text-base font-black ${
                          isSelected ? 'text-white' : 'text-[#0B1736]'
                        }`}
                      >
                        {stage.title}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] leading-snug ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {stage.subtitle}
                      </div>
                    </div>

                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[10px] tabular-nums">
                        <span className={isSelected ? 'text-slate-300' : 'text-slate-400'}>
                          已学 {stageDone}/{stageLessons.length} 课
                        </span>
                        <span className={isSelected ? 'text-[#00D68F] font-bold' : 'text-slate-500 font-bold'}>
                          {pct}%
                        </span>
                      </div>
                      <div
                        className={`h-1.5 w-full rounded-full overflow-hidden ${
                          isSelected ? 'bg-white/15' : 'bg-slate-100'
                        }`}
                      >
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#00D68F]"
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Bite-Sized Chapters Inside Selected Stage */}
            <div className="space-y-6">
              {chapters.map((chap) => (
                <section key={chap.heading} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                    <div>
                      <h2 className="text-base font-black text-[#0B1736]">{chap.heading}</h2>
                      <p className="text-xs text-slate-500 mt-0.5">{chap.tip}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-400 tabular-nums">
                      共 {chap.lessons.length} 课
                    </span>
                  </div>

                  <div className="grid gap-2.5 md:grid-cols-2">
                    {chap.lessons.map(renderLessonItem)}
                  </div>
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
