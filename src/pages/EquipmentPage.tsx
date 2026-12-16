import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Scale,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { EquipmentVisual } from '../components/EquipmentVisual';
import { useApp } from '../context/AppContext';
import { EquipmentProvider, ProductPriceProvider } from '../providers';
import { EQUIPMENT_CATEGORY_LABELS } from '../types/domain';
import type { EquipmentCategory, EquipmentItem } from '../types/domain';

type ViewMode = 'browse' | 'compare' | 'advisor';

export const EquipmentPage: React.FC = () => {
  const {
    userState,
    toggleCompareEquipment,
    clearCompareEquipment,
    toggleMyEquipment,
  } = useApp();

  const allItems = useMemo(() => EquipmentProvider.getAllEquipment(), []);

  const [viewMode, setViewMode] = useState<ViewMode>('browse');
  const [category, setCategory] = useState<'all' | EquipmentCategory>('racket');
  const [brand, setBrand] = useState<string>('ALL');
  const [priceRange, setPriceRange] = useState<string>('ALL');
  const [weightFilter, setWeightFilter] = useState<string>('ALL');
  const [balanceFilter, setBalanceFilter] = useState<string>('ALL');
  const [flexFilter, setFlexFilter] = useState<string>('ALL');
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'popular' | 'price_asc' | 'price_desc' | 'attack'>('popular');
  const [keyword, setKeyword] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Recommender Advisor State
  const [advLevel, setAdvLevel] = useState<'零基础' | '进阶' | '高阶实战'>('进阶');
  const [advBudget, setAdvBudget] = useState<number>(1200);
  const [advStyle, setAdvStyle] = useState<EquipmentItem['playStyle'][number]>('全面拉吊');
  const [advCategory, setAdvCategory] = useState<EquipmentCategory>('racket');

  const compareItems = useMemo(
    () =>
      userState.compareEquipmentIds
        .map((id) => EquipmentProvider.getEquipmentById(id))
        .filter((e): e is EquipmentItem => Boolean(e)),
    [userState.compareEquipmentIds]
  );

  const filteredItems = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = allItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (brand !== 'ALL' && item.brand !== brand) return false;
      if (levelFilter !== 'ALL' && !item.targetLevel.includes(levelFilter as EquipmentItem['targetLevel'][number])) {
        return false;
      }
      if (priceRange === 'under300' && item.referencePriceMin >= 300) return false;
      if (priceRange === '300_800' && (item.referencePriceMax < 300 || item.referencePriceMin > 800)) return false;
      if (priceRange === '800_1400' && (item.referencePriceMax < 800 || item.referencePriceMin > 1400)) return false;
      if (priceRange === 'over1400' && item.referencePriceMax < 1400) return false;

      if (item.category === 'racket' && item.racketFilters) {
        if (weightFilter !== 'ALL' && !item.racketFilters.weightClass.includes(weightFilter)) return false;
        if (balanceFilter !== 'ALL' && item.racketFilters.balanceType !== balanceFilter) return false;
        if (flexFilter !== 'ALL' && item.racketFilters.shaftFlex !== flexFilter) return false;
      } else if (weightFilter !== 'ALL' || balanceFilter !== 'ALL' || flexFilter !== 'ALL') {
        return false;
      }

      if (q) {
        const hay = `${item.nameZh} ${item.brand} ${item.brandZh} ${item.model} ${item.positioning} ${item.shortDesc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.referencePriceMin - b.referencePriceMin;
      if (sortBy === 'price_desc') return b.referencePriceMin - a.referencePriceMin;
      if (sortBy === 'attack') return (b.proScores?.attack || 0) - (a.proScores?.attack || 0);
      return a.popularRank - b.popularRank;
    });
  }, [
    allItems,
    category,
    brand,
    priceRange,
    weightFilter,
    balanceFilter,
    flexFilter,
    levelFilter,
    sortBy,
    keyword,
  ]);

  const advisorResults = useMemo(() => {
    return allItems
      .filter((item) => item.category === advCategory)
      .map((item) => {
        let score = 0;
        const reasons: string[] = [];
        if (item.targetLevel.includes(advLevel)) {
          score += 40;
          reasons.push(`匹配「${advLevel}」上手门槛`);
        }
        if (item.referencePriceMin <= advBudget) {
          score += 35;
          reasons.push(`参考价 ¥${item.referencePriceMin} 起，符合 ¥${advBudget} 预算`);
        } else if (item.referencePriceMin <= advBudget * 1.2) {
          score += 15;
          reasons.push(`略超预算但在可考虑区间（¥${item.referencePriceMin} 起）`);
        }
        if (item.playStyle.includes(advStyle)) {
          score += 30;
          reasons.push(`契合「${advStyle}」打法定位`);
        }
        return { item, score, reasons };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [allItems, advCategory, advLevel, advBudget, advStyle]);

  const handleToggleCompare = (id: string) => {
    const res = toggleCompareEquipment(id);
    if (!res.ok && res.reason) {
      setToastMsg(res.reason);
      setTimeout(() => setToastMsg(null), 2600);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hardware Spec Database Header */}
      <section className="bg-[#0B1736] text-white court-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#60A5FA] mb-2">
                <Shield className="h-3.5 w-3.5" />
                <span>官方核实规格参数 · 测评与用户评分严格分离 · 合法外部查价</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                羽毛球专业装备数据库
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
                收录 YONEX、LI-NING、VICTOR、Kawasaki、Kumpoo 等主流球拍、球鞋、羽毛球与球线配件，支持多维参数筛选、2-4 款横向对比与智能选配助手。
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-1.5 rounded-xl bg-white/10 p-1 border border-white/15 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('browse')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  viewMode === 'browse' ? 'bg-white text-[#0B1736]' : 'text-slate-200 hover:text-white'
                }`}
              >
                装备库
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compare')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  viewMode === 'compare' ? 'bg-white text-[#0B1736]' : 'text-slate-200 hover:text-white'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>对比 ({compareItems.length}/4)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('advisor')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  viewMode === 'advisor' ? 'bg-[#00D68F] text-[#0B1736]' : 'text-slate-200 hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>推荐助手</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#0B1736] text-white px-4 py-2.5 text-xs font-semibold shadow-lg border border-white/15">
          {toastMsg}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-5">
        {/* VIEW 1: BROWSE DATABASE */}
        {viewMode === 'browse' && (
          <>
            {/* Category Pills + Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(['all', 'racket', 'shoes', 'shuttlecock', 'accessories'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      if (cat !== 'racket') {
                        setWeightFilter('ALL');
                        setBalanceFilter('ALL');
                        setFlexFilter('ALL');
                      }
                    }}
                    className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                      category === cat
                        ? 'bg-[#0B1736] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {cat === 'all' ? '全部装备' : EQUIPMENT_CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="搜型号、品牌（如 100ZZ / 65Z3）"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-[#165DFF] focus:outline-none"
                />
              </div>
            </div>

            {/* Multi-dimensional Spec Filter Bar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1736]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#165DFF]" />
                  规格参数筛选
                </span>
                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    aria-label="排序方式"
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <option value="popular">按热门程度</option>
                    <option value="price_asc">参考价从低到高</option>
                    <option value="price_desc">参考价从高到低</option>
                    <option value="attack">按进攻评分排序</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  aria-label="品牌筛选"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                >
                  <option value="ALL">全部品牌</option>
                  <option value="YONEX">YONEX 尤尼克斯</option>
                  <option value="LI-NING">LI-NING 李宁</option>
                  <option value="VICTOR">VICTOR 胜利</option>
                  <option value="Kawasaki">Kawasaki 川崎</option>
                  <option value="Kumpoo">Kumpoo 熏风</option>
                </select>

                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  aria-label="价格区间筛选"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                >
                  <option value="ALL">全部价格区间</option>
                  <option value="under300">¥300 以下</option>
                  <option value="300_800">¥300 - ¥800</option>
                  <option value="800_1400">¥800 - ¥1400</option>
                  <option value="over1400">¥1400 以上旗舰</option>
                </select>

                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  aria-label="适用人群筛选"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                >
                  <option value="ALL">全部适用人群</option>
                  <option value="零基础">零基础新手</option>
                  <option value="进阶">进阶球友</option>
                  <option value="高阶实战">高阶实战</option>
                </select>

                {(category === 'racket' || category === 'all') && (
                  <>
                    <select
                      value={weightFilter}
                      onChange={(e) => setWeightFilter(e.target.value)}
                      aria-label="球拍重量筛选"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <option value="ALL">重量（不限）</option>
                      <option value="3U">3U</option>
                      <option value="4U">4U</option>
                      <option value="5U">5U</option>
                    </select>

                    <select
                      value={balanceFilter}
                      onChange={(e) => setBalanceFilter(e.target.value)}
                      aria-label="平衡点筛选"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <option value="ALL">平衡点（不限）</option>
                      <option value="头重进攻">头重进攻</option>
                      <option value="平衡全面">平衡全面</option>
                      <option value="头轻速度">头轻速度</option>
                    </select>

                    <select
                      value={flexFilter}
                      onChange={(e) => setFlexFilter(e.target.value)}
                      aria-label="中杆硬度筛选"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                    >
                      <option value="ALL">硬度（不限）</option>
                      <option value="超硬">超硬</option>
                      <option value="硬">硬</option>
                      <option value="适中偏硬">适中偏硬</option>
                      <option value="适中">适中</option>
                    </select>
                  </>
                )}
              </div>
            </div>

            {/* Equipment Spec Cards Grid */}
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs text-slate-500">
                当前筛选条件下暂无装备，请放宽条件重试。
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => {
                  const price = ProductPriceProvider.formatPriceRange(item);
                  const isComparing = userState.compareEquipmentIds.includes(item.equipment_id);
                  const isMine = userState.myEquipmentIds.includes(item.equipment_id);
                  return (
                    <div
                      key={item.equipment_id}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs hover:border-[#165DFF]/45 hover:shadow-md transition-all flex flex-col justify-between gap-3"
                    >
                      <div>
                        <Link to={`/equipment/${item.equipment_id}`} className="block">
                          <EquipmentVisual item={item} />
                        </Link>
                        <div className="mt-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                              {item.subCategory || EQUIPMENT_CATEGORY_LABELS[item.category]}
                            </span>
                            {item.proScores ? (
                              <span className="text-[11px] font-bold text-[#165DFF] tabular-nums">
                                进攻 {item.proScores.attack} · 控球 {item.proScores.control}
                              </span>
                            ) : (
                              <span className="text-[11px] font-medium text-slate-400">暂无测评</span>
                            )}
                          </div>
                          <Link to={`/equipment/${item.equipment_id}`} className="group block mt-1.5">
                            <h2 className="text-sm font-extrabold text-[#0B1736] group-hover:text-[#165DFF] transition-colors">
                              {item.nameZh}
                            </h2>
                            <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                              {item.positioning}
                            </p>
                          </Link>

                          {/* Key Spec Chips */}
                          {item.racketFilters && (
                            <div className="mt-2.5 flex flex-wrap gap-1 text-[10px]">
                              <span className="rounded bg-blue-50 px-1.5 py-0.5 font-semibold text-[#165DFF]">
                                {item.racketFilters.balanceType}
                              </span>
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
                                {item.racketFilters.shaftFlex}
                              </span>
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600 tabular-nums">
                                最高 {item.racketFilters.maxTensionLbs} 磅
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-2.5">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <span className="text-sm font-extrabold text-[#0B1736] tabular-nums">
                              {price.display}
                            </span>
                            <span className="ml-1 text-[10px] text-slate-400">参考价</span>
                          </div>
                          <span className="text-[10px] text-slate-400 tabular-nums">
                            {price.updatedAt}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(item.equipment_id)}
                            className={`rounded-lg py-1.5 font-semibold border transition-colors ${
                              isComparing
                                ? 'border-[#165DFF] bg-[#165DFF] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {isComparing ? '已选对比' : '+ 对比'}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleMyEquipment(item.equipment_id)}
                            className={`rounded-lg py-1.5 font-semibold border transition-colors ${
                              isMine
                                ? 'border-[#00D68F] bg-emerald-50 text-[#047857]'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {isMine ? '✓ 我的装备' : '+ 装备库'}
                          </button>
                          <Link
                            to={`/equipment/${item.equipment_id}`}
                            className="rounded-lg py-1.5 font-bold bg-[#0B1736] text-white text-center hover:bg-[#13234D]"
                          >
                            详情参数
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Floating Compare Drawer Bar */}
            {compareItems.length > 0 && (
              <div className="sticky bottom-20 lg:bottom-4 z-30 rounded-2xl bg-[#0B1736] text-white p-3.5 shadow-xl border border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#00D68F] flex items-center gap-1">
                    <Scale className="h-4 w-4" />
                    对比栏 ({compareItems.length}/4)
                  </span>
                  {compareItems.map((ci) => (
                    <span
                      key={ci.equipment_id}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2 py-1 text-[11px] font-medium"
                    >
                      <span className="truncate max-w-[120px]">{ci.model}</span>
                      <button
                        type="button"
                        onClick={() => handleToggleCompare(ci.equipment_id)}
                        className="text-slate-300 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={clearCompareEquipment}
                    className="rounded-lg bg-white/10 hover:bg-white/15 px-2.5 py-1.5 text-xs text-slate-300"
                  >
                    清空
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('compare')}
                    disabled={compareItems.length < 2}
                    className="rounded-lg bg-[#165DFF] hover:bg-[#0E4AD8] disabled:opacity-40 px-4 py-1.5 text-xs font-bold text-white"
                  >
                    开始横向对比
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* VIEW 2: SIDE-BY-SIDE COMPARE (2-4 ITEMS) */}
        {viewMode === 'compare' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#0B1736]">
                  装备横向参数对比（支持 2-4 款）
                </h2>
                <p className="text-xs text-slate-500">
                  并排对比官方规格、市场参考价、五维测评评分、适用人群与优缺点差异。
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('browse')}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700"
                >
                  + 继续添加装备
                </button>
                {compareItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCompareEquipment}
                    className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    清空对比栏
                  </button>
                )}
              </div>
            </div>

            {compareItems.length < 2 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <Scale className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                <p className="text-sm font-bold text-[#0B1736]">
                  请至少选择 2 款装备进行横向对比（当前已选 {compareItems.length} 款）
                </p>
                <button
                  type="button"
                  onClick={() => setViewMode('browse')}
                  className="mt-4 rounded-xl bg-[#165DFF] px-4 py-2 text-xs font-bold text-white"
                >
                  前往装备库选择
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      <th className="p-3.5 w-32 font-bold text-slate-500">对比维度</th>
                      {compareItems.map((item) => (
                        <th key={item.equipment_id} className="p-3.5 align-top">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/equipment/${item.equipment_id}`}
                              className="font-extrabold text-sm text-[#0B1736] hover:text-[#165DFF]"
                            >
                              {item.nameZh}
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleToggleCompare(item.equipment_id)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-1 text-[11px] font-medium text-slate-500">
                            {item.brand} · {item.releaseYear}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">参考价格</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 font-extrabold text-[#165DFF] tabular-nums">
                          ¥{i.referencePriceMin} - ¥{i.referencePriceMax}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">产品定位</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 text-slate-700">{i.positioning}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">重量 / 平衡 / 硬度</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 text-slate-700">
                          {i.racketFilters
                            ? `${i.racketFilters.weightClass} · ${i.racketFilters.balanceType} · ${i.racketFilters.shaftFlex}`
                            : i.officialSpecs['单只重量'] || i.officialSpecs['类型'] || '见详情页'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">专业性能评估</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 tabular-nums">
                          {i.proScores ? (
                            <div className="space-y-1">
                              <div>进攻：{i.proScores.attack} / 防守：{i.proScores.defense}</div>
                              <div>控球：{i.proScores.control} / 连贯：{i.proScores.continuity}</div>
                              <div>容错：{i.proScores.forgiveness}</div>
                            </div>
                          ) : (
                            <span className="text-slate-400">暂无测评</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">适合人群</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 text-slate-700">
                          {i.suitableFor.join('；')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">核心优势</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 text-[#047857]">
                          <ul className="space-y-1">
                            {i.pros.map((p, idx) => (
                              <li key={idx}>• {p}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-slate-600 bg-slate-50/40">注意事项 / 不足</td>
                      {compareItems.map((i) => (
                        <td key={i.equipment_id} className="p-3.5 text-orange-700">
                          <ul className="space-y-1">
                            {i.cons.map((c, idx) => (
                              <li key={idx}>• {c}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: INTERACTIVE EQUIPMENT ADVISOR */}
        {viewMode === 'advisor' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#165DFF]" />
                <h2 className="text-base font-extrabold text-[#0B1736]">装备推荐助手</h2>
              </div>
              <p className="text-xs text-slate-500">
                完全基于本站核实装备数据库进行多条件匹配，输出推荐理由与官方查价入口。
              </p>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">1. 想挑选哪类装备？</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['racket', 'shoes', 'shuttlecock', 'accessories'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setAdvCategory(cat)}
                        className={`rounded-xl border py-2 font-semibold ${
                          advCategory === cat
                            ? 'border-[#165DFF] bg-blue-50 text-[#165DFF]'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {EQUIPMENT_CATEGORY_LABELS[cat]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">2. 当前羽球水平？</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['零基础', '进阶', '高阶实战'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setAdvLevel(lvl)}
                        className={`rounded-xl border py-2 font-semibold ${
                          advLevel === lvl
                            ? 'border-[#0B1736] bg-[#0B1736] text-white'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">3. 偏好打法 / 场景？</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['暴力进攻', '速度连贯', '全面拉吊', '防守控球', '综合训练'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setAdvStyle(st)}
                        className={`rounded-lg border px-2.5 py-1.5 font-semibold ${
                          advStyle === st
                            ? 'border-[#165DFF] bg-[#165DFF] text-white'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1.5">
                    <label htmlFor="budget-slider">4. 预算上限（人民币）</label>
                    <span className="text-[#165DFF] tabular-nums">¥{advBudget}</span>
                  </div>
                  <input
                    id="budget-slider"
                    type="range"
                    min={100}
                    max={2200}
                    step={50}
                    value={advBudget}
                    onChange={(e) => setAdvBudget(Number(e.target.value))}
                    className="w-full accent-[#165DFF]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                    <span>¥100</span>
                    <span>¥600</span>
                    <span>¥1200</span>
                    <span>¥2200</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-sm font-extrabold text-[#0B1736]">
                为你从真实装备库匹配的 TOP 推荐
              </h3>
              {advisorResults.map(({ item, reasons }, idx) => (
                <div
                  key={item.equipment_id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#0B1736] px-2 py-0.5 text-[10px] font-bold text-[#00D68F]">
                        推荐 #{idx + 1}
                      </span>
                      <span className="text-xs font-extrabold text-[#165DFF] tabular-nums">
                        参考价 ¥{item.referencePriceMin}-{item.referencePriceMax}
                      </span>
                    </div>
                    <Link
                      to={`/equipment/${item.equipment_id}`}
                      className="block text-sm font-extrabold text-[#0B1736] hover:text-[#165DFF]"
                    >
                      {item.nameZh}
                    </Link>
                    <p className="text-xs text-slate-500">{item.positioning}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {reasons.map((r, rIdx) => (
                        <span
                          key={rIdx}
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-[#047857]"
                        >
                          <Check className="h-3 w-3" />
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <Link
                      to={`/equipment/${item.equipment_id}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0B1736] px-3.5 py-2 text-xs font-bold text-white"
                    >
                      查看参数 <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {item.purchaseLinks[1] && (
                      <a
                        href={item.purchaseLinks[1].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-[#165DFF]"
                      >
                        京东查价 <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
