import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, Pause, Play, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  FALLBACK_CUES,
  LESSON_COURT_PLAYS,
  LESSON_PHOTO_MAP,
  LESSON_SIDE_VISUALS,
} from '../data/lessonVisualConfig';
import type {
  CourtPlaySpec,
  PhotoLessonSpec,
  SideInfographicKind,
} from '../data/lessonVisualConfig';
import type { DiagramType } from '../types/domain';

/**
 * 严格按世界羽联（BWF）标准 1:1 等比绘制的俯视羽毛球场
 * 比例：1m = 38px -> 13.40m = 510px (x: 55..565)，6.10m = 232px (y: 54..286)
 */
const RealTopCourt: React.FC<{
  highlightMode?: 'none' | 'singles' | 'doubles_serve';
  showDimensions?: boolean;
  children?: React.ReactNode;
}> = ({ highlightMode = 'none', showDimensions = false, children }) => (
  <svg viewBox="0 0 620 330" className="w-full h-auto rounded-xl bg-[#0A192F]">
    <defs>
      <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#00D68F" />
      </marker>
      <marker id="arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF6B2C" />
      </marker>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
      </marker>
      <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
      </marker>
    </defs>

    <rect width="620" height="330" fill="#0A192F" />
    <rect x="34" y="36" width="552" height="268" rx="6" fill="#0E7C5B" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.5" />

    {highlightMode === 'singles' && (
      <rect x="55" y="71.5" width="510" height="197" fill="#165DFF" fillOpacity="0.28" />
    )}
    {highlightMode === 'doubles_serve' && (
      <>
        <rect x="84" y="170" width="151" height="116" fill="#FF6B2C" fillOpacity="0.28" />
        <rect x="385" y="54" width="151" height="116" fill="#00D68F" fillOpacity="0.28" />
      </>
    )}

    {/* BWF Official Court Lines */}
    <rect x="55" y="54" width="510" height="232" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
    <line x1="55" y1="71.5" x2="565" y2="71.5" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="55" y1="268.5" x2="565" y2="268.5" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="84" y1="54" x2="84" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="536" y1="54" x2="536" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="235" y1="54" x2="235" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />
    <line x1="385" y1="54" x2="385" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />
    <line x1="55" y1="170" x2="235" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="385" y1="170" x2="565" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />

    {/* Center Net + Net Posts */}
    <line x1="310" y1="48" x2="310" y2="292" stroke="#0F172A" strokeWidth="6" strokeOpacity="0.45" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#F8FAFC" strokeWidth="2.6" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#00D68F" strokeWidth="1.4" strokeDasharray="5 4" />
    <circle cx="310" cy="48" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />
    <circle cx="310" cy="292" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />

    <text x="310" y="318" textAnchor="middle" fill="#94A3B8" fontSize="10.2" fontWeight="600">
      BWF 标准场地 1:1 等比图：13.40m × 6.10m（单打内线 5.18m · 前发球线 1.98m · 后发球线 0.76m）
    </text>

    {showDimensions && (
      <g fill="#E2E8F0" fontSize="9.5" fontWeight="600" opacity="0.92">
        <text x="145" y="114" textAnchor="middle">左发球区 (奇)</text>
        <text x="145" y="232" textAnchor="middle">右发球区 (偶)</text>
        <text x="272" y="173" textAnchor="middle" fill="#A7F3D0">前场区</text>
        <text x="348" y="173" textAnchor="middle" fill="#A7F3D0">前场区</text>
        <text x="460" y="114" textAnchor="middle">右发球区 (偶)</text>
        <text x="460" y="232" textAnchor="middle">左发球区 (奇)</text>
      </g>
    )}
    {children}
  </svg>
);

function getMarkerUrl(color: string): string {
  if (color === '#FF6B2C') return 'url(#arr-orange)';
  if (color === '#60A5FA') return 'url(#arr-blue)';
  if (color === '#94A3B8') return 'url(#arr-slate)';
  return 'url(#arr-green)';
}

/** 真实比例侧视球路弧线图（用于从动作图切换对照飞行弧线） */
const RealSideTrajectory: React.FC<{
  arcType: NonNullable<PhotoLessonSpec['sideArcType']>;
}> = ({ arcType }) => (
  <svg viewBox="0 0 620 260" className="w-full h-auto rounded-xl bg-[#0A192F]">
    <rect width="620" height="260" fill="#0A192F" />
    <rect x="42" y="218" width="536" height="8" rx="2" fill="#0E7C5B" />
    <line x1="55" y1="218" x2="565" y2="218" stroke="#FFFFFF" strokeWidth="2" />
    {[
      { x: 55, label: '本方底线' },
      { x: 235, label: '前发球线' },
      { x: 310, label: '球网 1.524m' },
      { x: 385, label: '前发球线' },
      { x: 565, label: '对方底线' },
    ].map((mk) => (
      <g key={mk.x}>
        <line x1={mk.x} y1="214" x2={mk.x} y2="228" stroke="#FFFFFF" strokeWidth="1.6" />
        <text x={mk.x} y="244" textAnchor="middle" fill={mk.x === 310 ? '#00D68F' : '#94A3B8'} fontSize="10" fontWeight="600">
          {mk.label}
        </text>
      </g>
    ))}
    <rect x="307" y="162" width="6" height="29" fill="#FFFFFF" fillOpacity="0.2" stroke="#CBD5E1" strokeWidth="1" />
    <line x1="310" y1="160" x2="310" y2="218" stroke="#E2E8F0" strokeWidth="2.5" />
    <rect x="306" y="159" width="8" height="4" rx="1" fill="#FFFFFF" />

    {arcType === 'clear' && (
      <>
        <path d="M 110 102 Q 330 6 550 216" fill="none" stroke="#00D68F" strokeWidth="3.2" />
        <path d="M 110 102 Q 330 78 545 216" fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="6 4" />
        <text x="335" y="42" textAnchor="middle" fill="#00D68F" fontSize="11.5" fontWeight="700">标准高远球：高弧线直压对方底线</text>
        <text x="335" y="102" textAnchor="middle" fill="#60A5FA" fontSize="11">平高球：低平越顶突击</text>
      </>
    )}
    {arcType === 'drop' && (
      <>
        <path d="M 115 102 Q 290 120 365 216" fill="none" stroke="#00D68F" strokeWidth="3.2" />
        <path d="M 115 102 Q 330 10 548 216" fill="none" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.65" />
        <text x="275" y="132" textAnchor="middle" fill="#00D68F" fontSize="11.5" fontWeight="700">吊球：同源架拍、贴网坠落前发球线</text>
        <text x="415" y="46" textAnchor="middle" fill="#60A5FA" fontSize="10.5">对照：高远球弧线</text>
      </>
    )}
    {arcType === 'smash' && (
      <>
        <line x1="145" y1="84" x2="460" y2="216" stroke="#FF6B2C" strokeWidth="3.5" />
        <line x1="145" y1="84" x2="395" y2="216" stroke="#00D68F" strokeWidth="2.4" strokeDasharray="5 4" />
        <text x="395" y="134" fill="#FF8C5A" fontSize="11.5" fontWeight="700">重杀陡峭下压路线</text>
        <text x="265" y="156" fill="#00D68F" fontSize="11">点杀 / 劈杀落点更尖</text>
      </>
    )}
    {arcType === 'serve_fh' && (
      <>
        <line x1="120" y1="174" x2="305" y2="174" stroke="#FF6B2C" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="122" y="167" fill="#FF8C5A" fontSize="10.5" fontWeight="700">1.15m 合法发球线</text>
        <path d="M 190 182 Q 375 10 556 216" fill="none" stroke="#00D68F" strokeWidth="3.2" />
        <text x="385" y="52" textAnchor="middle" fill="#00D68F" fontSize="11.5" fontWeight="700">正手发高远球：高弧直坠对方单打底线</text>
      </>
    )}
    {(arcType === 'serve_bh' || arcType === 'net') && (
      <>
        <line x1="130" y1="174" x2="305" y2="174" stroke="#FF6B2C" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="132" y="167" fill="#FF8C5A" fontSize="10.5" fontWeight="700">1.15m 规则高度线</text>
        <path d="M 225 178 Q 310 144 392 216" fill="none" stroke="#00D68F" strokeWidth="3" />
        <path d="M 225 178 Q 380 48 536 216" fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="5 4" />
        <text x="415" y="146" fill="#00D68F" fontSize="11" fontWeight="700">贴网小球 / 搓放</text>
        <text x="425" y="88" fill="#60A5FA" fontSize="11">同动作偷后场</text>
      </>
    )}
    {(arcType === 'drive' || arcType === 'defense') && (
      <>
        <line x1="175" y1="154" x2="495" y2="158" stroke="#00D68F" strokeWidth="3" />
        <path d="M 185 186 Q 272 146 342 216" fill="none" stroke="#FF6B2C" strokeWidth="2.4" strokeDasharray="5 4" />
        <path d="M 185 186 Q 375 20 548 216" fill="none" stroke="#60A5FA" strokeWidth="2.5" />
        <text x="395" y="144" fill="#00D68F" fontSize="11" fontWeight="700">贴网平抽 / 平推</text>
        <text x="380" y="64" fill="#60A5FA" fontSize="11">接杀顶深底线</text>
      </>
    )}
  </svg>
);

/** 8 套专属侧视球路/规则/力学精讲图（每课独立绘制） */
const SideInfographicSvg: React.FC<{ kind: SideInfographicKind }> = ({ kind }) => {
  if (kind === 'sport_intro') {
    return (
      <svg viewBox="0 0 620 270" className="w-full h-auto rounded-xl bg-[#0A192F]">
        <rect width="620" height="270" fill="#0A192F" />
        <text x="310" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
          羽毛球运动核心国际标准一览（BWF Official）
        </text>
        {[
          { x: 24, title: '世界最快球拍运动', val: '493+ km/h', sub: '职业重杀初速极高、空气阻力速降', accent: '#00D68F' },
          { x: 172, title: '标准天然羽球', val: '16 片羽毛', sub: '重 4.74–5.50g · 软木球托定心', accent: '#60A5FA' },
          { x: 320, title: '标准球网高度', val: '1.524 米', sub: '场地中央 1.524m · 网柱 1.55m', accent: '#FF6B2C' },
          { x: 468, title: '奥运五大单项', val: '单/双/混', sub: '男单 · 女单 · 男双 · 女双 · 混双', accent: '#A78BFA' },
        ].map((card) => (
          <g key={card.title} transform={`translate(${card.x}, 50)`}>
            <rect width="128" height="118" rx="12" fill="#13234D" stroke={card.accent} strokeOpacity="0.65" strokeWidth="1.5" />
            <text x="64" y="26" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="700">{card.title}</text>
            <text x="64" y="62" textAnchor="middle" fill={card.accent} fontSize="18" fontWeight="900">{card.val}</text>
            <text x="64" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="9.2">{card.sub.slice(0, 10)}</text>
            <text x="64" y="106" textAnchor="middle" fill="#CBD5E1" fontSize="9.2">{card.sub.slice(10)}</text>
          </g>
        ))}
        {/* Bottom Court Scale Strip */}
        <rect x="24" y="190" width="572" height="58" rx="12" fill="#0E7C5B" fillOpacity="0.32" stroke="#00D68F" strokeOpacity="0.45" />
        <line x1="56" y1="224" x2="564" y2="224" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="310" y1="202" x2="310" y2="232" stroke="#00D68F" strokeWidth="2.5" />
        <circle cx="56" cy="224" r="4" fill="#FFFFFF" />
        <circle cx="564" cy="224" r="4" fill="#FFFFFF" />
        <text x="180" y="214" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">本方半场 6.70m</text>
        <text x="440" y="214" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">对方半场 6.70m</text>
        <text x="310" y="242" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700">全长 13.40m × 宽 6.10m · 隔网无身体接触、全年龄友好</text>
      </svg>
    );
  }

  if (kind === 'scoring_21') {
    return (
      <svg viewBox="0 0 620 270" className="w-full h-auto rounded-xl bg-[#0A192F]">
        <rect width="620" height="270" fill="#0A192F" />
        <text x="310" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
          BWF 21 分每球得分制流程图（三局两胜）
        </text>
        {[
          { x: 24, step: 'STEP 1', val: '0 → 11 分', desc: '每球得分 · 11分间歇60秒', color: '#165DFF' },
          { x: 174, step: 'STEP 2', val: '11 → 21 分', desc: '先到21分且领先≥2分胜', color: '#00D68F' },
          { x: 324, step: 'DEUCE', val: '20 - 20 平', desc: '加分赛 · 须净胜2分赢局', color: '#FF6B2C' },
          { x: 474, step: 'CAP 封顶', val: '29 - 29 平', desc: '一球决胜 · 先到30分直接赢', color: '#F59E0B' },
        ].map((b, idx) => (
          <g key={b.step}>
            <g transform={`translate(${b.x}, 52)`}>
              <rect width="122" height="108" rx="12" fill="#13234D" stroke={b.color} strokeWidth="1.8" />
              <text x="61" y="24" textAnchor="middle" fill={b.color} fontSize="10" fontWeight="800">{b.step}</text>
              <text x="61" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">{b.val}</text>
              <text x="61" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">{b.desc}</text>
            </g>
            {idx < 3 && (
              <path d={`M ${b.x + 126} 106 L ${b.x + 146} 106`} stroke="#94A3B8" strokeWidth="2" />
            )}
          </g>
        ))}
        {/* Even / Odd Serve Reminder */}
        <rect x="24" y="182" width="280" height="66" rx="12" fill="#0E7C5B" fillOpacity="0.3" stroke="#00D68F" />
        <text x="164" y="206" textAnchor="middle" fill="#00D68F" fontSize="12" fontWeight="800">发球方得分 = 偶数 (0, 2, 4...)</text>
        <text x="164" y="228" textAnchor="middle" fill="#FFFFFF" fontSize="11">站「右发球区」向对方右发球区斜发</text>

        <rect x="316" y="182" width="280" height="66" rx="12" fill="#1E3A8A" fillOpacity="0.4" stroke="#60A5FA" />
        <text x="456" y="206" textAnchor="middle" fill="#60A5FA" fontSize="12" fontWeight="800">发球方得分 = 奇数 (1, 3, 5...)</text>
        <text x="456" y="228" textAnchor="middle" fill="#FFFFFF" fontSize="11">站「左发球区」向对方左发球区斜发</text>
      </svg>
    );
  }

  if (kind === 'serve_rules_115') {
    return (
      <svg viewBox="0 0 620 270" className="w-full h-auto rounded-xl bg-[#0A192F]">
        <rect width="620" height="270" fill="#0A192F" />
        {/* Floor */}
        <rect x="38" y="222" width="544" height="8" rx="2" fill="#0E7C5B" />
        <line x1="50" y1="222" x2="570" y2="222" stroke="#FFFFFF" strokeWidth="2" />
        {/* Net */}
        <line x1="340" y1="128" x2="340" y2="222" stroke="#E2E8F0" strokeWidth="3" />
        <text x="340" y="118" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="700">球网 1.524m</text>
        {/* 1.15m Official Legal Line */}
        <line x1="50" y1="152" x2="570" y2="152" stroke="#FF6B2C" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="440" y="134" width="128" height="22" rx="6" fill="#FF6B2C" />
        <text x="504" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1.15m 合法发球红线</text>
        {/* Legal Zone Green */}
        <rect x="60" y="154" width="265" height="66" fill="#00D68F" fillOpacity="0.16" />
        <text x="192" y="192" textAnchor="middle" fill="#00D68F" fontSize="13" fontWeight="900">✓ 合法击球区（整球低于 1.15m）</text>
        {/* Illegal Zone Red */}
        <rect x="60" y="72" width="265" height="78" fill="#EF4444" fillOpacity="0.14" />
        <text x="192" y="112" textAnchor="middle" fill="#FCA5A5" fontSize="12.5" fontWeight="800">✗ 过腰/超高违例（高于 1.15m）</text>
        {/* Legal Serve Trajectory */}
        <path d="M 225 170 Q 340 118 445 220" fill="none" stroke="#00D68F" strokeWidth="3" />
        <circle cx="225" cy="170" r="6" fill="#00D68F" stroke="#FFFFFF" strokeWidth="1.5" />
        {/* 3 Rules Bottom */}
        <text x="310" y="252" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          四大铁律：① 整球 ≤ 1.15m  ② 必须先击球托  ③ 双脚不踩线不离地  ④ 向前挥拍连续无二次停顿
        </text>
      </svg>
    );
  }

  if (kind === 'net_tumble_physics') {
    return (
      <svg viewBox="0 0 620 270" className="w-full h-auto rounded-xl bg-[#0A192F]">
        <rect width="620" height="270" fill="#0A192F" />
        <text x="310" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">
          滚网球近距力学图：35° 斜切球托 → 擦网翻滚 → 垂直贴网下坠
        </text>
        {/* Close-up Net */}
        <rect x="304" y="102" width="12" height="130" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="300" y="96" width="20" height="14" rx="2" fill="#FFFFFF" />
        <text x="310" y="250" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="700">白色网带顶沿 (1.524m)</text>
        {/* Racket Slice Angle 35 deg */}
        <line x1="150" y1="138" x2="255" y2="108" stroke="#60A5FA" strokeWidth="5" strokeLinecap="round" />
        <path d="M 185 148 L 265 124" stroke="#FF6B2C" strokeWidth="3" strokeDasharray="5 3" />
        <text x="175" y="168" textAnchor="middle" fill="#FF8C5A" fontSize="11" fontWeight="800">拍面 35° 薄切球托底缘</text>
        {/* Tumbling Arc over Tape */}
        <path d="M 248 106 Q 310 64 358 98 Q 378 140 374 228" fill="none" stroke="#00D68F" strokeWidth="3.5" />
        <circle cx="310" cy="80" r="14" fill="none" stroke="#00D68F" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="310" cy="80" r="5" fill="#FFFFFF" />
        <text x="310" y="54" textAnchor="middle" fill="#00D68F" fontSize="11" fontWeight="800">强烈前旋翻滚擦带</text>
        {/* Drop Zone */}
        <rect x="350" y="206" width="76" height="24" rx="6" fill="#00D68F" fillOpacity="0.25" stroke="#00D68F" />
        <text x="388" y="222" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="800">贴网 0.4m 死区</text>
        {/* Bad Push comparison */}
        <path d="M 248 106 Q 350 72 485 188" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
        <text x="488" y="176" textAnchor="middle" fill="#FCA5A5" fontSize="10.5" fontWeight="700">✗ 硬推过长被对手扑死</text>
      </svg>
    );
  }

  // Standard 1:1 Side-View Court Frame for: flat_clear_arc, standing_smash_angle, lift_forehand, lift_backhand
  return (
    <svg viewBox="0 0 620 270" className="w-full h-auto rounded-xl bg-[#0A192F]">
      <rect width="620" height="270" fill="#0A192F" />
      <rect x="42" y="222" width="536" height="8" rx="2" fill="#0E7C5B" />
      <line x1="55" y1="222" x2="565" y2="222" stroke="#FFFFFF" strokeWidth="2" />
      {[
        { x: 55, label: '本方底线' },
        { x: 235, label: '前发球线' },
        { x: 310, label: '球网 1.524m' },
        { x: 385, label: '前发球线' },
        { x: 536, label: '双打后线' },
        { x: 565, label: '底线' },
      ].map((mk) => (
        <g key={mk.x}>
          <line x1={mk.x} y1="218" x2={mk.x} y2="232" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={mk.x} y="248" textAnchor="middle" fill={mk.x === 310 ? '#00D68F' : '#94A3B8'} fontSize="9.5" fontWeight="600">
            {mk.label}
          </text>
        </g>
      ))}
      <line x1="310" y1="164" x2="310" y2="222" stroke="#E2E8F0" strokeWidth="2.8" />
      <rect x="306" y="162" width="8" height="4" rx="1" fill="#FFFFFF" />

      {kind === 'flat_clear_arc' && (
        <>
          <path d="M 110 105 Q 330 8 552 220" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
          <path d="M 122 105 Q 340 72 554 220" fill="none" stroke="#FF6B2C" strokeWidth="3.6" />
          {/* Opponent intercept ceiling */}
          <line x1="420" y1="126" x2="465" y2="126" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 3" />
          <text x="442" y="144" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">对手拦截极限</text>
          <text x="330" y="34" textAnchor="middle" fill="#60A5FA" fontSize="10.5">对照：普通高远球（飞行慢 0.4s）</text>
          <text x="335" y="96" textAnchor="middle" fill="#FF8C5A" fontSize="12" fontWeight="800">平高球：低平高速越顶直压底线!</text>
        </>
      )}

      {kind === 'standing_smash_angle' && (
        <>
          {/* Good forward contact point */}
          <circle cx="155" cy="96" r="7" fill="#00D68F" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="155" y1="96" x2="442" y2="220" stroke="#00D68F" strokeWidth="3.6" />
          <text x="155" y="76" textAnchor="middle" fill="#00D68F" fontSize="10.5" fontWeight="800">✓ 身前 25cm 黄金点 (32° 陡峭下压)</text>
          {/* Bad behind-head contact */}
          <circle cx="105" cy="108" r="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="105" y1="108" x2="555" y2="178" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" />
          <text x="455" y="148" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="700">✗ 脑后击球必压不住打飘出界</text>
          <rect x="412" y="206" width="66" height="16" rx="4" fill="#00D68F" fillOpacity="0.3" stroke="#00D68F" />
          <text x="445" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">重杀靶区</text>
        </>
      )}

      {kind === 'lift_forehand' && (
        <>
          <circle cx="255" cy="186" r="7" fill="#00D68F" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M 255 186 Q 405 16 552 220" fill="none" stroke="#00D68F" strokeWidth="3.5" />
          <path d="M 255 186 Q 375 96 462 220" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="536" y="204" width="29" height="18" rx="3" fill="#00D68F" fillOpacity="0.35" stroke="#00D68F" />
          <text x="415" y="42" textAnchor="middle" fill="#00D68F" fontSize="12" fontWeight="800">✓ 正手内旋挑球：高深越顶直落底线</text>
          <text x="422" y="138" textAnchor="middle" fill="#FCA5A5" fontSize="10">✗ 半场浅球等于白送对手杀球</text>
          <text x="208" y="190" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700">右前场抢前点</text>
        </>
      )}

      {kind === 'lift_backhand' && (
        <>
          <circle cx="252" cy="184" r="7" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M 252 184 Q 402 18 552 220" fill="none" stroke="#60A5FA" strokeWidth="3.5" />
          <path d="M 252 184 Q 370 102 456 220" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="536" y="204" width="29" height="18" rx="3" fill="#60A5FA" fillOpacity="0.35" stroke="#60A5FA" />
          <text x="415" y="42" textAnchor="middle" fill="#60A5FA" fontSize="12" fontWeight="800">✓ 反手拇指顶挑：外旋爆发直顶对方底线</text>
          <text x="422" y="138" textAnchor="middle" fill="#FCA5A5" fontSize="10">✗ 仅靠大臂硬抡挑不远</text>
          <text x="202" y="188" textAnchor="middle" fill="#BFDBFE" fontSize="10" fontWeight="700">左前场拇指发力</text>
        </>
      )}
    </svg>
  );
};

/** 渲染单帧 1:1 BWF 场地战术元素（被动画舞台和课程目录缩略图复用） */
const CourtPlayFrameLayer: React.FC<{ play: CourtPlaySpec; stepIdx: number }> = ({ play, stepIdx }) => {
  const frame = play.frames[stepIdx] || play.frames[0];
  return (
    <RealTopCourt highlightMode={frame.highlightMode} showDimensions={frame.showDimensions}>
      {/* Highlighted Target Zones */}
      {frame.zones?.map((z, idx) => (
        <g key={idx}>
          <rect
            x={z.x}
            y={z.y}
            width={z.w}
            height={z.h}
            rx="6"
            fill={z.color}
            fillOpacity="0.28"
            stroke={z.color}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          {z.label && (
            <text
              x={z.x + z.w / 2}
              y={z.y + z.h / 2 + 3.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontWeight="800"
            >
              {z.label}
            </text>
          )}
        </g>
      ))}

      {/* Arrows */}
      {frame.arrows?.map((a, idx) => {
        const mx = (a.from[0] + a.to[0]) / 2;
        const my = (a.from[1] + a.to[1]) / 2;
        return (
          <g key={idx}>
            <line
              x1={a.from[0]}
              y1={a.from[1]}
              x2={a.to[0]}
              y2={a.to[1]}
              stroke={a.color}
              strokeWidth="2.8"
              strokeDasharray={a.dashed ? '6 4' : undefined}
              markerEnd={getMarkerUrl(a.color)}
            />
            {a.label && (
              <g transform={`translate(${mx}, ${my - 10})`}>
                <rect x="-34" y="-9" width="68" height="16" rx="4" fill="#0B1736" fillOpacity="0.88" stroke={a.color} strokeWidth="0.9" />
                <text x="0" y="2.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                  {a.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Opponents */}
      {frame.opponents?.map((op, idx) => (
        <g key={`o-${idx}`} transform={`translate(${op.x}, ${op.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
          <circle r="13" fill={op.color} stroke="#CBD5E1" strokeWidth="1.8" />
          <text y="3.5" textAnchor="middle" fill={op.textColor || '#FFFFFF'} fontSize="9.5" fontWeight="800">
            {op.label}
          </text>
        </g>
      ))}

      {/* Players */}
      {frame.players.map((pl, idx) => (
        <g key={`p-${idx}`} transform={`translate(${pl.x}, ${pl.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
          <circle r="21" fill={pl.color} fillOpacity="0.22" />
          <circle r="14" fill={pl.color} stroke="#FFFFFF" strokeWidth="2.2" />
          <text y="4" textAnchor="middle" fill={pl.textColor || '#FFFFFF'} fontSize="9.5" fontWeight="900">
            {pl.label}
          </text>
        </g>
      ))}

      {/* Shuttle Target Marker */}
      {frame.shuttle && (
        <g transform={`translate(${frame.shuttle[0]}, ${frame.shuttle[1]})`}>
          <circle r="12" fill="#FF6B2C" fillOpacity="0.3" />
          <circle r="5.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="2" />
        </g>
      )}

      {/* Top Live Step Pill */}
      <g transform="translate(34, 6)">
        <rect width="370" height="24" rx="12" fill="#13234D" stroke="#165DFF" />
        <text x="12" y="16" fill="#00D68F" fontSize="11" fontWeight="800">{frame.cue.shortTitle}</text>
        <text x="134" y="16" fill="#E2E8F0" fontSize="10.2">{frame.cue.tag}</text>
      </g>
    </RealTopCourt>
  );
};

export const InteractiveLessonStage: React.FC<{
  lessonId?: string;
  type: DiagramType;
  caption: string;
}> = ({ lessonId, type, caption }) => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [showTrajectory, setShowTrajectory] = useState(false);

  const photoSpec = lessonId ? LESSON_PHOTO_MAP[lessonId] : undefined;
  const sideSpec = lessonId ? LESSON_SIDE_VISUALS[lessonId] : undefined;
  const courtPlay = (lessonId ? LESSON_COURT_PLAYS[lessonId] : undefined) || LESSON_COURT_PLAYS['les-beg-02'];

  useEffect(() => {
    setStep(0);
    setPlaying(true);
    setShowTrajectory(false);
  }, [lessonId, type]);

  useEffect(() => {
    if (photoSpec || sideSpec || !playing) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, slowMo ? 2600 : 1550);
    return () => clearInterval(interval);
  }, [photoSpec, sideSpec, playing, slowMo]);

  // =================== MODE A: 25 DEDICATED STUDIO PHOTO LESSONS ===================
  if (photoSpec) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-extrabold text-[#165DFF]">
              <Sparkles className="h-3.5 w-3.5" />
              {photoSpec.badge}
            </span>
            {photoSpec.sideArcType && (
              <button
                type="button"
                onClick={() => setShowTrajectory((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors ${
                  showTrajectory
                    ? 'border-[#0B1736] bg-[#0B1736] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#165DFF]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{showTrajectory ? '切回真人动作图' : '对照标准球路弧线'}</span>
              </button>
            )}
          </div>

          {showTrajectory && photoSpec.sideArcType ? (
            <RealSideTrajectory arcType={photoSpec.sideArcType} />
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC] flex items-center justify-center p-1 sm:p-2">
              <img
                src={photoSpec.imgSrc}
                alt={photoSpec.badge}
                className={`${
                  photoSpec.compact ? 'max-h-[380px] sm:max-h-[420px] w-auto' : 'w-full h-auto'
                } object-contain block rounded-lg`}
              />
            </div>
          )}

          <p className="text-xs font-medium text-slate-600 leading-relaxed px-1">
            {photoSpec.subtitle}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {photoSpec.cues.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-left"
              >
                <div className="text-xs font-extrabold text-[#0B1736]">{c.shortTitle}</div>
                <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{c.tag}</div>
              </div>
            ))}
          </div>
        </div>

        {photoSpec.compareImg && (
          <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1736]">
                正误手型实景对比（一眼告别「苍蝇拍」）
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">左对 · 右错</span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC]">
              <img
                src={photoSpec.compareImg}
                alt="正误握拍实景对比图"
                className="w-full h-auto object-contain block"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] sm:text-xs font-bold">
              <div className="flex items-start gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200/80 px-3 py-2 text-[#065F46]">
                <CheckCircle2 className="h-4 w-4 text-[#047857] shrink-0 mt-0.5" />
                <span>{photoSpec.leftCaption}</span>
              </div>
              <div className="flex items-start gap-1.5 rounded-xl bg-red-50 border border-red-200/80 px-3 py-2 text-red-700">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>{photoSpec.rightCaption}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =================== MODE B: 8 DEDICATED SIDE-VIEW / RULES INFOGRAPHIC LESSONS ===================
  if (sideSpec) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-[#047857]">
            <Sparkles className="h-3.5 w-3.5" />
            {sideSpec.badge}
          </span>
        </div>

        <SideInfographicSvg kind={sideSpec.kind} />

        <p className="text-xs font-medium text-slate-600 leading-relaxed px-1">{sideSpec.subtitle}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {sideSpec.cues.map((c, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 text-left">
              <div className="text-xs font-extrabold text-[#0B1736]">{c.shortTitle}</div>
              <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{c.tag}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =================== MODE C: 48 BESPOKE 1:1 BWF ANIMATED COURT PLAYBOOKS ===================
  const cues = courtPlay.frames.map((f) => f.cue) || FALLBACK_CUES[type];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-extrabold text-[#165DFF]">
          <Sparkles className="h-3.5 w-3.5" />
          {courtPlay.badge}
        </span>
      </div>

      <CourtPlayFrameLayer play={courtPlay} stepIdx={step} />

      <p className="text-xs font-medium text-slate-600 leading-relaxed px-1">{courtPlay.subtitle}</p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#0B1736] hover:bg-[#13234D] px-3 py-1.5 text-xs font-bold text-white"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? '暂停演示' : '播放动画'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSlowMo((s) => !s)}
            className={`rounded-xl px-2.5 py-1.5 text-xs font-bold border transition-colors ${
              slowMo
                ? 'border-[#165DFF] bg-blue-50 text-[#165DFF]'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {slowMo ? '0.5× 慢动作' : '1.0× 常速'}
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="rounded-xl border border-slate-200 bg-slate-50 p-1.5 text-slate-500 hover:text-slate-800"
            aria-label="重播第一步"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="text-[11px] text-slate-400 hidden sm:inline">{caption}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {cues.map((c, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setStep(idx);
              setPlaying(false);
            }}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              step === idx
                ? 'border-[#165DFF] bg-blue-50/80 shadow-xs'
                : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
            }`}
          >
            <div className={`text-xs font-extrabold ${step === idx ? 'text-[#165DFF]' : 'text-[#0B1736]'}`}>
              {c.shortTitle}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{c.tag}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

/** Course Catalog Thumbnail: 1-to-1 Per-Lesson Unique Thumbnail (Photo / Side Diagram / Exact Court Play) */
export const LessonThumbSvg: React.FC<{ lessonId?: string; type: DiagramType }> = ({ lessonId }) => {
  const photoSpec = lessonId ? LESSON_PHOTO_MAP[lessonId] : undefined;
  if (photoSpec) {
    return (
      <img
        src={photoSpec.imgSrc}
        alt={photoSpec.badge}
        loading="lazy"
        className={`w-full h-full rounded-lg bg-[#F8FAFC] ${
          photoSpec.compact ? 'object-contain p-0.5' : 'object-cover'
        }`}
      />
    );
  }

  const sideSpec = lessonId ? LESSON_SIDE_VISUALS[lessonId] : undefined;
  if (sideSpec) {
    return (
      <div className="w-full h-full rounded-lg overflow-hidden bg-[#0A192F] flex items-center justify-center">
        <svg viewBox="0 0 120 68" className="w-full h-full">
          <rect width="120" height="68" fill="#0A192F" />
          <line x1="10" y1="54" x2="110" y2="54" stroke="#0E7C5B" strokeWidth="3" />
          <line x1="60" y1="36" x2="60" y2="54" stroke="#E2E8F0" strokeWidth="1.5" />
          {sideSpec.kind === 'scoring_21' && (
            <>
              <rect x="14" y="14" width="28" height="24" rx="4" fill="#165DFF" />
              <text x="28" y="30" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">21</text>
              <rect x="46" y="14" width="28" height="24" rx="4" fill="#00D68F" />
              <text x="60" y="30" textAnchor="middle" fill="#0B1736" fontSize="10" fontWeight="900">20平</text>
              <rect x="78" y="14" width="28" height="24" rx="4" fill="#FF6B2C" />
              <text x="92" y="30" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="900">30封</text>
            </>
          )}
          {sideSpec.kind === 'serve_rules_115' && (
            <>
              <line x1="12" y1="34" x2="108" y2="34" stroke="#FF6B2C" strokeWidth="1.4" strokeDasharray="3 2" />
              <text x="34" y="30" fill="#FF8C5A" fontSize="8" fontWeight="800">1.15m</text>
              <path d="M 38 40 Q 60 22 86 52" fill="none" stroke="#00D68F" strokeWidth="2" />
            </>
          )}
          {sideSpec.kind === 'flat_clear_arc' && (
            <>
              <path d="M 20 26 Q 62 4 106 52" fill="none" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="2 2" />
              <path d="M 22 26 Q 64 20 106 52" fill="none" stroke="#FF6B2C" strokeWidth="2.2" />
            </>
          )}
          {sideSpec.kind === 'standing_smash_angle' && (
            <>
              <circle cx="30" cy="20" r="3" fill="#00D68F" />
              <line x1="30" y1="20" x2="88" y2="52" stroke="#00D68F" strokeWidth="2.4" />
            </>
          )}
          {(sideSpec.kind === 'lift_forehand' || sideSpec.kind === 'lift_backhand') && (
            <path
              d="M 48 44 Q 76 6 106 52"
              fill="none"
              stroke={sideSpec.kind === 'lift_forehand' ? '#00D68F' : '#60A5FA'}
              strokeWidth="2.3"
            />
          )}
          {sideSpec.kind === 'net_tumble_physics' && (
            <>
              <path d="M 46 32 Q 60 18 72 32 Q 76 42 74 52" fill="none" stroke="#00D68F" strokeWidth="2.2" />
              <circle cx="60" cy="24" r="3.5" fill="none" stroke="#FF6B2C" strokeWidth="1.4" />
            </>
          )}
          {sideSpec.kind === 'sport_intro' && (
            <>
              <text x="60" y="26" textAnchor="middle" fill="#00D68F" fontSize="11" fontWeight="900">493 km/h</text>
              <text x="60" y="42" textAnchor="middle" fill="#CBD5E1" fontSize="7.5" fontWeight="700">13.4m × 6.1m</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  const play = (lessonId ? LESSON_COURT_PLAYS[lessonId] : undefined) || LESSON_COURT_PLAYS['les-beg-02'];
  const previewFrame = play.frames[1] || play.frames[0];
  const sx = (x: number) => 12 + ((x - 55) / 510) * 96;
  const sy = (y: number) => 12 + ((y - 54) / 232) * 44;

  return (
    <svg viewBox="0 0 120 68" className="w-full h-full rounded-lg bg-[#0A192F]">
      <rect x="12" y="12" width="96" height="44" rx="2" fill="#0E7C5B" stroke="#FFFFFF" strokeWidth="1.1" />
      <line x1="12" y1="15.5" x2="108" y2="15.5" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.6" />
      <line x1="12" y1="52.5" x2="108" y2="52.5" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.6" />
      <line x1="17.5" y1="12" x2="17.5" y2="56" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="0.6" />
      <line x1="102.5" y1="12" x2="102.5" y2="56" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="0.6" />
      <line x1="46" y1="12" x2="46" y2="56" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.7" />
      <line x1="74" y1="12" x2="74" y2="56" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.7" />
      <line x1="12" y1="34" x2="46" y2="34" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="0.7" />
      <line x1="74" y1="34" x2="108" y2="34" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="0.7" />
      <line x1="60" y1="10" x2="60" y2="58" stroke="#FFFFFF" strokeWidth="1.4" />

      {previewFrame.zones?.slice(0, 3).map((z, i) => (
        <rect
          key={i}
          x={sx(z.x)}
          y={sy(z.y)}
          width={(z.w / 510) * 96}
          height={(z.h / 232) * 44}
          fill={z.color}
          fillOpacity="0.4"
        />
      ))}
      {previewFrame.arrows?.slice(0, 2).map((a, i) => (
        <line
          key={i}
          x1={sx(a.from[0])}
          y1={sy(a.from[1])}
          x2={sx(a.to[0])}
          y2={sy(a.to[1])}
          stroke={a.color}
          strokeWidth="1.5"
          strokeDasharray={a.dashed ? '2.5 2' : undefined}
        />
      ))}
      {previewFrame.opponents?.map((op, i) => (
        <circle key={`o${i}`} cx={sx(op.x)} cy={sy(op.y)} r="3.2" fill="#334155" stroke="#CBD5E1" strokeWidth="0.8" />
      ))}
      {previewFrame.players.map((pl, i) => (
        <circle key={`p${i}`} cx={sx(pl.x)} cy={sy(pl.y)} r="3.8" fill={pl.color} stroke="#FFF" strokeWidth="0.9" />
      ))}
    </svg>
  );
};
