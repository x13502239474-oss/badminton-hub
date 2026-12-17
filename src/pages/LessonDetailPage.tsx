import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Tv,
} from 'lucide-react';
import { InAppVideoPlayer } from '../components/InAppVideoPlayer';
import { InteractiveLessonStage } from '../components/InteractiveLessonStage';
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

  const [mediaMode, setMediaMode] = useState<'diagram' | 'video'>('diagram');
  const [showFullNotes, setShowFullNotes] = useState(false);

  const lesson = useMemo(() => (lessonId ? getLessonById(lessonId) : undefined), [lessonId]);

  useEffect(() => {
    if (lesson) {
      markLessonVisited(lesson.lesson_id, lesson.title);
      setMediaMode('diagram');
      setShowFullNotes(false);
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
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-4 sm:py-6 space-y-4">
      {/* Compact Top Header Bar */}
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

      {/* Ultra-Concise Visual Title Strip */}
      <header className="rounded-2xl bg-[#0B1736] text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1">
            <span className="rounded bg-[#165DFF] px-2 py-0.5 font-bold">{lesson.categoryName}</span>
            <span className="rounded bg-white/15 px-2 py-0.5 font-semibold">{lesson.difficulty}</span>
            <span className="inline-flex items-center gap-1 text-slate-300 tabular-nums">
              <Clock className="h-3 w-3" />
              {lesson.durationMinutes} 分钟
            </span>
            <span className="text-slate-400 tabular-nums">#{lesson.order}/81</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">{lesson.title}</h1>
        </div>

        {/* Visual Mode Switcher: Animated Diagram vs In-App Video */}
        <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMediaMode('diagram')}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              mediaMode === 'diagram' ? 'bg-[#00D68F] text-[#0B1736]' : 'text-slate-200 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>动态动作图解</span>
          </button>
          <button
            type="button"
            onClick={() => setMediaMode('video')}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              mediaMode === 'video' ? 'bg-[#165DFF] text-white' : 'text-slate-200 hover:text-white'
            }`}
          >
            <Tv className="h-3.5 w-3.5" />
            <span>站内视频示范</span>
          </button>
        </div>
      </header>

      {/* PRIMARY VISUAL DEMONSTRATION STAGE (Animated SVG OR In-App Video Player) */}
      {mediaMode === 'diagram' ? (
        <InteractiveLessonStage type={lesson.diagramType} caption={lesson.diagramCaption} />
      ) : (
        <InAppVideoPlayer
          title={lesson.videoTitle || `${lesson.title} · 站内示范教学`}
          bilibiliBvid={lesson.embedBilibiliBvid}
          youtubeId={lesson.embedYoutubeId}
          externalUrl={lesson.officialVideoUrl}
          note="可随时切换回「动态动作图解」对照慢动作分解与正误对比图。"
        />
      )}

      {/* Quick In-App Video Shortcut Banner when in Diagram mode */}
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
                站内视频跟练：{lesson.videoTitle}
              </div>
              <div className="text-[11px] text-slate-500">点击直接在页面内播放真人教练示范</div>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-[#165DFF] px-3 py-1.5 text-xs font-bold text-white">
            站内播放
          </span>
        </button>
      )}

      {/* SCANNABLE VISUAL CUE CHIPS & DRILL PRESCRIPTION (Less text, high signal) */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Core Key Cues as Crisp Tags */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            核心发力口诀
          </h2>
          <div className="space-y-2">
            {lesson.keyPoints.map((kp, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1736]"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00D68F] text-[10px] font-black text-[#0B1736]">
                  {i + 1}
                </span>
                <span>{kp}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Training Prescription Card */}
        <section className="rounded-2xl bg-[#0B1736] text-white p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#00D68F] mb-1.5">
              <Dumbbell className="h-4 w-4" />
              <span>跟练处方</span>
            </div>
            <div className="text-sm font-extrabold">{lesson.setsAndReps}</div>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              {lesson.practiceDrills[0]}
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 truncate">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{lesson.safetyTips[0]}</span>
            </span>
            <Link
              to={`/profile?tab=logs&preset=${encodeURIComponent(lesson.title)}`}
              className="shrink-0 rounded-lg bg-[#165DFF] hover:bg-[#0E4AD8] px-3 py-1.5 text-xs font-bold text-white"
            >
              打卡记录
            </Link>
          </div>
        </section>
      </div>

      {/* Collapsible Deep Text Details (Keeps main screen ultra-clean & visual-first!) */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowFullNotes((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-extrabold text-[#0B1736] hover:bg-slate-50"
        >
          <span>展开文字版动作拆解、纠错方法与完整安全提示</span>
          {showFullNotes ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>

        {showFullNotes && (
          <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-4 text-xs text-slate-700 leading-relaxed">
            <div>
              <h3 className="font-extrabold text-[#0B1736] mb-1.5">详细动作步骤</h3>
              <ol className="list-decimal pl-4 space-y-1">
                {lesson.standardSteps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-orange-50/70 p-3">
                <h3 className="font-extrabold text-[#FF6B2C] mb-1">常见错误</h3>
                <ul className="space-y-1">
                  {lesson.commonMistakes.map((m, i) => (
                    <li key={i}>• {m}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-blue-50/70 p-3">
                <h3 className="font-extrabold text-[#165DFF] mb-1">纠正方法</h3>
                <ul className="space-y-1">
                  {lesson.correctionMethods.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Next Lesson & Related Navigation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {relatedLessons.map((rl) => (
            <Link
              key={rl.lesson_id}
              to={`/academy/${rl.lesson_id}`}
              className="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              关联：{rl.title}
            </Link>
          ))}
        </div>
        {nextLesson && (
          <Link
            to={`/academy/${nextLesson.lesson_id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-4 py-2 text-xs font-bold text-white"
          >
            <span>下一课：{nextLesson.title}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </section>
    </div>
  );
};
