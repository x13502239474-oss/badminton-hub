import React, { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, XCircle } from 'lucide-react';
import type { DiagramType } from '../types/domain';

interface StepCue {
  shortTitle: string;
  tag: string;
}

const STEP_CUES: Record<DiagramType, StepCue[]> = {
  overhead_clear: [
    { shortTitle: '① 侧身架拍', tag: '左肩对网 · 抬肘高举' },
    { shortTitle: '② 蹬转倒拍', tag: '转髋展胸 · 拍头下垂蓄力' },
    { shortTitle: '③ 最高点鞭打', tag: '顶肘伸臂 · 小臂内旋击球' },
    { shortTitle: '④ 随挥回中', tag: '左下收拍 · 右脚顺势前迈' },
  ],
  smash_angle: [
    { shortTitle: '① 退至球后', tag: '留出迎前空间 · 充分侧身' },
    { shortTitle: '② 蓄力反弓', tag: '蹬地展腹 · 拍头后倒' },
    { shortTitle: '③ 身前高点下压', tag: '击球点靠前 25cm · 陡峭砸下' },
    { shortTitle: '④ 顺势上网', tag: '收腹制动 · 准备封第二拍' },
  ],
  grip_forehand: [
    { shortTitle: '① 拍面垂直', tag: '握手式贴合 · 严禁平拍面' },
    { shortTitle: '② 虎口对斜棱', tag: '对准窄面与宽面交界棱' },
    { shortTitle: '③ 掌心留空松握', tag: '食指微上移呈扣扳机状' },
    { shortTitle: '④ 触球骤抓爆发', tag: '后三指瞬间捏紧闪动发力' },
  ],
  grip_backhand: [
    { shortTitle: '① 轻捻转柄', tag: '正手向外微捻约 30°' },
    { shortTitle: '② 拇指顶宽面', tag: '指腹稳稳顶住内侧宽面' },
    { shortTitle: '③ 留空蓄力', tag: '掌心空隙提供回扣行程' },
    { shortTitle: '④ 顶推+外旋', tag: '大拇指前顶配后三指回扣' },
  ],
  serve_trajectory: [
    { shortTitle: '① 站位定型', tag: '双脚落于发球区内不踩线' },
    { shortTitle: '② 低于 1.15m', tag: '严守世界羽联固定高度规则' },
    { shortTitle: '③ 贴网小球', tag: '落入对方前发球线内角' },
    { shortTitle: '④ 偷发后场', tag: '同动作平快越顶压后发球线' },
  ],
  drop_net: [
    { shortTitle: '① 抢占高点', tag: '提前伸拍迎球 · 高于网带' },
    { shortTitle: '② 松指卸力', tag: '手指微松缓冲来球冲力' },
    { shortTitle: '③ 斜切滚网', tag: '约 35° 轻切球托翻滚过网' },
    { shortTitle: '④ 举拍盯防', tag: '落于前发球线前 · 防回放' },
  ],
  lift_defense: [
    { shortTitle: '① 低重心分腿', tag: '中场站稳 · 拍迎身前' },
    { shortTitle: '② 反手护身', tag: '覆盖胸前与追身大扇区' },
    { shortTitle: '③ 卸力挡近网', tag: '轻迎卸力把重杀挡在网前' },
    { shortTitle: '④ 外旋顶底线', tag: '高深弧线直压对方后场底线' },
  ],
  drive_flat: [
    { shortTitle: '① 半蹲高举拍', tag: '拍头高于胸口不垂拍' },
    { shortTitle: '② 极短引拍', tag: '身前 30cm 小幅度准备' },
    { shortTitle: '③ 贴网平抽', tag: '紧擦 1.524m 网带平飞压迫' },
    { shortTitle: '④ 零延迟还原', tag: '抽完即回位连续平抽挡' },
  ],
  footwork_six_point: [
    { shortTitle: '① 中心启动步', tag: '前发球线后 1.3m 分腿蓄力' },
    { shortTitle: '② 两步上网', tag: '垫步+持拍腿弓箭步抢前角' },
    { shortTitle: '③ 侧身退后场', tag: '并步急退底角+蹬转回位' },
    { shortTitle: '④ 弹回动态中心', tag: '每拍必回中 · 覆盖六大点' },
  ],
  footwork_step: [
    { shortTitle: '① 轻弹启动', tag: '前脚掌蓄力 · 重心平稳' },
    { shortTitle: '② 并步/交叉', tag: '近用并步 · 远用交叉加速' },
    { shortTitle: '③ 护膝弓箭步', tag: '脚跟先着地 · 膝不过脚尖' },
    { shortTitle: '④ 回蹬还原', tag: '借弹性迅速撤回中场中心' },
  ],
  drill_multiball: [
    { shortTitle: '① 中心警觉', tag: '中场高举拍盯喂球手节奏' },
    { shortTitle: '② 抢扑网前', tag: '两步冲到前发球线抢高点' },
    { shortTitle: '③ 退守底角', tag: '侧身退至后场重杀或劈吊' },
    { shortTitle: '④ 20球循环', tag: '保质控间歇 · 及时清散球' },
  ],
  singles_zone: [
    { shortTitle: '① 单打动态回中', tag: '中线偏后 1.3m 居中微偏' },
    { shortTitle: '② 压深反手底角', tag: '直压单打内边线+最外底线' },
    { shortTitle: '③ 劈吊/放前角', tag: '纵向 13.4m 拉开前后重心' },
    { shortTitle: '④ 抓空档突击', tag: '逼出半高球一拍突击得分' },
  ],
  doubles_attack: [
    { shortTitle: '① 前三拍压制', tag: '发 1 号内角抢网前主动权' },
    { shortTitle: '② 前后进攻阵型', tag: '前场封前发球线 · 后场重杀' },
    { shortTitle: '③ 攻中路结合部', tag: '直打对方两人中线缝隙' },
    { shortTitle: '④ 杀上网轮转', tag: '后场前压封网 · 前场撤后补位' },
  ],
  doubles_defense: [
    { shortTitle: '① 起高即退平行', tag: '两人迅速落位中后场左右半区' },
    { shortTitle: '② 护中路结合部', tag: '正手侧优先喊「我来」防撞拍' },
    { shortTitle: '③ 接杀挡网前', tag: '轻卸力落入对方前发球线内' },
    { shortTitle: '④ 挡网跟进转攻', tag: '挡网人压上网 · 搭档退后进攻' },
  ],
  ready_stance: [
    { shortTitle: '① 站对回中点', tag: '中线偏前发球线后约 1.3m' },
    { shortTitle: '② 屈膝沉髋', tag: '双脚宽于肩 · 脚跟微提' },
    { shortTitle: '③ 胸前高举拍', tag: '拍头高于手腕随时迎击' },
    { shortTitle: '④ 盯对手拍面', tag: '比盯地板快 0.2 秒启动' },
  ],
  court_overview: [
    { shortTitle: '① 标准尺寸', tag: '全长 13.40m × 双打宽 6.10m' },
    { shortTitle: '② 单打区「细长」', tag: '内边线 (5.18m) + 最外底线' },
    { shortTitle: '③ 双打发球「短胖」', tag: '外边线 (6.10m) + 内后发球线' },
    { shortTitle: '④ 前发球线与中线', tag: '距网 1.98m · 偶右奇左斜发' },
  ],
};

interface RightWrongPair {
  rightLabel: string;
  wrongLabel: string;
  mode: 'grip' | 'overhead' | 'lunge' | 'doubles' | 'net' | 'defense';
}

function getRightWrong(type: DiagramType): RightWrongPair {
  if (type === 'grip_forehand' || type === 'grip_backhand') {
    return {
      rightLabel: type === 'grip_forehand' ? '虎口对斜棱 · 掌心留空' : '大拇指顶宽面 · 外旋发力',
      wrongLabel: type === 'grip_forehand' ? '苍蝇拍平握 · 无法内旋' : '拇指竖戳窄棱 · 僵硬无力',
      mode: 'grip',
    };
  }
  if (type === 'overhead_clear' || type === 'smash_angle') {
    return {
      rightLabel: '侧身架拍 · 身前最高点击球',
      wrongLabel: '正面站直 · 球落脑后硬抡',
      mode: 'overhead',
    };
  }
  if (type === 'footwork_six_point' || type === 'footwork_step' || type === 'drill_multiball') {
    return {
      rightLabel: '脚跟先着地 · 膝与脚尖同向',
      wrongLabel: '膝盖内扣超脚尖 · 极易伤膝',
      mode: 'lunge',
    };
  }
  if (type === 'doubles_attack' || type === 'doubles_defense') {
    return {
      rightLabel: '攻前后 / 防左右 · 清晰分工',
      wrongLabel: '两人扎堆撞拍 · 漏出大空档',
      mode: 'doubles',
    };
  }
  if (type === 'drop_net' || type === 'serve_trajectory') {
    return {
      rightLabel: '高点轻托 / 低于1.15m 贴网',
      wrongLabel: '低点硬挑弹出高球被扑杀',
      mode: 'net',
    };
  }
  return {
    rightLabel: '低重心高举拍 · 迎前稳控',
    wrongLabel: '站直垂拍后仰 · 启动慢半拍',
    mode: 'defense',
  };
}

/**
 * 严格按世界羽联（BWF）标准 1:1 等比绘制的俯视羽毛球场
 * 比例：1m = 38px -> 13.40m = 510px (x: 55..565)，6.10m = 232px (y: 54..286)
 * 球网：x = 310 | 前发球线(1.98m)：x = 235, 385 | 双打后发球线(0.76m)：x = 84, 536
 * 单打边线(内收0.46m=17.5px)：y = 71.5, 268.5 | 中线：仅从前发球线连至底线，不穿过前发球区
 */
const RealTopCourt: React.FC<{
  highlightMode?: 'none' | 'singles' | 'doubles_serve';
  showDimensions?: boolean;
  children?: React.ReactNode;
}> = ({ highlightMode = 'none', showDimensions = false, children }) => (
  <svg viewBox="0 0 620 330" className="w-full h-auto rounded-xl bg-[#0A192F]">
    {/* Arena surround & Official BWF Green PVC Mat */}
    <rect width="620" height="330" fill="#0A192F" />
    <rect x="34" y="36" width="552" height="268" rx="6" fill="#0E7C5B" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.5" />

    {/* Optional Zone Highlight for Beginner Court Overview */}
    {highlightMode === 'singles' && (
      <rect x="55" y="71.5" width="510" height="197" fill="#165DFF" fillOpacity="0.28" />
    )}
    {highlightMode === 'doubles_serve' && (
      <>
        <rect x="84" y="170" width="151" height="116" fill="#FF6B2C" fillOpacity="0.28" />
        <rect x="385" y="54" width="151" height="116" fill="#00D68F" fillOpacity="0.28" />
      </>
    )}

    {/* 1. Outer Doubles Boundary (13.40m x 6.10m) */}
    <rect x="55" y="54" width="510" height="232" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />

    {/* 2. Singles Sidelines (0.46m = 17.5px inside top & bottom) */}
    <line x1="55" y1="71.5" x2="565" y2="71.5" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="55" y1="268.5" x2="565" y2="268.5" stroke="#FFFFFF" strokeWidth="1.6" />

    {/* 3. Doubles Long Service Lines (0.76m = 29px inside backlines) */}
    <line x1="84" y1="54" x2="84" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="536" y1="54" x2="536" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />

    {/* 4. Short Service Lines (1.98m = 75px from net at x=310) */}
    <line x1="235" y1="54" x2="235" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />
    <line x1="385" y1="54" x2="385" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />

    {/* 5. Center Service Lines (strictly from short service line to backline — real court geometry!) */}
    <line x1="55" y1="170" x2="235" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="385" y1="170" x2="565" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />

    {/* 6. Real Net Posts & White Top Tape */}
    <line x1="310" y1="48" x2="310" y2="292" stroke="#0F172A" strokeWidth="6" strokeOpacity="0.45" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#F8FAFC" strokeWidth="2.6" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#00D68F" strokeWidth="1.4" strokeDasharray="5 4" />
    <circle cx="310" cy="48" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />
    <circle cx="310" cy="292" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />

    {/* Subtle Accurate Labels */}
    <text x="310" y="317" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontWeight="600">
      BWF 标准场地等比图：全长 13.40m × 双打宽 6.10m（单打内线 5.18m · 前发球线距网 1.98m · 后发球线 0.76m）
    </text>

    {showDimensions && (
      <g fill="#E2E8F0" fontSize="9.5" fontWeight="600" opacity="0.9">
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

/**
 * 严格按真实世界比例绘制的侧视羽毛球场
 * 1m = 38px：球场全长 13.40m (x: 55..565)，球网中央高 1.524m (58px -> y: 192..250)，网身高 0.76m (y: 192..221)
 * 1.15m 发球红线 = 44px 高 (y = 206) | 前发球线距网 1.98m (x: 235, 385) | 双打后发球线 (x: 84, 536)
 */
const RealSideCourt: React.FC<{
  showServiceRule?: boolean;
  children?: React.ReactNode;
}> = ({ showServiceRule = false, children }) => (
  <svg viewBox="0 0 620 296" className="w-full h-auto rounded-xl bg-[#0A192F]">
    <rect width="620" height="296" fill="#0A192F" />
    {/* Green court mat strip on floor */}
    <rect x="42" y="248" width="536" height="8" rx="2" fill="#0E7C5B" />
    <line x1="55" y1="248" x2="565" y2="248" stroke="#FFFFFF" strokeWidth="2" />

    {/* Accurate Floor Line Ticks */}
    {[
      { x: 55, label: '本方底线' },
      { x: 84, label: '' },
      { x: 235, label: '前发球线' },
      { x: 310, label: '球网 1.524m' },
      { x: 385, label: '前发球线' },
      { x: 536, label: '' },
      { x: 565, label: '对方底线' },
    ].map((mk, idx) => (
      <g key={idx}>
        <line x1={mk.x} y1="244" x2={mk.x} y2="258" stroke="#FFFFFF" strokeWidth={mk.x === 310 ? 2 : 1.5} />
        {mk.label && (
          <text
            x={mk.x}
            y="274"
            textAnchor="middle"
            fill={mk.x === 310 ? '#00D68F' : '#94A3B8'}
            fontSize="10"
            fontWeight={mk.x === 310 ? '700' : '500'}
          >
            {mk.label}
          </text>
        )}
      </g>
    ))}

    {/* Real Badminton Net: Post (y: 190..248) + 0.76m Mesh Skirt (y: 192..221) + White Top Tape */}
    <rect x="307" y="192" width="6" height="29" fill="#FFFFFF" fillOpacity="0.18" stroke="#CBD5E1" strokeWidth="1" />
    <line x1="310" y1="191" x2="310" y2="248" stroke="#E2E8F0" strokeWidth="2.5" />
    <rect x="306" y="190" width="8" height="4" rx="1" fill="#FFFFFF" />

    {/* Accurate 1.15m Service Height Rule (43.7px above floor = y 204.3, below net top 191!) */}
    {showServiceRule && (
      <>
        <line x1="130" y1="204" x2="305" y2="204" stroke="#FF6B2C" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x="132" y="197" fill="#FF8C5A" fontSize="10.5" fontWeight="700">
          1.15m 合法发球最高线（低于球网 1.524m）
        </text>
      </>
    )}

    {children}
  </svg>
);

/** Realistic 1.75m Scale Articulated Side Athlete (Standing Height ~68px) */
const SideAthlete: React.FC<{
  x: number;
  floorY?: number;
  armAngle: number;
  racketAngle: number;
  lean: number;
  jumpOffset?: number;
}> = ({ x, floorY = 248, armAngle, racketAngle, lean, jumpOffset = 0 }) => {
  const hipY = floorY - 36 - jumpOffset;
  return (
    <g transform={`translate(${x}, ${hipY})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
      {/* Floor shadow */}
      <ellipse cx="0" cy={36 + jumpOffset} rx={Math.max(10, 19 - jumpOffset * 0.25)} ry="3.8" fill="#000000" fillOpacity="0.4" />
      {/* Legs */}
      <path d="M -2 0 L -11 18 L -16 36" fill="none" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 3 0 L 12 17 L 17 36" fill="none" stroke="#93C5FD" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Upper Body */}
      <g transform={`rotate(${lean} 0 0)`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
        <line x1="0" y1="0" x2="0" y2="-26" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <circle cx="0" cy="-35" r="7.5" fill="#FFFFFF" />
        {/* Non-racket arm */}
        <path d="M 0 -22 L 14 -30" fill="none" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
        {/* Racket Arm + Racket */}
        <g transform={`translate(0, -22) rotate(${armAngle})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
          <line x1="0" y1="0" x2="21" y2="-15" stroke="#00D68F" strokeWidth="4" strokeLinecap="round" />
          <g transform={`translate(21, -15) rotate(${racketAngle})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
            <line x1="0" y1="0" x2="27" y2="-16" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="36" cy="-21" rx="10.5" ry="7" transform="rotate(-30 36 -21)" fill="#165DFF" fillOpacity="0.35" stroke="#00D68F" strokeWidth="2" />
          </g>
        </g>
      </g>
    </g>
  );
};

export const InteractiveLessonStage: React.FC<{
  type: DiagramType;
  caption: string;
}> = ({ type, caption }) => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);

  const cues = STEP_CUES[type] || STEP_CUES.court_overview;
  const rw = getRightWrong(type);

  useEffect(() => {
    setStep(0);
    setPlaying(true);
  }, [type]);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, slowMo ? 2600 : 1450);
    return () => clearInterval(interval);
  }, [playing, slowMo]);

  const renderAnimatedCanvas = () => {
    // 1. Real-Scale Side View: Overhead Clear & Smash
    if (type === 'overhead_clear' || type === 'smash_angle') {
      const isSmash = type === 'smash_angle';
      const poses = isSmash
        ? [
            { x: 112, arm: -42, racket: -15, lean: -6, jump: 0, sx: 185, sy: 108 },
            { x: 120, arm: -115, racket: -58, lean: -15, jump: 18, sx: 162, sy: 118 },
            { x: 132, arm: -16, racket: 18, lean: 10, jump: 22, sx: 158, sy: 126 },
            { x: 156, arm: 65, racket: 38, lean: 12, jump: 0, sx: 455, sy: 242 },
          ]
        : [
            { x: 96, arm: -45, racket: -10, lean: -8, jump: 0, sx: 175, sy: 118 },
            { x: 102, arm: -120, racket: -60, lean: -14, jump: 4, sx: 145, sy: 134 },
            { x: 112, arm: -25, racket: 8, lean: 6, jump: 8, sx: 140, sy: 138 },
            { x: 130, arm: 65, racket: 35, lean: 10, jump: 0, sx: 545, sy: 242 },
          ];
      const p = poses[step];

      return (
        <RealSideCourt>
          {isSmash ? (
            <line
              x1="158"
              y1="126"
              x2="455"
              y2="246"
              stroke="#FF6B2C"
              strokeWidth={step >= 2 ? 3.2 : 1.6}
              strokeDasharray={step >= 2 ? 'none' : '6 5'}
              strokeOpacity={step >= 2 ? 1 : 0.45}
            />
          ) : (
            <path
              d="M 140 138 Q 345 14 548 246"
              fill="none"
              stroke="#00D68F"
              strokeWidth={step >= 2 ? 3.2 : 1.6}
              strokeDasharray={step >= 2 ? 'none' : '6 5'}
              strokeOpacity={step >= 2 ? 1 : 0.45}
            />
          )}

          {step === 2 && (
            <g transform={`translate(${p.sx}, ${p.sy})`}>
              <circle r="15" fill="#FF6B2C" fillOpacity="0.3" />
              <circle r="8" fill="#00D68F" fillOpacity="0.6" />
            </g>
          )}

          <g transform={`translate(${p.sx}, ${p.sy})`} style={{ transition: 'all 0.55s ease-out' }}>
            <circle r="5.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="2" />
          </g>

          <SideAthlete x={p.x} armAngle={p.arm} racketAngle={p.racket} lean={p.lean} jumpOffset={p.jump} />

          <g transform="translate(22, 16)">
            <rect width="275" height="30" rx="15" fill="#13234D" stroke="#165DFF" strokeWidth="1.5" />
            <text x="14" y="19" fill="#00D68F" fontSize="12" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="108" y="19" fill="#E2E8F0" fontSize="11">{cues[step].tag}</text>
          </g>
        </RealSideCourt>
      );
    }

    // 2. Grip Octagon Cross-Section
    if (type === 'grip_forehand' || type === 'grip_backhand') {
      const isForehand = type === 'grip_forehand';
      return (
        <svg viewBox="0 0 620 290" className="w-full h-auto rounded-xl bg-[#0A192F]">
          <g transform="translate(190, 152)">
            <g transform={`rotate(${isForehand ? 0 : step === 0 ? 0 : 28})`} style={{ transition: 'all 0.5s ease' }}>
              <polygon
                points="-45,-72 45,-72 78,-34 78,34 45,72 -45,72 -78,34 -78,-34"
                fill="#13234D"
                stroke={step === 3 ? '#00D68F' : '#60A5FA'}
                strokeWidth="3.5"
              />
              <circle
                cx="0"
                cy="0"
                r={step === 3 ? 12 : 20}
                fill="#165DFF"
                fillOpacity="0.28"
                stroke="#60A5FA"
                strokeDasharray="4 3"
                style={{ transition: 'all 0.4s ease' }}
              />
              <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                {step === 3 ? '瞬抓发力' : '掌心留空'}
              </text>

              {isForehand ? (
                <>
                  <circle cx="56" cy="-56" r={step >= 1 ? 17 : 10} fill="#00D68F" fillOpacity={step >= 1 ? 0.45 : 0.2} stroke="#00D68F" strokeWidth="2.5" style={{ transition: 'all 0.4s ease' }} />
                  <circle cx="-52" cy="52" r={step === 3 ? 16 : 9} fill="#FF6B2C" fillOpacity={step === 3 ? 0.55 : 0.2} stroke="#FF6B2C" strokeWidth="2" style={{ transition: 'all 0.4s ease' }} />
                </>
              ) : (
                <rect x="64" y="-30" width="24" height="60" rx="11" fill="#00D68F" fillOpacity={step >= 1 ? 0.5 : 0.2} stroke="#00D68F" strokeWidth="2.8" style={{ transition: 'all 0.4s ease' }} />
              )}
            </g>

            {step === 3 && (
              <path
                d={isForehand ? 'M 90 -35 A 95 95 0 0 0 25 -98' : 'M 102 18 L 102 -45'}
                fill="none"
                stroke="#00D68F"
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
          </g>

          <g transform="translate(355, 56)">
            <rect width="235" height="178" rx="14" fill="#13234D" stroke="#FFFFFF" strokeOpacity="0.14" />
            <text x="18" y="34" fill="#00D68F" fontSize="14" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="18" y="60" fill="#FFFFFF" fontSize="12" fontWeight="600">{cues[step].tag}</text>
            {cues.map((c, idx) => (
              <g key={idx} transform={`translate(18, ${86 + idx * 22})`}>
                <circle cx="6" cy="-4" r="4.5" fill={idx === step ? '#00D68F' : '#334155'} />
                <text x="18" y="0" fill={idx === step ? '#FFFFFF' : '#94A3B8'} fontSize="11" fontWeight={idx === step ? '700' : '400'}>
                  {c.shortTitle}
                </text>
              </g>
            ))}
          </g>
        </svg>
      );
    }

    // 3. Real Top-View Court: Footwork Six-Point & Multiball
    if (type === 'footwork_six_point' || type === 'footwork_step' || type === 'drill_multiball') {
      // Exact home base = 1.3m behind short service line (235 - 50 = 185, y = 170)
      const home = { x: 185, y: 170 };
      const coords = [
        home,
        { x: 278, y: 88 }, // 1号右前网前 (in front of short service line!)
        { x: 76, y: 248 }, // 6号头顶/反手底角 (near singles back corner!)
        home,
      ];
      const pos = coords[step];

      return (
        <RealTopCourt>
          {/* Real 6-point targets inside singles boundary */}
          {[
            [278, 88, '1'],
            [278, 252, '2'],
            [188, 80, '3'],
            [188, 260, '4'],
            [76, 88, '5'],
            [76, 252, '6'],
          ].map(([px, py, num]) => (
            <g key={String(num)}>
              <line x1={home.x} y1={home.y} x2={Number(px)} y2={Number(py)} stroke="#FFFFFF" strokeOpacity="0.3" strokeDasharray="4 4" />
              <circle cx={Number(px)} cy={Number(py)} r="10.5" fill="#0B1736" stroke="#60A5FA" strokeWidth="1.8" />
              <text x={Number(px)} y={Number(py) + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                {num}
              </text>
            </g>
          ))}

          {/* Home Base Center Marker */}
          <circle cx={home.x} cy={home.y} r="7" fill="#165DFF" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Active Motion Trail */}
          <line x1={home.x} y1={home.y} x2={pos.x} y2={pos.y} stroke="#00D68F" strokeWidth="3.5" />

          {/* Moving Athlete */}
          <g transform={`translate(${pos.x}, ${pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="20" fill="#00D68F" fillOpacity="0.25" />
            <circle r="12" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">跑</text>
          </g>

          {/* Compact HUD Pill on top */}
          <g transform="translate(34, 6)">
            <rect width="315" height="24" rx="12" fill="#13234D" stroke="#165DFF" />
            <text x="12" y="16" fill="#00D68F" fontSize="11" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="114" y="16" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
          </g>
        </RealTopCourt>
      );
    }

    // 4. Real Top-View Court: Doubles Attack & Defense Rotation
    if (type === 'doubles_attack' || type === 'doubles_defense') {
      const isAtk = type === 'doubles_attack';
      // Realistic coordinates relative to short service line x=235 & center line y=170
      const p1Pos = isAtk
        ? [{ x: 248, y: 170 }, { x: 256, y: 170 }, { x: 252, y: 132 }, { x: 136, y: 205 }][step]
        : [{ x: 162, y: 114 }, { x: 158, y: 120 }, { x: 215, y: 118 }, { x: 252, y: 168 }][step];
      const p2Pos = isAtk
        ? [{ x: 124, y: 170 }, { x: 110, y: 170 }, { x: 116, y: 208 }, { x: 254, y: 142 }][step]
        : [{ x: 162, y: 226 }, { x: 158, y: 220 }, { x: 144, y: 214 }, { x: 122, y: 170 }][step];

      return (
        <RealTopCourt>
          {/* Opponents standing parallel on right court */}
          <circle cx="458" cy="116" r="11" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="458" cy="224" r="11" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Seam target box right along opponent center service line y=170 */}
          <rect x="434" y="156" width="54" height="28" rx="6" fill="#FF6B2C" fillOpacity="0.3" stroke="#FF6B2C" strokeDasharray="3 3" />
          <text x="461" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">结合部</text>

          <line x1={p1Pos.x} y1={p1Pos.y} x2={p2Pos.x} y2={p2Pos.y} stroke="#00D68F" strokeWidth="2.5" strokeDasharray="5 4" />
          <line
            x1={p2Pos.x}
            y1={p2Pos.y}
            x2={step === 2 ? 352 : 458}
            y2={170}
            stroke="#FF6B2C"
            strokeWidth="2.6"
            strokeDasharray="6 4"
          />

          <g transform={`translate(${p1Pos.x}, ${p1Pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="15" fill="#00D68F" stroke="#FFFFFF" strokeWidth="2.2" />
            <text y="4" textAnchor="middle" fill="#0B1736" fontSize="10.5" fontWeight="900">甲</text>
          </g>
          <g transform={`translate(${p2Pos.x}, ${p2Pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="15" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.2" />
            <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">乙</text>
          </g>

          <g transform="translate(34, 6)">
            <rect width="335" height="24" rx="12" fill="#13234D" stroke="#165DFF" />
            <text x="12" y="16" fill="#00D68F" fontSize="11" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="124" y="16" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
          </g>
        </RealTopCourt>
      );
    }

    // 5. Real-Scale Side View: Serve, Net Drop, Lift Defense, Flat Drive
    if (
      type === 'serve_trajectory' ||
      type === 'drop_net' ||
      type === 'lift_defense' ||
      type === 'drive_flat'
    ) {
      const shuttlePos =
        type === 'serve_trajectory'
          ? [{ x: 222, y: 210 }, { x: 230, y: 208 }, { x: 392, y: 244 }, { x: 534, y: 242 }][step]
          : type === 'drop_net'
          ? [{ x: 268, y: 196 }, { x: 290, y: 185 }, { x: 312, y: 182 }, { x: 344, y: 244 }][step]
          : type === 'lift_defense'
          ? [{ x: 182, y: 218 }, { x: 202, y: 212 }, { x: 342, y: 244 }, { x: 545, y: 242 }][step]
          : [{ x: 185, y: 184 }, { x: 250, y: 182 }, { x: 375, y: 184 }, { x: 495, y: 192 }][step];

      return (
        <RealSideCourt showServiceRule={type === 'serve_trajectory'}>
          {type === 'serve_trajectory' && (
            <>
              <path d="M 226 209 Q 310 174 392 246" fill="none" stroke="#00D68F" strokeWidth="2.5" strokeDasharray="4 4" />
              <path d="M 226 209 Q 380 68 534 246" fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="5 4" />
            </>
          )}
          {type === 'drop_net' && (
            <path d="M 268 196 Q 310 174 344 246" fill="none" stroke="#00D68F" strokeWidth="3" />
          )}
          {type === 'lift_defense' && (
            <>
              <path d="M 186 218 Q 272 176 342 246" fill="none" stroke="#FF6B2C" strokeWidth="2.5" strokeDasharray="5 4" />
              <path d="M 186 218 Q 375 30 545 246" fill="none" stroke="#00D68F" strokeWidth="2.8" />
            </>
          )}
          {type === 'drive_flat' && (
            <line x1="185" y1="184" x2="498" y2="190" stroke="#00D68F" strokeWidth="3" />
          )}

          <g transform={`translate(${shuttlePos.x}, ${shuttlePos.y})`} style={{ transition: 'all 0.55s ease-out' }}>
            <circle r="13" fill="#00D68F" fillOpacity="0.22" />
            <circle r="5.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="2" />
          </g>

          <SideAthlete
            x={type === 'drop_net' ? 236 : type === 'serve_trajectory' ? 202 : 162}
            armAngle={step === 2 ? -8 : 14}
            racketAngle={step >= 2 ? 12 : -8}
            lean={type === 'lift_defense' ? 14 : 6}
          />

          <g transform="translate(22, 16)">
            <rect width="310" height="30" rx="15" fill="#13234D" stroke="#165DFF" strokeWidth="1.5" />
            <text x="14" y="19" fill="#00D68F" fontSize="12" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="118" y="19" fill="#E2E8F0" fontSize="11">{cues[step].tag}</text>
          </g>
        </RealSideCourt>
      );
    }

    // 6. Real Top-View Court: Court Overview / Singles Tactics / Ready Stance
    const isOverview = type === 'court_overview';
    const highlightMode = isOverview
      ? step === 1
        ? 'singles'
        : step === 2
        ? 'doubles_serve'
        : 'none'
      : 'none';

    const targets = [
      { x: 545, y: 252, homeX: 185, homeY: 174 },
      { x: 545, y: 88, homeX: 185, homeY: 162 },
      { x: 345, y: 252, homeX: 205, homeY: 176 },
      { x: 520, y: 92, homeX: 192, homeY: 166 },
    ];
    const tc = targets[step];

    return (
      <RealTopCourt highlightMode={highlightMode} showDimensions={isOverview}>
        {!isOverview && (
          <>
            <line x1={tc.homeX} y1={tc.homeY} x2={tc.x} y2={tc.y} stroke="#00D68F" strokeWidth="2.8" strokeDasharray="6 4" />
            <g transform={`translate(${tc.homeX}, ${tc.homeY})`} style={{ transition: 'all 0.55s ease' }}>
              <circle r="14" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.2" />
              <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">我</text>
            </g>
            <g transform={`translate(${tc.x}, ${tc.y})`} style={{ transition: 'all 0.55s ease' }}>
              <circle r="18" fill="#FF6B2C" fillOpacity="0.28" />
              <circle r="8" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          </>
        )}

        <g transform="translate(34, 6)">
          <rect width="340" height="24" rx="12" fill="#13234D" stroke="#165DFF" />
          <text x="12" y="16" fill="#00D68F" fontSize="11" fontWeight="800">{cues[step].shortTitle}</text>
          <text x="128" y="16" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
        </g>
      </RealTopCourt>
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
        {renderAnimatedCanvas()}

        {/* Playback Controls */}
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

        {/* 4 Clickable Keyframe Stepper Cards */}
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

      {/* Side-by-Side Visual Right vs Wrong Comparison */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#047857]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>正确示范</span>
          </div>
          <svg viewBox="0 0 220 96" className="w-full h-auto rounded-lg bg-[#0A192F]">
            {rw.mode === 'grip' && (
              <>
                <polygon points="85,18 135,18 152,38 152,58 135,78 85,78 68,58 68,38" fill="#13234D" stroke="#00D68F" strokeWidth="2.5" />
                <circle cx="144" cy="28" r="9" fill="#00D68F" fillOpacity="0.55" />
                <circle cx="110" cy="48" r="10" fill="none" stroke="#60A5FA" strokeDasharray="3 2" />
              </>
            )}
            {rw.mode === 'overhead' && (
              <>
                <line x1="20" y1="84" x2="200" y2="84" stroke="#34D399" strokeWidth="2" />
                <circle cx="90" cy="44" r="6" fill="#FFFFFF" />
                <line x1="90" y1="50" x2="90" y2="84" stroke="#FFFFFF" strokeWidth="3.5" />
                <line x1="90" y1="54" x2="112" y2="24" stroke="#00D68F" strokeWidth="3.5" />
                <circle cx="122" cy="18" r="5" fill="#00D68F" />
                <line x1="122" y1="18" x2="188" y2="60" stroke="#00D68F" strokeWidth="2" strokeDasharray="4 3" />
              </>
            )}
            {rw.mode === 'lunge' && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#34D399" strokeWidth="2" />
                <path d="M 70 82 L 95 54 L 132 58 L 138 82" fill="none" stroke="#00D68F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="138" y1="24" x2="138" y2="82" stroke="#60A5FA" strokeDasharray="3 3" />
                <text x="144" y="42" fill="#00D68F" fontSize="10" fontWeight="700">膝≤脚尖</text>
              </>
            )}
            {rw.mode === 'doubles' && (
              <>
                <rect x="26" y="14" width="168" height="68" fill="#0E7C5B" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="26" y1="48" x2="88" y2="48" stroke="#FFFFFF" strokeOpacity="0.6" />
                <line x1="88" y1="14" x2="88" y2="82" stroke="#FFFFFF" strokeOpacity="0.8" />
                <line x1="110" y1="12" x2="110" y2="84" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="58" cy="48" r="8.5" fill="#165DFF" stroke="#FFF" strokeWidth="1.5" />
                <circle cx="94" cy="48" r="8.5" fill="#00D68F" stroke="#FFF" strokeWidth="1.5" />
              </>
            )}
            {(rw.mode === 'net' || rw.mode === 'defense') && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#34D399" strokeWidth="2" />
                <line x1="115" y1="54" x2="115" y2="82" stroke="#FFFFFF" strokeWidth="2.5" />
                <path d="M 65 62 Q 115 44 140 80" fill="none" stroke="#00D68F" strokeWidth="3" />
                <circle cx="115" cy="54" r="3" fill="#00D68F" />
              </>
            )}
          </svg>
          <p className="text-[11px] font-bold text-[#065F46] leading-snug">{rw.rightLabel}</p>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50/40 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-red-600">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>常见错误</span>
          </div>
          <svg viewBox="0 0 220 96" className="w-full h-auto rounded-lg bg-[#0A192F]">
            {rw.mode === 'grip' && (
              <>
                <polygon points="85,18 135,18 152,38 152,58 135,78 85,78 68,58 68,38" fill="#13234D" stroke="#EF4444" strokeWidth="2.5" />
                <rect x="78" y="34" width="64" height="28" rx="6" fill="#EF4444" fillOpacity="0.45" />
              </>
            )}
            {rw.mode === 'overhead' && (
              <>
                <line x1="20" y1="84" x2="200" y2="84" stroke="#64748B" strokeWidth="2" />
                <circle cx="112" cy="44" r="6" fill="#FFFFFF" />
                <line x1="112" y1="50" x2="104" y2="84" stroke="#FFFFFF" strokeWidth="3.5" />
                <line x1="108" y1="54" x2="86" y2="28" stroke="#EF4444" strokeWidth="3.5" />
                <circle cx="78" cy="24" r="5" fill="#EF4444" />
              </>
            )}
            {rw.mode === 'lunge' && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#64748B" strokeWidth="2" />
                <path d="M 70 82 L 95 54 L 154 62 L 136 82" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="158" y="54" fill="#F87171" fontSize="10" fontWeight="700">超脚尖!</text>
              </>
            )}
            {rw.mode === 'doubles' && (
              <>
                <rect x="26" y="14" width="168" height="68" fill="#0E7C5B" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="110" y1="12" x2="110" y2="84" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="64" cy="46" r="8.5" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />
                <circle cx="76" cy="52" r="8.5" fill="#F97316" stroke="#FFF" strokeWidth="1.5" />
                <text x="70" y="76" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">重叠撞拍</text>
              </>
            )}
            {(rw.mode === 'net' || rw.mode === 'defense') && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#64748B" strokeWidth="2" />
                <line x1="115" y1="54" x2="115" y2="82" stroke="#FFFFFF" strokeWidth="2.5" />
                <path d="M 65 72 Q 115 16 165 65" fill="none" stroke="#EF4444" strokeWidth="3" strokeDasharray="4 3" />
                <text x="148" y="30" fill="#FCA5A5" fontSize="9.5" fontWeight="700">送半高球</text>
              </>
            )}
          </svg>
          <p className="text-[11px] font-bold text-red-700 leading-snug">{rw.wrongLabel}</p>
        </div>
      </div>
    </div>
  );
};

/** Authentic Real-Court Mini SVG Preview for Academy Cards */
export const LessonThumbSvg: React.FC<{ type: DiagramType }> = ({ type }) => {
  const isCourt =
    type === 'footwork_six_point' ||
    type === 'footwork_step' ||
    type === 'drill_multiball' ||
    type === 'doubles_attack' ||
    type === 'doubles_defense' ||
    type === 'singles_zone' ||
    type === 'court_overview';
  const isGrip = type === 'grip_forehand' || type === 'grip_backhand';

  return (
    <svg viewBox="0 0 120 68" className="w-full h-full rounded-lg bg-[#0A192F]">
      {isGrip ? (
        <>
          <polygon points="48,14 72,14 82,26 82,42 72,54 48,54 38,42 38,26" fill="#13234D" stroke="#60A5FA" strokeWidth="2" />
          <circle cx={type === 'grip_forehand' ? 76 : 80} cy={type === 'grip_forehand' ? 20 : 34} r="6.5" fill="#00D68F" />
        </>
      ) : isCourt ? (
        <>
          {/* Mini Real BWF Court (13.4 x 6.1 ratio -> 96 x 44) */}
          <rect x="12" y="12" width="96" height="44" rx="2" fill="#0E7C5B" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="12" y1="15.5" x2="108" y2="15.5" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1="12" y1="52.5" x2="108" y2="52.5" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1="17.5" y1="12" x2="17.5" y2="56" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="0.7" />
          <line x1="102.5" y1="12" x2="102.5" y2="56" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="0.7" />
          <line x1="46" y1="12" x2="46" y2="56" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="0.8" />
          <line x1="74" y1="12" x2="74" y2="56" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="0.8" />
          <line x1="12" y1="34" x2="46" y2="34" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.8" />
          <line x1="74" y1="34" x2="108" y2="34" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.8" />
          <line x1="60" y1="10" x2="60" y2="58" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="36" cy="34" r="4.2" fill="#165DFF" stroke="#FFF" strokeWidth="1" />
          <circle cx="96" cy="20" r="4" fill="#FF6B2C" />
          <line x1="40" y1="32" x2="92" y2="21" stroke="#00D68F" strokeWidth="1.4" strokeDasharray="3 2" />
        </>
      ) : (
        <>
          <line x1="10" y1="56" x2="110" y2="56" stroke="#0E7C5B" strokeWidth="3" />
          <line x1="10" y1="55" x2="110" y2="55" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="60" y1="42" x2="60" y2="55" stroke="#FFFFFF" strokeWidth="1.8" />
          {type === 'smash_angle' ? (
            <line x1="28" y1="22" x2="94" y2="54" stroke="#FF6B2C" strokeWidth="2.4" />
          ) : (
            <path d="M 24 28 Q 62 6 98 54" fill="none" stroke="#00D68F" strokeWidth="2.2" />
          )}
          <circle cx="28" cy="24" r="3.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};
