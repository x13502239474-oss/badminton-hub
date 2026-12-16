import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Dumbbell,
  ExternalLink,
  Lightbulb,
  PlayCircle,
  ShieldAlert,
  Wrench,
  XCircle,
} from 'lucide-react';
import { TechnicalDiagram } from '../components/TechnicalDiagram';
import { useApp } from '../context/AppContext';
import { getLessonById, getNextLesson } from '../data/lessons';

export const LessonDetailPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    userState,
    toggleLessonComplete,
    toggleLessonFavorite,
    markLessonVisited,
  } = useApp();

  const lesson = useMemo(() => (lessonId ? getLessonById(lessonId) : undefined), [lessonId]);

  useEffect(() => {
    if (lesson) {
      markLessonVisited(lesson.lesson_id, lesson.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.lesson_id]);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-[#0B1736]">未找到对应课程</h1>
        <Link
          to="/academy"
          className="mt-4 inline-flex items-center rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
        >
          返回教学中心
        </Link>
      </div>
    );
  }

  const isCompleted = userState.completedLessonIds.includes(lesson.lesson_id);
  const isFavorited = userState.favoriteLessonIds.includes(lesson.lesson_id);
  const nextLesson = getNextLesson(lesson.lesson_id);
  const relatedLessons = lesson.relatedLessonIds
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/academy')}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>全部课程</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleLessonFavorite(lesson.lesson_id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              isFavorited
                ? 'bg-[#FF6B2C] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isFavorited ? 'currentColor' : 'none'} />
            <span>{isFavorited ? '已收藏' : '收藏课程'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.lesson_id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
              isCompleted
                ? 'bg-[#00D68F] text-[#0B1736]'
                : 'bg-[#165DFF] text-white hover:bg-[#0E4AD8]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCompleted ? '已完成学习' : '标记为已掌握'}</span>
          </button>
        </div>
      </div>

      {/* 1-4: Header Meta & Summary */}
      <header className="rounded-2xl bg-[#0B1736] text-white p-5 sm:p-7 court-grid-bg">
        <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
          <span className="rounded bg-[#165DFF] px-2 py-0.5 font-bold">
            {lesson.categoryName}
          </span>
          <span className="rounded bg-white/15 px-2 py-0.5 font-semibold">
            难度：{lesson.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-300 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            建议学习时长 {lesson.durationMinutes} 分钟
          </span>
          <span className="text-slate-400 tabular-nums">第 {lesson.order} / 81 课</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{lesson.title}</h1>
        <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">{lesson.summary}</p>
      </header>

      {/* 6: Original High-Res Vector Action / Tactics Diagram */}
      <TechnicalDiagram type={lesson.diagramType} caption={lesson.diagramCaption} />

      {/* 5: Honest Official Video Resource Link (Never Fake Player!) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#165DFF]">
            <PlayCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#0B1736]">官方教学示范视频参考</h2>
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
              为尊重版权且不伪造本地播放器，本节以高清分解图与结构化步骤为主，支持完全离线学习；在线时可跳转 BWF 官方公开示范视频库对照观看。
            </p>
          </div>
        </div>
        {lesson.officialVideoUrl && (
          <a
            href={lesson.officialVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1736] hover:bg-[#13234D] px-4 py-2 text-xs font-bold text-white"
          >
            <span>{lesson.officialVideoSource || 'BWF 官方示范'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {/* 7 & 8: Standard Action Steps + Key Points */}
      <div className="grid gap-4 md:grid-cols-12">
        <section className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-extrabold text-[#0B1736] mb-3.5">标准动作分解说明</h2>
          <ol className="space-y-3">
            {lesson.standardSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#165DFF] text-xs font-extrabold text-white mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="md:col-span-5 rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-5">
          <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-3">
            <Lightbulb className="h-4 w-4 text-[#047857]" />
            动作关键要点
          </h2>
          <ul className="space-y-2.5">
            {lesson.keyPoints.map((kp, i) => (
              <li key={i} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D68F]" />
                <span>{kp}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 9 & 10: Common Mistakes + Correction Methods */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-orange-200/80 bg-white p-5">
          <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-3">
            <XCircle className="h-4 w-4 text-[#FF6B2C]" />
            常见错误动作
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lesson.commonMistakes.map((m, i) => (
              <li key={i} className="rounded-xl bg-orange-50/70 px-3 py-2">
                {m}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-blue-200/80 bg-white p-5">
          <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-3">
            <Wrench className="h-4 w-4 text-[#165DFF]" />
            针对性纠正方法
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lesson.correctionMethods.map((c, i) => (
              <li key={i} className="rounded-xl bg-blue-50/70 px-3 py-2">
                {c}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 11, 12, 13: Drills, Sets & Reps, Safety Tips */}
      <div className="grid gap-4 md:grid-cols-12">
        <section className="md:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
            <Dumbbell className="h-4 w-4 text-[#165DFF]" />
            实操练习方法与训练处方
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
            {lesson.practiceDrills.map((d, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-bold text-[#165DFF]">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-[#0B1736] text-white px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-slate-300">建议训练次数与组数：</span>
              <span className="font-bold text-[#00D68F]">{lesson.setsAndReps}</span>
            </div>
            <Link
              to={`/profile?tab=logs&preset=${encodeURIComponent(lesson.title)}`}
              className="rounded-lg bg-[#165DFF] hover:bg-[#0E4AD8] px-3 py-1.5 font-bold text-white"
            >
              记入今日训练
            </Link>
          </div>
        </section>

        <section className="md:col-span-5 rounded-2xl border border-red-200/70 bg-red-50/40 p-5">
          <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5 mb-2.5">
            <ShieldAlert className="h-4 w-4 text-red-600" />
            运动安全与防伤提醒
          </h2>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
            {lesson.safetyTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 14: Related Lessons & Recommended Next Lesson */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-extrabold text-[#0B1736]">关联课程与推荐下一课</h2>
          {nextLesson && (
            <Link
              to={`/academy/${nextLesson.lesson_id}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2 text-xs font-bold text-white"
            >
              <span>下一课：{nextLesson.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        {relatedLessons.length > 0 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {relatedLessons.map((rl) => (
              <Link
                key={rl.lesson_id}
                to={`/academy/${rl.lesson_id}`}
                className="rounded-xl border border-slate-100 bg-slate-50 hover:border-[#165DFF]/40 p-3 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-[#0B1736]">{rl.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {rl.categoryName} · {rl.difficulty}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
