import React from 'react';
import { ExternalLink, Maximize2, PlayCircle, Tv } from 'lucide-react';

interface InAppVideoPlayerProps {
  title: string;
  bilibiliBvid?: string;
  externalUrl?: string;
  note?: string;
  regionNotice?: string;
  compact?: boolean;
}

export const InAppVideoPlayer: React.FC<InAppVideoPlayerProps> = ({
  title,
  bilibiliBvid,
  externalUrl,
  note,
  regionNotice,
  compact = false,
}) => {
  const iframeSrc = bilibiliBvid
    ? `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(
        bilibiliBvid
      )}&page=1&high_quality=1&danmaku=0&autoplay=0`
    : null;

  const fallbackUrl =
    externalUrl || (bilibiliBvid ? `https://www.bilibili.com/video/${bilibiliBvid}` : undefined);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      {/* Top Player Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B1736] px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <Tv className="h-4 w-4 text-[#00D68F] shrink-0" />
          <span className="text-xs font-bold truncate">{title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {bilibiliBvid && (
            <span className="rounded-lg bg-[#00D68F]/20 border border-[#00D68F]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#00D68F]">
              国内直连 · 站内播放
            </span>
          )}
          {fallbackUrl && (
            <a
              href={fallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2 py-1 text-[11px] text-slate-200"
              title="在 B 站/原站打开"
            >
              <ExternalLink className="h-3 w-3" />
              <span className="hidden sm:inline">原站打开</span>
            </a>
          )}
        </div>
      </div>

      {/* Responsive 16:9 In-App Domestic Video Frame */}
      <div className="relative w-full aspect-video bg-black">
        {iframeSrc ? (
          <iframe
            key={bilibiliBvid}
            src={iframeSrc}
            title={title}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#0B1736] to-[#13295A]">
            <PlayCircle className="h-12 w-12 text-[#00D68F] mb-2" />
            <p className="text-sm font-bold">{title}</p>
            <p className="mt-1 text-xs text-slate-300 max-w-md">
              {regionNotice || '请点击下方按钮前往国内正规持权直播平台观看赛事直播。'}
            </p>
            {fallbackUrl && (
              <a
                href={fallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-bold text-white"
              >
                打开国内直播平台 <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {!compact && (note || regionNotice) && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-3.5 py-2 text-[11px] text-slate-500 border-t border-slate-100">
          <span className="flex-1 min-w-0 leading-relaxed">{note || regionNotice}</span>
          <span className="inline-flex items-center gap-1 shrink-0 text-slate-400">
            <Maximize2 className="h-3 w-3" />
            支持手机横屏全屏
          </span>
        </div>
      )}
    </div>
  );
};
