import React from 'react';
import { ExternalLink, Info, ShieldCheck } from 'lucide-react';
import type { DataFreshness, DataProvenance } from '../types/domain';

const FRESHNESS_META: Record<DataFreshness, { label: string; cls: string }> = {
  realtime: { label: '实时数据', cls: 'bg-[#00D68F]/15 text-[#047857] border-[#00D68F]/30' },
  scheduled: { label: '定时同步', cls: 'bg-[#165DFF]/10 text-[#165DFF] border-[#165DFF]/25' },
  historical: { label: '历史核实', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  manual_verified: { label: '官方核实归档', cls: 'bg-blue-50 text-[#0B1736] border-blue-200' },
  unavailable: { label: '暂不可用', cls: 'bg-orange-50 text-orange-700 border-orange-200' },
};

export const ProvenanceBadge: React.FC<{
  provenance: DataProvenance;
  compact?: boolean;
}> = ({ provenance, compact = false }) => {
  const meta = FRESHNESS_META[provenance.freshness];
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium ${meta.cls}`}>
          <ShieldCheck className="h-3 w-3" />
          {meta.label}
        </span>
        <span className="truncate max-w-[200px]">{provenance.source}</span>
        <span>· 更新 {provenance.updatedAt}</span>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-600">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold ${meta.cls}`}>
            <ShieldCheck className="h-3.5 w-3.5" />
            {meta.label}
          </span>
          <span className="font-medium text-slate-700">来源：{provenance.source}</span>
          <span className="text-slate-400">|</span>
          <span className="tabular-nums text-slate-500">更新日期：{provenance.updatedAt}</span>
        </div>
        {provenance.sourceUrl && (
          <a
            href={provenance.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#165DFF] hover:underline"
          >
            核验官方来源
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
      {provenance.note && (
        <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>{provenance.note}</span>
        </p>
      )}
    </div>
  );
};
