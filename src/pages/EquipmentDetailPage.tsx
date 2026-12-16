import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Info,
  Scale,
  ShoppingBag,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { EquipmentVisual } from '../components/EquipmentVisual';
import { ProvenanceBadge } from '../components/ProvenanceBadge';
import { useApp } from '../context/AppContext';
import { EquipmentProvider, ProductPriceProvider } from '../providers';
import { EQUIPMENT_CATEGORY_LABELS } from '../types/domain';

export const EquipmentDetailPage: React.FC = () => {
  const { equipmentId } = useParams<{ equipmentId: string }>();
  const navigate = useNavigate();
  const {
    userState,
    toggleCompareEquipment,
    toggleMyEquipment,
    recordRecentView,
  } = useApp();

  const item = useMemo(
    () => (equipmentId ? EquipmentProvider.getEquipmentById(equipmentId) : undefined),
    [equipmentId]
  );

  useEffect(() => {
    if (item) {
      recordRecentView('equipment', item.equipment_id, item.nameZh);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.equipment_id]);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-lg font-bold text-[#0B1736]">未找到对应装备</h1>
        <Link
          to="/equipment"
          className="mt-4 inline-flex items-center rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-semibold text-white"
        >
          返回装备数据库
        </Link>
      </div>
    );
  }

  const price = ProductPriceProvider.formatPriceRange(item);
  const isComparing = userState.compareEquipmentIds.includes(item.equipment_id);
  const isMine = userState.myEquipmentIds.includes(item.equipment_id);
  const related = item.relatedEquipmentIds
    .map((id) => EquipmentProvider.getEquipmentById(id))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const scoreBars = item.proScores
    ? [
        { label: '进攻穿透', value: item.proScores.attack },
        { label: '防守摆脱', value: item.proScores.defense },
        { label: '落点控球', value: item.proScores.control },
        { label: '挥速连贯', value: item.proScores.continuity },
        { label: '上手容错', value: item.proScores.forgiveness },
      ]
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-5 sm:py-8 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>返回装备库</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCompareEquipment(item.equipment_id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors ${
              isComparing
                ? 'border-[#165DFF] bg-[#165DFF] text-white'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>{isComparing ? '已在对比栏' : '加入横向对比'}</span>
          </button>
          <button
            type="button"
            onClick={() => toggleMyEquipment(item.equipment_id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              isMine
                ? 'bg-[#00D68F] text-[#0B1736]'
                : 'bg-[#0B1736] text-white hover:bg-[#13234D]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{isMine ? '已收进我的装备' : '加入我的装备'}</span>
          </button>
        </div>
      </div>

      {/* Hero Product Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <EquipmentVisual item={item} size="lg" />
        </div>
        <div className="md:col-span-7 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
              <span className="rounded bg-[#0B1736] px-2 py-0.5 font-bold text-white">
                {item.brand} {item.brandZh}
              </span>
              <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-[#165DFF]">
                {item.subCategory || EQUIPMENT_CATEGORY_LABELS[item.category]}
              </span>
              <span className="text-slate-400 tabular-nums">{item.releaseYear} 上市</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B1736]">{item.nameZh}</h1>
            <p className="mt-1 text-xs font-semibold text-[#165DFF]">{item.positioning}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.shortDesc}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs text-slate-500 mr-2">市场参考价</span>
                <span className="text-xl font-extrabold text-[#0B1736] tabular-nums">
                  {price.display}
                </span>
                {item.msrpCny && (
                  <span className="ml-2 text-xs text-slate-400 line-through tabular-nums">
                    官方指导价 ¥{item.msrpCny}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-400 tabular-nums">
                参考价更新：{price.updatedAt}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">{price.note}</p>
          </div>
        </div>
      </section>

      <ProvenanceBadge provenance={item.provenance} />

      {/* Strictly Separated Panels: Official Specs vs Pro Review vs User Score */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Official Parameters Table */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#0B1736]">品牌官方公开规格参数</h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#165DFF]">
              官方规格区
            </span>
          </div>
          <div className="divide-y divide-slate-100 text-xs sm:text-sm">
            {Object.entries(item.officialSpecs).map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 py-2.5 gap-2">
                <span className="font-semibold text-slate-500">{k}</span>
                <span className="col-span-2 font-medium text-[#0B1736]">{v}</span>
              </div>
            ))}
          </div>

          {item.officialTechNotes.length > 0 && (
            <div className="pt-3 border-t border-slate-100">
              <h3 className="text-xs font-extrabold text-[#0B1736] mb-2">官方核心技术说明</h3>
              <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                {item.officialTechNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#165DFF] font-bold">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Separated Review & User Score Area */}
        <section className="lg:col-span-5 space-y-4">
          {/* Pro Evaluation Block */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#0B1736]">专业性能测评</h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                独立测评区
              </span>
            </div>

            {item.proScores ? (
              <>
                <div className="space-y-2.5">
                  {scoreBars.map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-xs font-semibold mb-1 tabular-nums">
                        <span className="text-slate-600">{bar.label}</span>
                        <span className="text-[#0B1736]">{bar.value.toFixed(1)} / 10</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          style={{ width: `${bar.value * 10}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#165DFF] to-[#00D68F]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl p-3">
                  {item.proScores.reviewerNote}
                </p>
              </>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
                <p className="text-sm font-bold text-slate-600">暂无测评</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  本站未核实到本款完整结构化实测打分，按规不凭空生成分数。
                </p>
              </div>
            )}
          </div>

          {/* Separated User Rating Block */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#0B1736]">第三方社区用户评分</h2>
              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-700">
                独立用户区
              </span>
            </div>
            {item.userRating ? (
              <div className="text-sm font-bold text-[#0B1736]">
                {item.userRating.score} 分（{item.userRating.sampleCount} 人）
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                <Info className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-700">暂无第三方实时用户评分：</span>
                  中羽在线未开放公开评分 API，严禁伪造球友评价数字。您可通过下方「中羽在线装备库参考」直达原站查阅球友真实口碑。
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Suitable Audience + Pros & Cons */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-extrabold text-[#0B1736] mb-2">适合人群</h3>
          <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
            {item.suitableFor.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-4">
          <h3 className="text-sm font-extrabold text-[#047857] flex items-center gap-1.5 mb-2">
            <ThumbsUp className="h-4 w-4" />
            核心优势
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
            {item.pros.map((p, i) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-orange-200/80 bg-white p-4">
          <h3 className="text-sm font-extrabold text-[#FF6B2C] flex items-center gap-1.5 mb-2">
            <ThumbsDown className="h-4 w-4" />
            短板与注意事项
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
            {item.cons.map((c, i) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Purchase & Reference Links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#0B1736] flex items-center gap-1.5">
            <ShoppingBag className="h-4 w-4 text-[#165DFF]" />
            官方购买检索与外部参考入口
          </h2>
          <span className="text-[11px] text-slate-400">
            所有链接直达正规平台官方搜索或品牌官网，不虚构现货库存
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {item.purchaseLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 hover:border-[#165DFF] bg-slate-50/70 hover:bg-blue-50/40 p-3 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#0B1736]">{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#165DFF] shrink-0" />
              </div>
              {link.note && <p className="mt-1 text-[11px] text-slate-500">{link.note}</p>}
            </a>
          ))}
        </div>
      </section>

      {/* Related Equipment */}
      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold text-[#0B1736]">同类型参考装备</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {related.map((re) => (
              <Link
                key={re.equipment_id}
                to={`/equipment/${re.equipment_id}`}
                className="rounded-2xl border border-slate-200 bg-white p-3.5 hover:border-[#165DFF]/50 transition-colors"
              >
                <div className="text-xs font-extrabold text-[#0B1736]">{re.nameZh}</div>
                <div className="mt-1 text-[11px] text-slate-500 line-clamp-1">{re.positioning}</div>
                <div className="mt-2 text-xs font-bold text-[#165DFF] tabular-nums">
                  参考价 ¥{re.referencePriceMin}-{re.referencePriceMax}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
