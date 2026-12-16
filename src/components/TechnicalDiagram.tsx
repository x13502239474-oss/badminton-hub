import React from 'react';
import type { DiagramType } from '../types/domain';

interface Props {
  type: DiagramType;
  caption: string;
}

const CourtBase: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 600 320" className="w-full h-auto rounded-xl bg-[#0B1736]">
    {/* Court Green Surface */}
    <rect x="40" y="25" width="520" height="270" rx="6" fill="#0F4C3A" stroke="#34D399" strokeWidth="1.5" strokeOpacity="0.4" />
    {/* Outer Doubles Boundary */}
    <rect x="65" y="42" width="470" height="236" fill="none" stroke="#FFFFFF" strokeWidth="2" />
    {/* Singles Sidelines */}
    <line x1="65" y1="62" x2="535" y2="62" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" />
    <line x1="65" y1="258" x2="535" y2="258" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" />
    {/* Doubles Back Service Lines */}
    <line x1="92" y1="42" x2="92" y2="278" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" />
    <line x1="508" y1="42" x2="508" y2="278" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" />
    {/* Short Service Lines */}
    <line x1="230" y1="42" x2="230" y2="278" stroke="#FFFFFF" strokeWidth="1.5" />
    <line x1="370" y1="42" x2="370" y2="278" stroke="#FFFFFF" strokeWidth="1.5" />
    {/* Center Service Lines */}
    <line x1="65" y1="160" x2="230" y2="160" stroke="#FFFFFF" strokeWidth="1.2" />
    <line x1="370" y1="160" x2="535" y2="160" stroke="#FFFFFF" strokeWidth="1.2" />
    {/* Center Net */}
    <line x1="300" y1="30" x2="300" y2="290" stroke="#00D68F" strokeWidth="3.5" strokeDasharray="6 4" />
    <text x="300" y="20" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600">
      球网 (中央高 1.524m)
    </text>
    {children}
  </svg>
);

const SideViewBase: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 600 300" className="w-full h-auto rounded-xl bg-[#0B1736]">
    {/* Subtle grid */}
    <defs>
      <pattern id="grid-side" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="600" height="300" fill="url(#grid-side)" />
    {/* Floor */}
    <line x1="30" y1="255" x2="570" y2="255" stroke="#34D399" strokeWidth="2.5" />
    {/* Net Post */}
    <line x1="300" y1="168" x2="300" y2="255" stroke="#FFFFFF" strokeWidth="3" />
    <circle cx="300" cy="168" r="4" fill="#00D68F" />
    <text x="300" y="276" textAnchor="middle" fill="#94A3B8" fontSize="11">
      球网 1.524m
    </text>
    <text x="85" y="276" textAnchor="middle" fill="#64748B" fontSize="11">
      本方后场底线
    </text>
    <text x="515" y="276" textAnchor="middle" fill="#64748B" fontSize="11">
      对方后场底线
    </text>
    {children}
  </svg>
);

export const TechnicalDiagram: React.FC<Props> = ({ type, caption }) => {
  const renderSvg = () => {
    switch (type) {
      case 'grip_forehand':
      case 'grip_backhand': {
        const isForehand = type === 'grip_forehand';
        return (
          <svg viewBox="0 0 600 290" className="w-full h-auto rounded-xl bg-[#0B1736]">
            {/* Octagon Grip Cross Section */}
            <g transform="translate(185, 145)">
              <polygon
                points="-45,-75 45,-75 80,-35 80,35 45,75 -45,75 -80,35 -80,-35"
                fill="#13234D"
                stroke="#60A5FA"
                strokeWidth="3"
              />
              <text x="0" y="-85" textAnchor="middle" fill="#94A3B8" fontSize="11">拍柄窄面（垂直拍面方向）</text>
              <text x="0" y="95" textAnchor="middle" fill="#94A3B8" fontSize="11">底部窄面</text>
              <text x="-90" y="4" textAnchor="end" fill="#CBD5E1" fontSize="11">外侧宽面</text>
              <text x="90" y="4" textAnchor="start" fill="#CBD5E1" fontSize="11">内侧宽面</text>
              {/* Highlight Anchor Point */}
              {isForehand ? (
                <>
                  <circle cx="58" cy="-58" r="14" fill="#00D68F" fillOpacity="0.28" stroke="#00D68F" strokeWidth="2.5" />
                  <text x="85" y="-58" fill="#00D68F" fontSize="12" fontWeight="700">虎口对准此处斜棱</text>
                  <circle cx="76" cy="18" r="10" fill="#FF6B2C" fillOpacity="0.3" stroke="#FF6B2C" strokeWidth="2" />
                  <text x="94" y="22" fill="#FF8C5A" fontSize="11">拇指轻贴内宽面</text>
                </>
              ) : (
                <>
                  <rect x="66" y="-32" width="22" height="64" rx="10" fill="#00D68F" fillOpacity="0.32" stroke="#00D68F" strokeWidth="2.5" />
                  <text x="98" y="-4" fill="#00D68F" fontSize="12" fontWeight="700">大拇指指腹顶宽面</text>
                  <text x="98" y="14" fill="#94A3B8" fontSize="11">配合小臂外旋与后三指回扣</text>
                </>
              )}
              <circle cx="0" cy="0" r="16" fill="#165DFF" fillOpacity="0.25" stroke="#165DFF" strokeDasharray="4 3" />
              <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10">掌心留空</text>
            </g>

            {/* Right Legend Panel */}
            <g transform="translate(385, 58)">
              <rect x="0" y="0" width="185" height="175" rx="12" fill="#13234D" stroke="#FFFFFF" strokeOpacity="0.12" />
              <text x="16" y="30" fill="#FFFFFF" fontSize="14" fontWeight="700">
                {isForehand ? '正手握拍关键标尺' : '反手握拍关键标尺'}
              </text>
              <text x="16" y="60" fill="#00D68F" fontSize="12" fontWeight="600">
                {isForehand ? '1. 拍面与小臂呈自然立面' : '1. 拇指顶宽面提供前推支点'}
              </text>
              <text x="16" y="88" fill="#CBD5E1" fontSize="11">
                {isForehand ? '2. 食指微上移呈扣扳机状' : '2. 掌心保留明显旋转空隙'}
              </text>
              <text x="16" y="116" fill="#CBD5E1" fontSize="11">
                {isForehand ? '3. 击球前松握，触球骤抓' : '3. 靠小臂外旋而非死掰手腕'}
              </text>
              <text x="16" y="146" fill="#FF8C5A" fontSize="11" fontWeight="600">
                {isForehand ? '× 严禁掌心贴死宽面苍蝇拍' : '× 严禁拇指竖戳在窄边棱'}
              </text>
            </g>
          </svg>
        );
      }

      case 'serve_trajectory':
        return (
          <SideViewBase>
            {/* 1.15m line */}
            <line x1="120" y1="192" x2="290" y2="192" stroke="#FF6B2C" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="122" y="185" fill="#FF8C5A" fontSize="11" fontWeight="700">
              BWF 发球最高击球线 1.15m
            </text>
            {/* Server point */}
            <circle cx="220" cy="202" r="6" fill="#00D68F" />
            {/* Short serve curve */}
            <path d="M 220 202 Q 290 148 365 250" fill="none" stroke="#00D68F" strokeWidth="3" />
            <text x="348" y="155" fill="#00D68F" fontSize="11" fontWeight="700">反手贴网小球</text>
            {/* Flick / high serve curve */}
            <path d="M 220 202 Q 370 35 515 250" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="415" y="75" fill="#60A5FA" fontSize="11" fontWeight="700">正手高远 / 反手偷后场</text>
          </SideViewBase>
        );

      case 'overhead_clear':
      case 'smash_angle': {
        const isSmash = type === 'smash_angle';
        return (
          <SideViewBase>
            {/* Player silhouette indicator */}
            <circle cx="130" cy="145" r="8" fill="#60A5FA" />
            <line x1="130" y1="153" x2="130" y2="210" stroke="#60A5FA" strokeWidth="3" />
            <line x1="130" y1="210" x2="112" y2="255" stroke="#60A5FA" strokeWidth="3" />
            <line x1="130" y1="210" x2="148" y2="255" stroke="#60A5FA" strokeWidth="3" />
            {/* Contact point */}
            <circle cx={isSmash ? 158 : 142} cy={isSmash ? 88 : 96} r="7" fill="#FF6B2C" />
            <line
              x1={isSmash ? 158 : 142}
              y1={isSmash ? 81 : 89}
              x2={isSmash ? 158 : 142}
              y2={isSmash ? 44 : 44}
              stroke="#FF8C5A"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text x={isSmash ? 166 : 150} y="46" fill="#FF8C5A" fontSize="11" fontWeight="700">
              {isSmash ? '杀球高前点击球（身前 20-30cm）' : '高远球最高点内旋鞭打'}
            </text>
            {isSmash ? (
              <>
                <line x1="158" y1="88" x2="430" y2="252" stroke="#FF6B2C" strokeWidth="3.5" />
                <line x1="158" y1="88" x2="385" y2="252" stroke="#00D68F" strokeWidth="2.5" strokeDasharray="5 4" />
                <text x="412" y="195" fill="#FF8C5A" fontSize="11" fontWeight="700">重杀陡峭下压线路</text>
                <text x="330" y="218" fill="#00D68F" fontSize="11">点杀 / 劈杀贴网急坠</text>
              </>
            ) : (
              <>
                <path d="M 142 96 Q 335 12 522 252" fill="none" stroke="#00D68F" strokeWidth="3" />
                <path d="M 142 96 Q 335 88 518 252" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="6 4" />
                <text x="360" y="55" fill="#00D68F" fontSize="11" fontWeight="700">标准高远球（高而深直压底线）</text>
                <text x="360" y="118" fill="#60A5FA" fontSize="11">平高球（低平快速越顶突击）</text>
              </>
            )}
          </SideViewBase>
        );
      }

      case 'drop_net':
      case 'lift_defense':
      case 'drive_flat':
        return (
          <SideViewBase>
            {type === 'drop_net' && (
              <>
                <path d="M 135 100 Q 255 120 335 252" fill="none" stroke="#60A5FA" strokeWidth="2.8" />
                <path d="M 255 182 Q 300 154 326 252" fill="none" stroke="#00D68F" strokeWidth="3.2" />
                <circle cx="300" cy="162" r="5" fill="#FF6B2C" />
                <text x="155" y="110" fill="#60A5FA" fontSize="11" fontWeight="700">后场劈吊 / 轻吊贴网下坠</text>
                <text x="330" y="158" fill="#00D68F" fontSize="11" fontWeight="700">网前搓放滚网（过网即落）</text>
              </>
            )}
            {type === 'lift_defense' && (
              <>
                <path d="M 248 215 Q 375 30 520 252" fill="none" stroke="#00D68F" strokeWidth="3" />
                <path d="M 185 215 Q 260 156 332 252" fill="none" stroke="#FF6B2C" strokeWidth="2.8" strokeDasharray="6 4" />
                <text x="355" y="65" fill="#00D68F" fontSize="11" fontWeight="700">挑高远 / 接杀顶深后场（争取回中）</text>
                <text x="155" y="176" fill="#FF8C5A" fontSize="11" fontWeight="700">接杀卸力挡近网</text>
              </>
            )}
            {type === 'drive_flat' && (
              <>
                <line x1="175" y1="158" x2="460" y2="164" stroke="#00D68F" strokeWidth="3.2" />
                <line x1="255" y1="168" x2="505" y2="235" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="5 4" />
                <text x="200" y="142" fill="#00D68F" fontSize="12" fontWeight="700">贴网高速平抽挡（小引拍 · 极快连贯）</text>
                <text x="370" y="218" fill="#60A5FA" fontSize="11">抢高点平推两底角</text>
              </>
            )}
          </SideViewBase>
        );

      case 'footwork_six_point':
      case 'footwork_step':
      case 'drill_multiball':
        return (
          <CourtBase>
            {/* Center Home Base */}
            <circle cx="170" cy="160" r="14" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="170" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">中</text>
            {/* 6 Points on Left Half Court */}
            {[
              { x: 272, y: 78, n: '1', label: '右前网' },
              { x: 272, y: 242, n: '2', label: '左前网' },
              { x: 185, y: 68, n: '3', label: '右中防' },
              { x: 185, y: 252, n: '4', label: '左中防' },
              { x: 85, y: 78, n: '5', label: '正手底' },
              { x: 85, y: 242, n: '6', label: '头顶/反手' },
            ].map((pt) => (
              <g key={pt.n}>
                <line
                  x1="170"
                  y1="160"
                  x2={pt.x}
                  y2={pt.y}
                  stroke="#00D68F"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                />
                <circle cx={pt.x} cy={pt.y} r="12" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2" />
                <text x={pt.x} y={pt.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                  {pt.n}
                </text>
              </g>
            ))}
            {/* Tactical note on right half */}
            <rect x="345" y="88" width="175" height="145" rx="10" fill="#0B1736" fillOpacity="0.88" stroke="#60A5FA" strokeOpacity="0.4" />
            <text x="360" y="114" fill="#00D68F" fontSize="12" fontWeight="700">六点米字步核心闭环</text>
            <text x="360" y="138" fill="#E2E8F0" fontSize="11">① 中心启动步落地蓄力</text>
            <text x="360" y="160" fill="#E2E8F0" fontSize="11">② 并步 / 交叉步快速到位</text>
            <text x="360" y="182" fill="#E2E8F0" fontSize="11">③ 弓箭步或蹬转步击球</text>
            <text x="360" y="204" fill="#E2E8F0" fontSize="11">④ 第一时间弹回动态中心</text>
          </CourtBase>
        );

      case 'doubles_attack':
      case 'doubles_defense': {
        const isAttack = type === 'doubles_attack';
        return (
          <CourtBase>
            {isAttack ? (
              <>
                {/* Front Player */}
                <circle cx="245" cy="160" r="16" fill="#00D68F" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="245" y="164" textAnchor="middle" fill="#0B1736" fontSize="11" fontWeight="800">前</text>
                <ellipse cx="262" cy="160" rx="34" ry="85" fill="#00D68F" fillOpacity="0.16" stroke="#00D68F" strokeDasharray="4 3" />
                {/* Back Player */}
                <circle cx="118" cy="160" r="16" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="118" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">后</text>
                {/* Attack Arrows */}
                <line x1="136" y1="160" x2="430" y2="160" stroke="#FF6B2C" strokeWidth="3" strokeDasharray="6 4" />
                <line x1="136" y1="152" x2="465" y2="85" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4 4" />
                <text x="415" y="148" textAnchor="middle" fill="#FF8C5A" fontSize="12" fontWeight="700">
                  攻击对方结合部 & 直线
                </text>
                <text x="245" y="268" textAnchor="middle" fill="#00D68F" fontSize="11" fontWeight="700">
                  前后进攻站位：前封网 + 后重炮
                </text>
              </>
            ) : (
              <>
                {/* Left & Right Parallel Defenders */}
                <circle cx="160" cy="108" r="16" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="160" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">右</text>
                <circle cx="160" cy="212" r="16" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x="160" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">左</text>
                {/* Mid seam zone */}
                <rect x="115" y="146" width="95" height="28" rx="6" fill="#FF6B2C" fillOpacity="0.25" stroke="#FF6B2C" strokeDasharray="4 3" />
                <text x="162" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">中路结合部</text>
                {/* Counter return arrows */}
                <path d="M 178 108 Q 250 110 338 90" fill="none" stroke="#00D68F" strokeWidth="2.5" />
                <path d="M 178 212 Q 315 245 495 235" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="5 4" />
                <text x="418" y="102" fill="#00D68F" fontSize="11" fontWeight="700">挡网跟进转进攻</text>
                <text x="418" y="220" fill="#60A5FA" fontSize="11" fontWeight="700">顶深后场化解重杀</text>
              </>
            )}
          </CourtBase>
        );
      }

      case 'singles_zone':
      case 'ready_stance':
      case 'court_overview':
      default:
        return (
          <CourtBase>
            {/* Four Corner Tactical Targets on Opponent Side */}
            {[
              { x: 332, y: 78, label: '前角' },
              { x: 332, y: 242, label: '前角' },
              { x: 515, y: 78, label: '后角' },
              { x: 515, y: 242, label: '反手角' },
            ].map((c, idx) => (
              <g key={idx}>
                <circle cx={c.x} cy={c.y} r="15" fill="#FF6B2C" fillOpacity="0.28" stroke="#FF6B2C" strokeWidth="2" />
                <text x={c.x} y={c.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                  {c.label}
                </text>
              </g>
            ))}
            {/* Dynamic Center Home Base */}
            <circle cx="172" cy="160" r="15" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="172" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
              回中
            </text>
            {/* Tactical Arrows */}
            <line x1="188" y1="154" x2="498" y2="82" stroke="#00D68F" strokeWidth="2.2" strokeDasharray="5 4" />
            <line x1="188" y1="166" x2="318" y2="236" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="5 4" />
            <text x="300" y="308" textAnchor="middle" fill="#CBD5E1" fontSize="11">
              标准场地全长 13.40m × 双打宽 6.10m（单打内线宽 5.18m）
            </text>
          </CourtBase>
        );
    }
  };

  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs">
      {renderSvg()}
      <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-600">
        图解说明：{caption}
      </figcaption>
    </figure>
  );
};
