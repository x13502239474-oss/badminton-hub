import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  Check,
  Clock,
  ExternalLink,
  Share2,
  Shield,
  Trophy,
} from 'lucide-react';
import { MatchCard } from '../components/MatchCard';
import { ProvenanceBadge } from '../components/ProvenanceBadge';
import { useApp } from '../context/AppContext';
import { getLessonById } from '../data/lessons';
import {
  AthleteProvider,
  EquipmentProvider,
  MatchProvider,
  NewsProvider,
  ScheduleProvider,
} from '../providers';

export const NewsDetailPage: React.FC = () => {
  const { newsId } = useParams<{ newsId: string }>();
  const navigate = useNavigate();
  const {
    allNews,
    userState,
    toggleNewsFavorite,
    recordRecentView,
  } = useApp();
  const [copied, setCopied] = useState(false);

  const article = useMemo(
    () => (newsId ? NewsProvider.getNewsById(newsId, allNews) : undefined),
    [newsId, allNews]
  );

  useEffect(() => {
    if (article) {
      recordRecentView('news', article.news_id, article.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article?.news_id]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-[#0B1736]">未找到对应新闻报道</h1>
        <Link
          to="/news"
          className="mt-4 inline-flex items-center rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
        >
          返回新闻中心
        </Link>
      </div>
    );
  }

  const isFav = userState.favoriteNewsIds.includes(article.news_id);
  const tournament = article.tournament_id
    ? ScheduleProvider.getTournamentById(article.tournament_id)
    : undefined;
  const linkedMatches = (article.match_ids || [])
    .map((id) => MatchProvider.getMatchById(id, userState.customMatches))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const linkedAthletes = (article.athlete_ids || [])
    .map((id) => AthleteProvider.getAthleteById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const linkedEquipment = (article.equipment_ids || [])
    .map((id) => EquipmentProvider.getEquipmentById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const linkedLessons = (article.lesson_ids || [])
    .map((id) => getLessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const relatedNews = allNews
    .filter(
      (n) =>
        n.news_id !== article.news_id &&
        (n.tournament_id === article.tournament_id || n.category === article.category)
    )
    .slice(0, 3);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.summary, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(`${article.title} - ${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore user cancel
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Top Actions */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>返回</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#047857]" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>{copied ? '已复制链接' : '分享'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleNewsFavorite(article.news_id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              isFav
                ? 'bg-[#FF6B2C] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
            <span>{isFav ? '已收藏' : '收藏'}</span>
          </button>
        </div>
      </div>

      {/* Main Editorial Article Container */}
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="bg-[#0B1736] text-white p-5 sm:p-8 court-grid-bg">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
            <span className="rounded bg-[#165DFF] px-2 py-0.5 font-bold text-white">
              {article.category}
            </span>
            {tournament && (
              <span className="rounded bg-[#FF6B2C] px-2 py-0.5 font-bold text-white">
                {tournament.level} · {tournament.nameZh}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-slate-300 tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {article.publishedAt.slice(0, 10)}
            </span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold leading-tight tracking-tight">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{article.subtitle}</p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 pt-3 border-t border-white/10">
            <span>来源：{article.source}</span>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#00D68F] hover:underline"
            >
              查看官方原文链接 <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-5">
          {/* Summary Callout */}
          <div className="rounded-xl border-l-4 border-[#165DFF] bg-blue-50/60 px-4 py-3 text-sm leading-relaxed text-[#0B1736] font-medium">
            {article.summary}
          </div>

          {/* Body Paragraphs */}
          <div className="space-y-4 text-[15px] leading-7 text-slate-700">
            {article.contentParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {article.isSummaryOnly && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-3">
              <span>
                版权声明：本篇为基于官方公开赛果与公告整理的中文核心摘要，不未经授权转载第三方全文。
              </span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#165DFF] hover:underline"
              >
                前往原文站点 <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                to={`/search?q=${encodeURIComponent(tag)}`}
                className="rounded-lg bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                #{tag}
              </Link>
            ))}
          </div>

          <ProvenanceBadge provenance={article.provenance} />
        </div>
      </article>

      {/* Linked Matches (Shared Data Layer!) */}
      {linkedMatches.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
            <Trophy className="h-4 w-4 text-[#FF6B2C]" />
            本文关联赛程与比分详情
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {linkedMatches.map((m) => (
              <MatchCard key={m.match_id} match={m} compact />
            ))}
          </div>
        </section>
      )}

      {/* Linked Athletes */}
      {linkedAthletes.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-sm font-extrabold text-[#0B1736]">相关运动员</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {linkedAthletes.map((a) => (
              <div
                key={a.athlete_id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-bold text-[#0B1736]">
                    {a.flag} {a.nameZh}
                  </div>
                  <div className="text-[11px] text-slate-500">{a.nameEn} · {a.countryZh}</div>
                </div>
                <a
                  href={a.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#165DFF] hover:underline shrink-0"
                >
                  官方档案 →
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Linked Equipment & Lessons */}
      {(linkedEquipment.length > 0 || linkedLessons.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {linkedEquipment.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
              <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-[#165DFF]" />
                提及装备参数直达
              </h2>
              {linkedEquipment.map((eq) => (
                <Link
                  key={eq.equipment_id}
                  to={`/equipment/${eq.equipment_id}`}
                  className="block rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 p-3"
                >
                  <div className="text-xs font-bold text-[#0B1736]">{eq.nameZh}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{eq.positioning}</div>
                </Link>
              ))}
            </div>
          )}
          {linkedLessons.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
              <h2 className="text-sm font-extrabold text-[#0B1736] flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#047857]" />
                延伸技术教学课程
              </h2>
              {linkedLessons.map((les) => (
                <Link
                  key={les.lesson_id}
                  to={`/academy/${les.lesson_id}`}
                  className="block rounded-xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 p-3"
                >
                  <div className="text-xs font-bold text-[#0B1736]">{les.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {les.categoryName} · {les.difficulty} · {les.durationMinutes} 分钟
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Related News */}
      {relatedNews.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-[#0B1736]">相关羽坛报道</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedNews.map((rn) => (
              <Link
                key={rn.news_id}
                to={`/news/${rn.news_id}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#165DFF]/50 transition-colors"
              >
                <span className="text-[10px] font-bold text-[#165DFF]">{rn.category}</span>
                <h3 className="mt-1 text-xs font-bold text-[#0B1736] line-clamp-2">{rn.title}</h3>
                <p className="mt-2 text-[11px] text-slate-400 tabular-nums">
                  {rn.publishedAt.slice(0, 10)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
