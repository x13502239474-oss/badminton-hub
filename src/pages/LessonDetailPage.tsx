import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Compass,
  Crosshair,
  Dumbbell,
  Hand,
  ListChecks,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  Target,
  Tv,
  XCircle,
  Zap,
} from 'lucide-react';
import { InAppVideoPlayer } from '../components/InAppVideoPlayer';
import { InteractiveLessonStage } from '../components/InteractiveLessonStage';
import { useApp } from '../context/AppContext';
import { getLessonDeepCoaching } from '../data/lessonCoachingMeta';
import { ALL_LESSONS, getLessonById, getNextLesson } from '../data/lessons';

export const LessonDetailPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    userState,
    toggleLessonComplete,
    toggleLessonFavorite,
    markLessonVisited,
  } = useApp();

  const [mediaMode, setMediaMode] = useState<'diagram' | 'video'>('diagram');

  const lesson = useMemo(() => (lessonId ? getLessonById(lessonId) : undefined), [lessonId]);

  useEffect(() => {
    if (lesson) {
      markLessonVisited(lesson.lesson_id, lesson.title);
      setMediaMode('diagram');
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const deep = getLessonDeepCoaching(lesson);
  const isCompleted = userState.completedLessonIds.includes(lesson.lesson_id);
  const isFavorited = userState.favoriteLessonIds.includes(lesson.lesson_id);
  const nextLesson = getNextLesson(lesson.lesson_id);
  const currentIndex = ALL_LESSONS.findIndex((l) => l.lesson_id === lesson.lesson_id);
  const prevLesson = currentIndex > 0 ? ALL_LESSONS[currentIndex - 1] : undefined;
  const relatedLessons = lesson.relatedLessonIds
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  // Pair commonMistakes and correctionMethods 1-to-1
  const mistakePairsCount = Math.max(lesson.commonMistakes.length, lesson.correctionMethods.length);
  const mistakePairs = Array.from({ length: mistakePairsCount }, (_, idx) => ({
    mistake: lesson.commonMistakes[idx] || '动作变形或发力时机偏晚',
    correction: lesson.correctionMethods[idx] || '放慢空挥节奏并录像对照动作细节逐帧修正',
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/academy')}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>全部课程</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleLessonFavorite(lesson.lesson_id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              isFavorited
                ? 'bg-[#FF6B2C] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isFavorited ? 'currentColor' : 'none'} />
            <span>{isFavorited ? '已收藏' : '收藏'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.lesson_id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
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

      {/* Hero Title Header */}
      <header className="rounded-2xl bg-[#0B1736] text-white px-4 sm:px-6 py-4 sm:py-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1.5">
              <span className="rounded bg-[#165DFF] px-2 py-0.5 font-bold">{lesson.categoryName}</span>
              <span className="rounded bg-white/15 px-2 py-0.5 font-semibold">{lesson.difficulty}</span>
              <span className="inline-flex items-center gap-1 text-slate-300 tabular-nums">
                <Clock className="h-3 w-3" />
                建议学习 {lesson.durationMinutes} 分钟
              </span>
              <span className="text-slate-400 tabular-nums">第 {lesson.order} / 81 课</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">{lesson.title}</h1>
          </div>

          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMediaMode('diagram')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                mediaMode === 'diagram' ? 'bg-[#00D68F] text-[#0B1736]' : 'text-slate-200 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>专属高清图解</span>
            </button>
            <button
              type="button"
              onClick={() => setMediaMode('video')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                mediaMode === 'video' ? 'bg-[#165DFF] text-white' : 'text-slate-200 hover:text-white'
              }`}
            >
              <Tv className="h-3.5 w-3.5" />
              <span>站内视频</span>
            </button>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-2.5">
          {lesson.summary}
        </p>
      </header>

      {/* 1. PRIMARY VISUAL STAGE (Unique Per-Lesson Illustration / Side Diagram / 1:1 BWF Court Playbook OR In-App Video) */}
      {mediaMode === 'diagram' ? (
        <InteractiveLessonStage
          lessonId={lesson.lesson_id}
          type={lesson.diagramType}
          caption={lesson.diagramCaption}
        />
      ) : (
        <InAppVideoPlayer
          title={lesson.videoTitle || `${lesson.title} · 站内示范教学`}
          bilibiliBvid={lesson.embedBilibiliBvid}
          externalUrl={lesson.officialVideoUrl}
          note="国内免梯直连播放，可随时切换回「专属高清图解」对照慢动作分解与发力要点。"
        />
      )}

      {/* Quick In-App Video Shortcut Banner */}
      {mediaMode === 'diagram' && lesson.embedBilibiliBvid && (
        <button
          type="button"
          onClick={() => setMediaMode('video')}
          className="w-full rounded-2xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/70 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#165DFF] text-white">
              <PlayCircle className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-[#0B1736] truncate">
                配套站内教练示范：{lesson.videoTitle}
              </div>
              <div className="text-[11px] text-slate-500">100% 国内免梯直连 · 羽毛球专项实拍教学</div>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-[#165DFF] px-3 py-1.5 text-xs font-bold text-white">
            站内播放
          </span>
        </button>
      )}

      {/* 2. TECHNICAL SPEC MATRIX + POWER CHAIN FLOW (Instant Deep Mastery!) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-black text-[#0B1736] flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-[#165DFF]" />
            <span>技术规格与发力链条</span>
          </h2>
          <span className="text-[11px] font-semibold text-slate-400">核心参数一目了然</span>
        </div>

        {/* Horizontal Power Chain */}
        <div className="rounded-xl bg-[#0B1736] px-3.5 py-3 text-white">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#00D68F] mb-2">
            完整发力与动作顺序链
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {deep.powerChain.map((node, idx) => (
              <React.Fragment key={idx}>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/15 px-2.5 py-1 text-xs font-bold text-white">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#00D68F] text-[10px] font-black text-[#0B1736]">
                    {idx + 1}
                  </span>
                  {node}
                </span>
                {idx < deep.powerChain.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#00D68F] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 4 Structured Spec Cards */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#165DFF]">
              <Hand className="h-3.5 w-3.5" />
              <span>推荐握拍与手型</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{deep.gripSpec}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#047857]">
              <Crosshair className="h-3.5 w-3.5" />
              <span>理想击球点 / 制动点</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{deep.contactPoint}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#FF6B2C]">
              <Compass className="h-3.5 w-3.5" />
              <span>实战使用时机</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{deep.whenToUse}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-600">
              <Target className="h-3.5 w-3.5" />
              <span>下一拍连贯衔接</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{deep.nextShotLink}</p>
          </div>
        </div>
      </section>

      {/* 3. FULL STEP-BY-STEP BREAKDOWN + KEY COACHING CUES (Fully Visible, Never Collapsed!) */}
      <div className="grid gap-4 lg:grid-cols-5">
        <section className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
          <h2 className="text-sm sm:text-base font-black text-[#0B1736] flex items-center gap-1.5">
            <ListChecks className="h-4 w-4 text-[#165DFF]" />
            <span>标准动作全流程拆解</span>
          </h2>
          <ol className="space-y-2.5">
            {lesson.standardSteps.map((stepText, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0B1736] text-xs font-black text-[#00D68F] tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed pt-0.5">
                  {stepText}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
          <h2 className="text-sm sm:text-base font-black text-[#0B1736] flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-[#047857]" />
            <span>上场记忆口诀</span>
          </h2>
          <div className="space-y-2.5">
            {lesson.keyPoints.map((kp, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 px-3 py-2.5 text-xs font-bold text-[#065F46] leading-relaxed"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00D68F] text-[10px] font-black text-[#0B1736]">
                  {i + 1}
                </span>
                <span>{kp}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 4. MISTAKE -> CORRECTION 1-TO-1 DIAGNOSTIC PAIRS (Fully Visible!) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm sm:text-base font-black text-[#0B1736] flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4 text-[#FF6B2C]" />
            <span>常见错误自查 & 精准纠正对照</span>
          </h2>
          <span className="text-[11px] font-semibold text-slate-400">左查错 · 右即改</span>
        </div>

        <div className="space-y-2.5">
          {mistakePairs.map((pair, idx) => (
            <div
              key={idx}
              className="grid gap-2 sm:grid-cols-2 rounded-xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-red-50/70 p-3 flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-extrabold text-red-700 mb-0.5">
                    常见错误 #{idx + 1}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{pair.mistake}</p>
                </div>
              </div>
              <div className="bg-emerald-50/70 p-3 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#047857] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-extrabold text-[#047857] mb-0.5">
                    教练纠正方案 #{idx + 1}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{pair.correction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 3-STAGE PROGRESSIVE DRILLS + PASS CRITERIA + CHECK-IN */}
      <section className="rounded-2xl bg-[#0B1736] text-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#00D68F]">
              <Dumbbell className="h-4 w-4" />
              <span>三阶渐进跟练计划（带量化过关标准）</span>
            </div>
            <div className="mt-1 text-sm sm:text-base font-black">
              推荐训练量：{lesson.setsAndReps}
            </div>
          </div>
          <Link
            to={`/profile?tab=logs&preset=${encodeURIComponent(lesson.title)}`}
            className="shrink-0 rounded-xl bg-[#00D68F] hover:bg-[#00C07F] px-4 py-2 text-xs font-black text-[#0B1736] transition-colors"
          >
            记入今日训练打卡
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {deep.threeStageDrills.map((d, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white/8 border border-white/12 p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-[#00D68F]">{d.stage}</div>
                <p className="text-xs text-slate-200 leading-relaxed">{d.task}</p>
              </div>
              <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1.5 text-[11px] font-bold text-emerald-200">
                过关线：{d.passCriteria}
              </div>
            </div>
          ))}
        </div>

        {lesson.practiceDrills.length > 0 && (
          <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold text-blue-300">球馆专项补充练法</div>
            <ul className="space-y-1 text-xs text-slate-300 leading-relaxed">
              {lesson.practiceDrills.map((drill, idx) => (
                <li key={idx}>• {drill}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 6. SAFETY & INJURY PREVENTION */}
      {lesson.safetyTips.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
          <h2 className="text-xs sm:text-sm font-extrabold text-amber-900 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span>运动安全与防伤提醒</span>
          </h2>
          <ul className="space-y-1 text-xs text-amber-950/85 leading-relaxed">
            {lesson.safetyTips.map((tip, idx) => (
              <li key={idx}>• {tip}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 7. PREV / RELATED / NEXT LESSON NAVIGATION */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        {relatedLessons.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-400">关联推荐：</span>
            {relatedLessons.map((rl) => (
              <Link
                key={rl.lesson_id}
                to={`/academy/${rl.lesson_id}`}
                className="rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-[#165DFF] px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
              >
                {rl.title}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {prevLesson ? (
            <Link
              to={`/academy/${prevLesson.lesson_id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>上一课：{prevLesson.title}</span>
            </Link>
          ) : (
            <span />
          )}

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
      </section>
    </div>
  );
};
