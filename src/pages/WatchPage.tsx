import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ExternalLink,
  Film,
  PlayCircle,
  Radio,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import { ScheduleProvider, VideoProvider } from '../providers';
import type { VideoResource } from '../types/domain';

const TYPE_TABS: { key: 'ALL' | VideoResource['type']; label: string }[] = [
  { key: 'ALL', label: '全部官方渠道' },
  { key: 'live_portal', label: '正在直播 / 官方频道' },
  { key: 'full_replay', label: '完整比赛回放' },
  { key: 'highlights', label: '精彩集锦' },
  { key: 'classic', label: '经典历史名局' },
  { key: 'player_focus', label: '官方教学与专题' },
];

export const WatchPage: React.FC = () => {
  const videos = useMemo(() => VideoProvider.getAllVideos(), []);
  const [activeType, setActiveType] = useState<'ALL' | VideoResource['type']>('ALL');

  const filtered = useMemo(
    () => (activeType === 'ALL' ? videos : videos.filter((v) => v.type === activeType)),
    [videos, activeType]
  );

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B2C]/20 border border-[#FF6B2C]/40 px-3 py-1 text-xs font-semibold text-[#FF8C5A] mb-2.5">
            <Tv className="h-3.5 w-3.5" />
            <span>正规官方直播与公开回放导航 · 拒绝盗链与伪造播放器</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">赛事观看中心</h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            聚合 BWF TV 官方 YouTube、世界羽联官网视频专区与中国大陆持权转播平台入口。清楚标注地区版权限制与收费说明，不承诺所有场次均免费直播。
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* Compliance & Region Restriction Banner */}
        <div className="rounded-2xl border border-orange-200 bg-orange-50/80 p-4 flex items-start gap-3 text-xs text-slate-700">
          <AlertCircle className="h-4 w-4 text-[#FF6B2C] shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <div className="font-bold text-[#0B1736]">版权与地区访问提示</div>
            <p>
              世界羽联 BWF World Tour 赛事在不同国家/地区采用分区域持权转播制度。当某站赛事在当地有持权平台（如中国大陆的央视频、咪咕体育、优酷体育等）转播时，BWF TV 官方 YouTube 直播信号会对该地区开启地理屏蔽（Geo-blocking）；赛后集锦与经典历史回放通常面向全球公开。
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {TYPE_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveType(t.key)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeType === t.key
                  ? 'bg-[#0B1736] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Video Resource Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vid) => {
            const tour = vid.tournament_id
              ? ScheduleProvider.getTournamentById(vid.tournament_id)
              : undefined;
            return (
              <div
                key={vid.video_id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  {/* Stylized Broadcast Thumbnail Header */}
                  <div className="bg-gradient-to-br from-[#0B1736] via-[#13295A] to-[#165DFF] p-5 text-white relative">
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
                      <span className="rounded bg-white/15 px-2 py-0.5 font-semibold">
                        {vid.platform}
                      </span>
                      {vid.isFreePublic ? (
                        <span className="inline-flex items-center gap-1 rounded bg-[#00D68F]/20 px-2 py-0.5 font-bold text-[#00D68F]">
                          <ShieldCheck className="h-3 w-3" />
                          公开官方源
                        </span>
                      ) : (
                        <span className="rounded bg-white/15 px-2 py-0.5 text-slate-200">
                          地区持权平台
                        </span>
                      )}
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
                        {vid.type === 'live_portal' ? (
                          <Radio className="h-5 w-5 text-[#00D68F]" />
                        ) : (
                          <PlayCircle className="h-6 w-6 text-white" />
                        )}
                      </div>
                      <h2 className="text-sm font-extrabold leading-snug">{vid.title}</h2>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 space-y-2.5 text-xs">
                    {tour && (
                      <div className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-[#165DFF]">
                        <Film className="h-3 w-3" />
                        <span>{tour.nameZh}</span>
                      </div>
                    )}
                    <p className="text-slate-600 leading-relaxed">{vid.note}</p>
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-[11px] text-slate-500 leading-relaxed">
                      {vid.regionNotice}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  {vid.match_id ? (
                    <Link
                      to={`/match/${vid.match_id}?tab=live`}
                      className="text-xs font-semibold text-slate-600 hover:text-[#165DFF]"
                    >
                      查看对应赛果/图文 →
                    </Link>
                  ) : (
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      核验于 {vid.publishedAt}
                    </span>
                  )}
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-[#165DFF] hover:bg-[#0E4AD8] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <span>打开官方观看</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
