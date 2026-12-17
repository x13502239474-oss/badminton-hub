import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
  Play,
  Search,
  Sparkles,
  Tv,
} from 'lucide-react';
import { LessonThumbSvg } from '../components/InteractiveLessonStage';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS, LESSON_CATEGORIES, getLessonById } from '../data/lessons';
import type { Lesson, LessonCategoryId } from '../types/domain';

const DIFFICULTY_BADGE: Record<Lesson['difficulty'], string> = {
  零基础: 'bg-emerald-50 text-[#047857] border-emerald-200',
  入门: 'bg-blue-50 text-[#165DFF] border-blue-200',
  进阶: 'bg-orange-50 text-orange-700 border-orange-200',
  专业: 'bg-slate-900 text-white border-slate-900',
};

export const AcademyPage: React.FC = () => {
  const { userState, toggleLessonComplete, toggleLessonFavorite } = useApp();
  const [activeCategory, setActiveCategory] = useState<'ALL' | LessonCategoryId>('beginner');
  const [difficulty, setDifficulty] = useState<'ALL' | Lesson['difficulty']>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const completedSet = useMemo(
    () => new Set(userState.completedLessonIds),
    [userState.completedLessonIds]
  );
  const favSet = useMemo(
    () => new Set(userState.favoriteLessonIds),
    [userState.favoriteLessonIds]
  );

  const progressPct = Math.round((completedSet.size / ALL_LESSONS.length) * 100);
  const lastLesson = userState.recentLessonIds[0]
    ? getLessonById(userState.recentLessonIds[0])
    : ALL_LESSONS.find((l) => !completedSet.has(l.lesson_id)) || ALL_LESSONS[0];

  const filteredLessons = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ALL_LESSONS.filter((l) => {
      if (activeCategory !== 'ALL' && l.categoryId !== activeCategory) return false;
      if (difficulty !== 'ALL' && l.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${l.title} ${l.categoryName} ${l.summary} ${l.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, difficulty, searchTerm]);

  const activeCategoryMeta = LESSON_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Academy Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00D68F]/15 border border-[#00D68F]/30 px-3 py-1 text-xs font-semibold text-[#00D68F] mb-2">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>7 大体系 · 81 节完整结构化课程 · 支持离线学习</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                羽毛球系统教学中心
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
                从零基础握拍发球到六点步法、拉吊突击与双打轮转，每节均配备高清矢量动作/战术图解、纠错要点、训练组数与安全提醒。
              </p>
            </div>

            {/* Learning Progress Card */}
            <div className="rounded-2xl bg-[#13234D]/90 border border-white/10 p-4 lg:w-80 shrink-0">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-200">我的学习总进度</span>
                <span className="font-extrabold text-[#00D68F] tabular-nums">
                  {completedSet.size} / {ALL_LESSONS.length} 节 ({progressPct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full bg-gradient-to-r from-[#165DFF] to-[#00D68F] transition-all duration-300"
                />
              </div>
              {lastLesson && (
                <Link
                  to={`/academy/${lastLesson.lesson_id}`}
                  className="mt-3 flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 px-3 py-2 text-xs transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-300">
                      {userState.recentLessonIds[0] ? '继续上次学习' : '推荐开始学习'}
                    </div>
                    <div className="font-bold text-white truncate">{lastLesson.title}</div>
                  </div>
                  <Play className="h-4 w-4 text-[#00D68F] shrink-0 ml-2" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* Search & Difficulty Controls */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (e.target.value.trim()) setActiveCategory('ALL');
              }}
              placeholder="搜索技术动作（如：正手高远球、启动步、勾对角、跳杀…）"
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:border-[#165DFF] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['ALL', '零基础', '入门', '进阶', '专业'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  difficulty === d
                    ? 'bg-[#0B1736] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {d === 'ALL' ? '全部难度' : d}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Curriculum Category Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              activeCategory === 'ALL'
                ? 'border-[#165DFF] bg-[#165DFF] text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            <div className="text-xs font-extrabold">全部课程</div>
            <div
              className={`mt-1 text-[10px] tabular-nums ${
                activeCategory === 'ALL' ? 'text-blue-100' : 'text-slate-400'
              }`}
            >
              共 {ALL_LESSONS.length} 节
            </div>
          </button>

          {LESSON_CATEGORIES.map((cat) => {
            const catLessons = ALL_LESSONS.filter((l) => l.categoryId === cat.id);
            const catDone = catLessons.filter((l) => completedSet.has(l.lesson_id)).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl border p-2.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#0B1736] bg-[#0B1736] text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-xs font-extrabold truncate">{cat.shortName}</div>
                <div
                  className={`mt-1 text-[10px] tabular-nums ${
                    isSelected ? 'text-[#00D68F]' : 'text-slate-400'
                  }`}
                >
                  {catDone}/{catLessons.length} 已完成
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Intro Banner */}
        {activeCategoryMeta && (
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-extrabold text-[#0B1736]">
                {activeCategoryMeta.name}
                <span className="ml-2 text-xs font-semibold text-[#165DFF]">
                  ({activeCategoryMeta.levelRange})
                </span>
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">{activeCategoryMeta.description}</p>
            </div>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              当前展示 {filteredLessons.length} 节课程
            </span>
          </div>
        )}

        {/* Visual Course Grid (Thumbnails + Minimal Scannable Badges) */}
        {filteredLessons.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
            未找到匹配的课程，请尝试切换分类或清空搜索词。
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLessons.map((lesson) => {
              const isDone = completedSet.has(lesson.lesson_id);
              const isFav = favSet.has(lesson.lesson_id);
              return (
                <div
                  key={lesson.lesson_id}
                  className={`rounded-2xl border bg-white p-3 transition-all flex gap-3 items-center ${
                    isDone
                      ? 'border-[#00D68F]/60 bg-emerald-50/15'
                      : 'border-slate-200 hover:border-[#165DFF]/50 hover:shadow-sm'
                  }`}
                >
                  {/* Visual Diagram Thumbnail */}
                  <Link
                    to={`/academy/${lesson.lesson_id}`}
                    className="w-24 h-16 shrink-0 rounded-xl overflow-hidden block relative group"
                  >
                    <LessonThumbSvg type={lesson.diagramType} />
                    <span className="absolute bottom-1 left-1 rounded bg-black/65 px-1 py-0.2 text-[9px] font-bold text-[#00D68F] tabular-nums">
                      #{String(lesson.order).padStart(2, '0')}
                    </span>
                  </Link>

                  {/* Compact Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-1">
                      <Link
                        to={`/academy/${lesson.lesson_id}`}
                        className="text-sm font-extrabold text-[#0B1736] hover:text-[#165DFF] truncate"
                      >
                        {lesson.title}
                      </Link>
                      <div className="flex items-center shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleLessonFavorite(lesson.lesson_id)}
                          className={`p-1 rounded ${
                            isFav ? 'text-[#FF6B2C]' : 'text-slate-300 hover:text-slate-500'
                          }`}
                          aria-label="收藏课程"
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleLessonComplete(lesson.lesson_id)}
                          className={`p-1 rounded ${
                            isDone ? 'text-[#047857]' : 'text-slate-300 hover:text-[#165DFF]'
                          }`}
                          aria-label={isDone ? '取消已完成标记' : '标记课程已完成'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span
                        className={`rounded border px-1.5 py-0.2 font-bold ${
                          DIFFICULTY_BADGE[lesson.difficulty]
                        }`}
                      >
                        {lesson.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-slate-400 tabular-nums">
                        <Clock className="h-3 w-3" />
                        {lesson.durationMinutes}m
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.2 font-semibold text-[#047857]">
                        <Sparkles className="h-2.5 w-2.5" />
                        动画
                      </span>
                      {lesson.embedBilibiliBvid && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-blue-50 px-1.5 py-0.2 font-semibold text-[#165DFF]">
                          <Tv className="h-2.5 w-2.5" />
                          视频
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
