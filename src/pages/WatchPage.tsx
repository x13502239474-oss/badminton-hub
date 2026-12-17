import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ExternalLink,
  Film,
  Play,
  Radio,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import { InAppVideoPlayer } from '../components/InAppVideoPlayer';
import { ScheduleProvider, VideoProvider } from '../providers';
import type { VideoResource } from '../types/domain';

const TYPE_TABS: { key: 'ALL' | VideoResource['type']; label: string }[] = [
  { key: 'ALL', label: '全部视频' },
  { key: 'full_replay', label: '完整决赛回放' },
  { key: 'highlights', label: '高能集锦' },
  { key: 'classic', label: '经典赛事' },
  { key: 'player_focus', label: '专项教学视频' },
  { key: 'live_portal', label: '官方直播入口' },
];

export const WatchPage: React.FC = () => {
  const videos = useMemo(() => VideoProvider.getAllVideos(), []);
  const [activeType, setActiveType] = useState<'ALL' | VideoResource['type']>('ALL');
  const [activeVideoId, setActiveVideoId] = useState<string>(videos[0]?.video_id || '');

  const activeVideo = useMemo(
    () => videos.find((v) => v.video_id === activeVideoId) || videos[0],
    [videos, activeVideoId]
  );

  const filtered = useMemo(
    () => (activeType === 'ALL' ? videos : videos.filter((v) => v.type === activeType)),
    [videos, activeType]
  );

  const handleSelectVideo = (id: string) => {
    setActiveVideoId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Compact Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00D68F]/15 border border-[#00D68F]/30 px-3 py-0.5 text-[11px] font-bold text-[#00D68F] mb-1.5">
                <Tv className="h-3.5 w-3.5" />
                <span>支持站内直接播放（B站国内直连 + BWF TV 官方双源切换）</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">赛事观看影院</h1>
            </div>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-bold text-white"
            >
              <span>查看全年签表与赛程</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* TOP FEATURED IN-APP THEATER STAGE */}
        {activeVideo && (
          <div className="grid gap-5 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 min-w-0">
              <InAppVideoPlayer
                title={activeVideo.title}
                bilibiliBvid={activeVideo.embedBilibiliBvid}
                youtubeId={activeVideo.embedYoutubeId}
                externalUrl={activeVideo.url}
                note={activeVideo.note}
                regionNotice={activeVideo.regionNotice}
              />
            </div>

            {/* Right Quick Playlist Switcher */}
            <aside className="lg:col-span-4 min-w-0 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0B1736]">
                  站内点播列表 ({videos.filter((v) => v.embedBilibiliBvid || v.embedYoutubeId).length} 场可直播)
                </span>
                <span className="text-[11px] text-[#165DFF] font-semibold">点击即播</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                {videos.map((v) => {
                  const isCurrent = v.video_id === activeVideo.video_id;
                  const canEmbed = Boolean(v.embedBilibiliBvid || v.embedYoutubeId);
                  return (
                    <button
                      key={v.video_id}
                      type="button"
                      onClick={() => handleSelectVideo(v.video_id)}
                      className={`w-full text-left px-3.5 py-3 transition-colors flex items-start gap-2.5 ${
                        isCurrent ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          isCurrent
                            ? 'bg-[#165DFF] text-white'
                            : canEmbed
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-orange-50 text-[#FF6B2C]'
                        }`}
                      >
                        {canEmbed ? (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Radio className="h-3.5 w-3.5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-xs font-bold leading-snug line-clamp-2 ${
                            isCurrent ? 'text-[#165DFF]' : 'text-[#0B1736]'
                          }`}
                        >
                          {v.title}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                          <span>{v.durationLabel || v.platform}</span>
                          {canEmbed && (
                            <span className="rounded bg-emerald-50 px-1.5 py-0.2 font-semibold text-[#047857]">
                              站内播放
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {TYPE_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveType(t.key)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                activeType === t.key
                  ? 'bg-[#0B1736] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vid) => {
            const tour = vid.tournament_id
              ? ScheduleProvider.getTournamentById(vid.tournament_id)
              : undefined;
            const canEmbed = Boolean(vid.embedBilibiliBvid || vid.embedYoutubeId);
            const isPlaying = activeVideo?.video_id === vid.video_id;

            return (
              <div
                key={vid.video_id}
                className={`rounded-2xl border bg-white overflow-hidden shadow-xs flex flex-col justify-between transition-all ${
                  isPlaying ? 'border-[#165DFF] ring-2 ring-[#165DFF]/15' : 'border-slate-200'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleSelectVideo(vid.video_id)}
                    className="w-full text-left bg-gradient-to-br from-[#0B1736] via-[#13295A] to-[#165DFF] p-4 text-white group"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] mb-2.5">
                      <span className="rounded bg-white/15 px-2 py-0.5 font-semibold">
                        {vid.platform}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-[#00D68F]/20 px-2 py-0.5 font-bold text-[#00D68F]">
                        <ShieldCheck className="h-3 w-3" />
                        {canEmbed ? '站内可播' : '官方直达'}
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 group-hover:bg-[#165DFF] transition-colors">
                        <Play className="h-5 w-5 text-white fill-current" />
                      </div>
                      <h2 className="text-xs sm:text-sm font-extrabold leading-snug line-clamp-2">
                        {vid.title}
                      </h2>
                    </div>
                  </button>

                  <div className="p-3.5 space-y-2 text-xs">
                    {tour && (
                      <Link
                        to={`/tournament/${tour.tournament_id}`}
                        className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-[#165DFF] hover:underline"
                      >
                        <Film className="h-3 w-3" />
                        <span>{tour.nameZh}</span>
                      </Link>
                    )}
                    <p className="text-slate-600 leading-relaxed line-clamp-2">{vid.note}</p>
                  </div>
                </div>

                <div className="px-3.5 py-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  {vid.match_id ? (
                    <Link
                      to={`/match/${vid.match_id}`}
                      className="text-xs font-semibold text-slate-600 hover:text-[#165DFF]"
                    >
                      比分与统计 →
                    </Link>
                  ) : (
                    <span className="text-[11px] text-slate-400 tabular-nums">{vid.publishedAt}</span>
                  )}

                  {canEmbed ? (
                    <button
                      type="button"
                      onClick={() => handleSelectVideo(vid.video_id)}
                      className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                        isPlaying
                          ? 'bg-[#00D68F] text-[#0B1736]'
                          : 'bg-[#165DFF] hover:bg-[#0E4AD8] text-white'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{isPlaying ? '正在播放' : '站内播放'}</span>
                    </button>
                  ) : (
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-[#0B1736] px-3.5 py-1.5 text-xs font-bold text-white"
                    >
                      <span>官方频道</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Region Copyright Notice */}
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 flex items-start gap-2.5 text-xs text-slate-700">
          <AlertCircle className="h-4 w-4 text-[#FF6B2C] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>版权与线路提示：</strong>
            站内播放器支持 Bilibili（国内直连）与 BWF TV 官方 YouTube 双线路一键切换；如某线路受当前地区网络或版权策略影响，可直接在播放器右上角切换线路或点击「原站」打开。
          </p>
        </div>
      </div>
    </div>
  );
};
