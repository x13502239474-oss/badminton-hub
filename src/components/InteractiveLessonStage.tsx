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
    { shortTitle: '① 站位定型', tag: '重心前压 · 双脚不踩线' },
    { shortTitle: '② 持球低于1.15m', tag: '严守现行固定高度规则' },
    { shortTitle: '③ 平稳前推小球', tag: '手腕锁稳 · 贴网顶坠落' },
    { shortTitle: '④ 同动作偷后场', tag: '突然加速平快过顶压底线' },
  ],
  drop_net: [
    { shortTitle: '① 抢占高点', tag: '提前伸拍迎球 · 高于网带' },
    { shortTitle: '② 松指卸力', tag: '手指微松缓冲来球冲力' },
    { shortTitle: '③ 斜切制造翻滚', tag: '约 35° 轻切球托滚网' },
    { shortTitle: '④ 举拍盯防', tag: '过网即坠 · 准备抓对手挑球' },
  ],
  lift_defense: [
    { shortTitle: '① 低重心分腿', tag: '双脚宽于肩 · 拍迎身前' },
    { shortTitle: '② 反手预备护身', tag: '覆盖胸前与追身大扇区' },
    { shortTitle: '③ 卸力挡近网', tag: '轻迎卸力化解对手重炮' },
    { shortTitle: '④ 外旋顶深底线', tag: '高深弧线换取回中时间' },
  ],
  drive_flat: [
    { shortTitle: '① 半蹲高举拍', tag: '拍头始终高于胸口不垂拍' },
    { shortTitle: '② 极短引拍', tag: '身前 30cm 小幅度准备' },
    { shortTitle: '③ 手指爆发平抽', tag: '贴网平飞 · 逼对手起高球' },
    { shortTitle: '④ 零延迟还原', tag: '抽完即回位连续压制' },
  ],
  footwork_six_point: [
    { shortTitle: '① 中心启动步', tag: '对手触球刹那分腿落地' },
    { shortTitle: '② 前场两步上网', tag: '垫步+右脚大弓箭步抢高点' },
    { shortTitle: '③ 后场侧身退步', tag: '转身并步+蹬转剪刀换脚' },
    { shortTitle: '④ 弹回动态中心', tag: '每拍必回中防回头球' },
  ],
  footwork_step: [
    { shortTitle: '① 轻弹启动', tag: '前脚掌蓄力 · 重心平稳' },
    { shortTitle: '② 并步/交叉加速', tag: '近用并步 · 远用交叉' },
    { shortTitle: '③ 护膝弓箭制动', tag: '脚跟先着地 · 膝不过脚尖' },
    { shortTitle: '④ 回蹬还原', tag: '借弹性迅速撤回中场' },
  ],
  drill_multiball: [
    { shortTitle: '① 中心警觉', tag: '高举拍盯喂球手节奏' },
    { shortTitle: '② 前场突击', tag: '两步到位扑网或轻放' },
    { shortTitle: '③ 急退后场', tag: '侧身蹬转重杀或劈吊' },
    { shortTitle: '④ 20球循环', tag: '保质控间歇 · 及时清散球' },
  ],
  singles_zone: [
    { shortTitle: '① 动态中场', tag: '前发球线后 1.3m 居中微偏' },
    { shortTitle: '② 压深反手底角', tag: '迫使对手重心大幅偏左' },
    { shortTitle: '③ 劈吊/放网前角', tag: '纵向 13 米拉开体能消耗' },
    { shortTitle: '④ 抓半场一拍突击', tag: '拉吊创造机会 · 果断得分' },
  ],
  doubles_attack: [
    { shortTitle: '① 发接发抢前三拍', tag: '贴网小球压制 · 严禁乱挑高' },
    { shortTitle: '② 落位前后进攻', tag: '前场高举封网 · 后场重炮下压' },
    { shortTitle: '③ 攻击中路结合部', tag: '撕开平行防线制造半高球' },
    { shortTitle: '④ 顺势轮转补位', tag: '后场杀上网 · 前场流畅撤后' },
  ],
  doubles_defense: [
    { shortTitle: '① 挑高即退平行', tag: '两人迅速落位左右中后场' },
    { shortTitle: '② 明确中路球权', tag: '正手侧优先喊「我来」' },
    { shortTitle: '③ 接杀高质量挡网', tag: '卸力贴网打断对手连攻' },
    { shortTitle: '④ 谁挡谁跟进转攻', tag: '瞬间切换前后进攻阵型' },
  ],
  ready_stance: [
    { shortTitle: '① 双脚宽于肩', tag: '前脚掌着地 · 脚跟微提' },
    { shortTitle: '② 屈膝沉髋', tag: '重心低稳 · 膝盖不内扣' },
    { shortTitle: '③ 胸前高举拍', tag: '拍头高于手腕随时迎击' },
    { shortTitle: '④ 视线锁对手拍', tag: '比盯地板快 0.2 秒启动' },
  ],
  court_overview: [
    { shortTitle: '① 认识全场尺寸', tag: '长 13.4m × 双打宽 6.1m' },
    { shortTitle: '② 单打「细长」', tag: '内边线 + 最外底线有效' },
    { shortTitle: '③ 双打发球「短胖」', tag: '外边线 + 内后发球线' },
    { shortTitle: '④ 偶数右 · 奇数左', tag: '看发球方得分定左右区' },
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

/** Articulated Athlete Helper for Side-View Swing Animations */
const SideAthlete: React.FC<{
  x: number;
  y: number;
  armAngle: number;
  racketAngle: number;
  lean: number;
  jumpOffset?: number;
}> = ({ x, y, armAngle, racketAngle, lean, jumpOffset = 0 }) => {
  const cy = y - jumpOffset;
  return (
    <g transform={`translate(${x}, ${cy})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
      {/* Shadow on floor */}
      <ellipse cx="0" cy={72 + jumpOffset} rx={26 - jumpOffset * 0.25} ry="5" fill="#000000" fillOpacity="0.35" />
      {/* Legs */}
      <path d="M -2 24 L -16 50 L -22 70" fill="none" stroke="#60A5FA" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 4 24 L 18 48 L 24 70" fill="none" stroke="#93C5FD" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Torso + Head + Racket Arm */}
      <g transform={`rotate(${lean} 0 24)`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
        <line x1="0" y1="24" x2="0" y2="-16" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <circle cx="0" cy="-28" r="10" fill="#FFFFFF" />
        {/* Balance non-racket arm */}
        <path d="M 0 -12 L 18 -24" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        {/* Racket Arm + Racket */}
        <g transform={`translate(0, -12) rotate(${armAngle})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
          <line x1="0" y1="0" x2="26" y2="-18" stroke="#00D68F" strokeWidth="4.8" strokeLinecap="round" />
          <g transform={`translate(26, -18) rotate(${racketAngle})`} style={{ transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)' }}>
            <line x1="0" y1="0" x2="34" y2="-20" stroke="#F8FAFC" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="45" cy="-26" rx="13" ry="9" transform="rotate(-30 45 -26)" fill="#165DFF" fillOpacity="0.35" stroke="#00D68F" strokeWidth="2.5" />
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
    // 1. Overhead Clear & Smash Biomechanics Engine
    if (type === 'overhead_clear' || type === 'smash_angle') {
      const isSmash = type === 'smash_angle';
      const poses = isSmash
        ? [
            { x: 118, arm: -42, racket: -15, lean: -6, jump: 0, sx: 215, sy: 55 },
            { x: 126, arm: -115, racket: -60, lean: -16, jump: 22, sx: 180, sy: 68 },
            { x: 138, arm: -18, racket: 18, lean: 10, jump: 26, sx: 175, sy: 76 },
            { x: 162, arm: 68, racket: 40, lean: 14, jump: 0, sx: 430, sy: 242 },
          ]
        : [
            { x: 118, arm: -45, racket: -10, lean: -8, jump: 0, sx: 210, sy: 64 },
            { x: 124, arm: -122, racket: -65, lean: -14, jump: 4, sx: 175, sy: 82 },
            { x: 134, arm: -26, racket: 8, lean: 6, jump: 8, sx: 172, sy: 86 },
            { x: 152, arm: 65, racket: 35, lean: 10, jump: 0, sx: 515, sy: 242 },
          ];
      const p = poses[step];
      return (
        <svg viewBox="0 0 600 300" className="w-full h-auto rounded-xl bg-[#0B1736]">
          {/* Court Grid & Floor */}
          <rect width="600" height="300" fill="#0B1736" />
          <line x1="28" y1="252" x2="572" y2="252" stroke="#34D399" strokeWidth="2.5" />
          <line x1="300" y1="168" x2="300" y2="252" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="300" cy="168" r="4.5" fill="#00D68F" />
          <text x="300" y="274" textAnchor="middle" fill="#94A3B8" fontSize="11">球网 1.524m</text>
          <text x="95" y="274" textAnchor="middle" fill="#64748B" fontSize="11">本方后场</text>
          <text x="505" y="274" textAnchor="middle" fill="#64748B" fontSize="11">对方底线</text>

          {/* Ideal Trajectory Preview */}
          {isSmash ? (
            <line
              x1="175"
              y1="76"
              x2="430"
              y2="246"
              stroke="#FF6B2C"
              strokeWidth={step >= 2 ? 3.5 : 1.6}
              strokeDasharray={step >= 2 ? 'none' : '6 5'}
              strokeOpacity={step >= 2 ? 1 : 0.45}
            />
          ) : (
            <path
              d="M 172 86 Q 350 8 518 246"
              fill="none"
              stroke="#00D68F"
              strokeWidth={step >= 2 ? 3.5 : 1.6}
              strokeDasharray={step >= 2 ? 'none' : '6 5'}
              strokeOpacity={step >= 2 ? 1 : 0.45}
            />
          )}

          {/* Impact Burst at Step 2 */}
          {step === 2 && (
            <g transform={`translate(${p.sx}, ${p.sy})`}>
              <circle r="18" fill="#FF6B2C" fillOpacity="0.3" />
              <circle r="10" fill="#00D68F" fillOpacity="0.6" />
            </g>
          )}

          {/* Animated Shuttlecock */}
          <g transform={`translate(${p.sx}, ${p.sy})`} style={{ transition: 'all 0.55s ease-out' }}>
            <circle r="6" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="2.2" />
          </g>

          {/* Animated Athlete */}
          <SideAthlete x={p.x} y={180} armAngle={p.arm} racketAngle={p.racket} lean={p.lean} jumpOffset={p.jump} />

          {/* Visual On-Stage Phase Pill */}
          <g transform="translate(24, 18)">
            <rect width="265" height="32" rx="16" fill="#13234D" stroke="#165DFF" strokeWidth="1.5" />
            <text x="14" y="20" fill="#00D68F" fontSize="12" fontWeight="800">
              {cues[step].shortTitle}
            </text>
            <text x="106" y="20" fill="#E2E8F0" fontSize="11">
              {cues[step].tag}
            </text>
          </g>
        </svg>
      );
    }

    // 2. Grip Octagon Animated Cross-Section
    if (type === 'grip_forehand' || type === 'grip_backhand') {
      const isForehand = type === 'grip_forehand';
      return (
        <svg viewBox="0 0 600 290" className="w-full h-auto rounded-xl bg-[#0B1736]">
          <g transform="translate(185, 152)">
            {/* Octagon rotating slightly on step 0->1 */}
            <g transform={`rotate(${isForehand ? 0 : step === 0 ? 0 : 28})`} style={{ transition: 'all 0.5s ease' }}>
              <polygon
                points="-45,-72 45,-72 78,-34 78,34 45,72 -45,72 -78,34 -78,-34"
                fill="#13234D"
                stroke={step === 3 ? '#00D68F' : '#60A5FA'}
                strokeWidth="3.5"
              />
              {/* Animated Hollow Palm Center */}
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

              {/* Key Contact Highlight */}
              {isForehand ? (
                <>
                  <circle
                    cx="56"
                    cy="-56"
                    r={step >= 1 ? 17 : 10}
                    fill="#00D68F"
                    fillOpacity={step >= 1 ? 0.45 : 0.2}
                    stroke="#00D68F"
                    strokeWidth="2.5"
                    style={{ transition: 'all 0.4s ease' }}
                  />
                  <circle
                    cx="-52"
                    cy="52"
                    r={step === 3 ? 16 : 9}
                    fill="#FF6B2C"
                    fillOpacity={step === 3 ? 0.55 : 0.2}
                    stroke="#FF6B2C"
                    strokeWidth="2"
                    style={{ transition: 'all 0.4s ease' }}
                  />
                </>
              ) : (
                <rect
                  x="64"
                  y="-30"
                  width="24"
                  height="60"
                  rx="11"
                  fill="#00D68F"
                  fillOpacity={step >= 1 ? 0.5 : 0.2}
                  stroke="#00D68F"
                  strokeWidth="2.8"
                  style={{ transition: 'all 0.4s ease' }}
                />
              )}
            </g>

            {/* Force Burst Arrow on Step 3 */}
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

          {/* Right Animated Phase Panel */}
          <g transform="translate(345, 58)">
            <rect width="230" height="175" rx="14" fill="#13234D" stroke="#FFFFFF" strokeOpacity="0.14" />
            <text x="18" y="34" fill="#00D68F" fontSize="14" fontWeight="800">
              {cues[step].shortTitle}
            </text>
            <text x="18" y="60" fill="#FFFFFF" fontSize="12" fontWeight="600">
              {cues[step].tag}
            </text>
            {/* Visual Step Checklist Dots */}
            {cues.map((c, idx) => (
              <g key={idx} transform={`translate(18, ${84 + idx * 22})`}>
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

    // 3. Footwork & Multi-ball Animated Court Engine
    if (type === 'footwork_six_point' || type === 'footwork_step' || type === 'drill_multiball') {
      const coords = [
        { x: 170, y: 160 },
        { x: 268, y: 78 },
        { x: 88, y: 236 },
        { x: 170, y: 160 },
      ];
      const pos = coords[step];
      return (
        <svg viewBox="0 0 600 310" className="w-full h-auto rounded-xl bg-[#0B1736]">
          <rect x="35" y="25" width="530" height="260" rx="8" fill="#0F4C3A" stroke="#34D399" strokeOpacity="0.4" />
          <rect x="60" y="42" width="480" height="226" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="60" y1="62" x2="540" y2="62" stroke="#FFFFFF" strokeOpacity="0.7" />
          <line x1="60" y1="248" x2="540" y2="248" stroke="#FFFFFF" strokeOpacity="0.7" />
          <line x1="230" y1="42" x2="230" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="370" y1="42" x2="370" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="300" y1="30" x2="300" y2="280" stroke="#00D68F" strokeWidth="3.5" strokeDasharray="6 4" />

          {/* Six Point Star Lines */}
          {[
            [268, 78, '1'],
            [268, 232, '2'],
            [180, 68, '3'],
            [180, 242, '4'],
            [88, 78, '5'],
            [88, 236, '6'],
          ].map(([px, py, num]) => (
            <g key={String(num)}>
              <line x1="170" y1="160" x2={Number(px)} y2={Number(py)} stroke="#FFFFFF" strokeOpacity="0.25" strokeDasharray="4 4" />
              <circle cx={Number(px)} cy={Number(py)} r="11" fill="#13234D" stroke="#60A5FA" strokeWidth="1.8" />
              <text x={Number(px)} y={Number(py) + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                {num}
              </text>
            </g>
          ))}

          {/* Active Motion Line */}
          <line x1="170" y1="160" x2={pos.x} y2={pos.y} stroke="#00D68F" strokeWidth="3.5" />

          {/* Animated Moving Player Disc */}
          <g transform={`translate(${pos.x}, ${pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="22" fill="#00D68F" fillOpacity="0.24" />
            <circle r="13" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">跑</text>
          </g>

          {/* Right HUD Box */}
          <g transform="translate(338, 86)">
            <rect width="186" height="136" rx="12" fill="#0B1736" fillOpacity="0.92" stroke="#165DFF" />
            <text x="16" y="34" fill="#00D68F" fontSize="13" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="16" y="58" fill="#E2E8F0" fontSize="11">{cues[step].tag}</text>
            <text x="16" y="92" fill="#94A3B8" fontSize="10">节奏：中心启动 → 到位击球</text>
            <text x="16" y="112" fill="#94A3B8" fontSize="10">→ 第一时间弹回中心</text>
          </g>
        </svg>
      );
    }

    // 4. Doubles Attack / Defense Rotation Engine
    if (type === 'doubles_attack' || type === 'doubles_defense') {
      // Animate between front-back (attack) and side-by-side (defense)
      const isAtk = type === 'doubles_attack';
      const p1Pos = isAtk
        ? [{ x: 242, y: 155 }, { x: 252, y: 155 }, { x: 248, y: 120 }, { x: 130, y: 185 }][step]
        : [{ x: 162, y: 105 }, { x: 155, y: 112 }, { x: 205, y: 105 }, { x: 248, y: 155 }][step];
      const p2Pos = isAtk
        ? [{ x: 125, y: 155 }, { x: 112, y: 155 }, { x: 118, y: 190 }, { x: 246, y: 130 }][step]
        : [{ x: 162, y: 205 }, { x: 155, y: 198 }, { x: 140, y: 195 }, { x: 120, y: 155 }][step];

      return (
        <svg viewBox="0 0 600 310" className="w-full h-auto rounded-xl bg-[#0B1736]">
          <rect x="35" y="25" width="530" height="260" rx="8" fill="#0F4C3A" stroke="#34D399" strokeOpacity="0.4" />
          <rect x="60" y="42" width="480" height="226" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="230" y1="42" x2="230" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="370" y1="42" x2="370" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="300" y1="30" x2="300" y2="280" stroke="#00D68F" strokeWidth="3.5" strokeDasharray="6 4" />

          {/* Opponent Reference */}
          <circle cx="430" cy="110" r="12" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="430" cy="200" r="12" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="408" y="142" width="52" height="26" rx="5" fill="#FF6B2C" fillOpacity="0.28" stroke="#FF6B2C" strokeDasharray="3 3" />
          <text x="434" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">结合部</text>

          {/* Animated Partner Connection Line */}
          <line x1={p1Pos.x} y1={p1Pos.y} x2={p2Pos.x} y2={p2Pos.y} stroke="#00D68F" strokeWidth="2.5" strokeDasharray="5 4" />

          {/* Player A */}
          <g transform={`translate(${p1Pos.x}, ${p1Pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="17" fill="#00D68F" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#0B1736" fontSize="11" fontWeight="900">甲</text>
          </g>

          {/* Player B */}
          <g transform={`translate(${p2Pos.x}, ${p2Pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="17" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">乙</text>
          </g>

          {/* Shuttle Attack / Defense Line */}
          <line
            x1={p2Pos.x}
            y1={p2Pos.y}
            x2={step === 2 ? 345 : 434}
            y2={155}
            stroke="#FF6B2C"
            strokeWidth="2.8"
            strokeDasharray="6 4"
          />

          {/* HUD Phase Pill */}
          <g transform="translate(22, 10)">
            <rect width="295" height="28" rx="14" fill="#0B1736" stroke="#165DFF" />
            <text x="12" y="18" fill="#00D68F" fontSize="11.5" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="124" y="18" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
          </g>
        </svg>
      );
    }

    // 5. Net / Serve / Lift / Drive Side-View Trajectory Engine
    if (
      type === 'serve_trajectory' ||
      type === 'drop_net' ||
      type === 'lift_defense' ||
      type === 'drive_flat'
    ) {
      const shuttlePos =
        type === 'serve_trajectory'
          ? [{ x: 215, y: 204 }, { x: 235, y: 196 }, { x: 358, y: 242 }, { x: 512, y: 240 }][step]
          : type === 'drop_net'
          ? [{ x: 252, y: 175 }, { x: 274, y: 162 }, { x: 302, y: 158 }, { x: 326, y: 244 }][step]
          : type === 'lift_defense'
          ? [{ x: 188, y: 210 }, { x: 205, y: 202 }, { x: 332, y: 242 }, { x: 515, y: 242 }][step]
          : [{ x: 185, y: 162 }, { x: 240, y: 158 }, { x: 375, y: 162 }, { x: 480, y: 175 }][step];

      return (
        <svg viewBox="0 0 600 295" className="w-full h-auto rounded-xl bg-[#0B1736]">
          <line x1="28" y1="252" x2="572" y2="252" stroke="#34D399" strokeWidth="2.5" />
          <line x1="300" y1="168" x2="300" y2="252" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="300" cy="168" r="4.5" fill="#00D68F" />
          {type === 'serve_trajectory' && (
            <>
              <line x1="120" y1="194" x2="295" y2="194" stroke="#FF6B2C" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="122" y="186" fill="#FF8C5A" fontSize="11" fontWeight="700">1.15m 规则红线</text>
              <path d="M 215 204 Q 290 148 358 248" fill="none" stroke="#00D68F" strokeWidth="2.5" strokeDasharray="4 4" />
              <path d="M 215 204 Q 370 35 512 248" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="5 4" />
            </>
          )}
          {type === 'drop_net' && (
            <path d="M 252 175 Q 300 148 326 248" fill="none" stroke="#00D68F" strokeWidth="3" />
          )}
          {type === 'lift_defense' && (
            <>
              <path d="M 195 206 Q 260 156 332 248" fill="none" stroke="#FF6B2C" strokeWidth="2.5" strokeDasharray="5 4" />
              <path d="M 195 206 Q 365 25 515 248" fill="none" stroke="#00D68F" strokeWidth="2.8" />
            </>
          )}
          {type === 'drive_flat' && (
            <line x1="185" y1="162" x2="485" y2="168" stroke="#00D68F" strokeWidth="3" />
          )}

          {/* Animated Shuttlecock */}
          <g transform={`translate(${shuttlePos.x}, ${shuttlePos.y})`} style={{ transition: 'all 0.55s ease-out' }}>
            <circle r="14" fill="#00D68F" fillOpacity="0.22" />
            <circle r="6.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="2.2" />
          </g>

          <SideAthlete
            x={type === 'drop_net' ? 215 : 165}
            y={180}
            armAngle={step === 2 ? -10 : 12}
            racketAngle={step >= 2 ? 15 : -10}
            lean={type === 'lift_defense' ? 14 : 6}
          />

          <g transform="translate(24, 18)">
            <rect width="290" height="32" rx="16" fill="#13234D" stroke="#165DFF" strokeWidth="1.5" />
            <text x="14" y="20" fill="#00D68F" fontSize="12" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="128" y="20" fill="#E2E8F0" fontSize="11">{cues[step].tag}</text>
          </g>
        </svg>
      );
    }

    // 6. Singles Tactical / Court Overview / Ready Stance Engine
    const targetCorners = [
      { x: 512, y: 238, homeX: 168, homeY: 168 },
      { x: 512, y: 74, homeX: 168, homeY: 148 },
      { x: 332, y: 238, homeX: 196, homeY: 172 },
      { x: 465, y: 78, homeX: 176, homeY: 155 },
    ];
    const tc = targetCorners[step];

    return (
      <svg viewBox="0 0 600 310" className="w-full h-auto rounded-xl bg-[#0B1736]">
        <rect x="35" y="25" width="530" height="260" rx="8" fill="#0F4C3A" stroke="#34D399" strokeOpacity="0.4" />
        {/* Highlight Singles or Doubles Boundary dynamically on court_overview */}
        <rect
          x="60"
          y={type === 'court_overview' && step === 1 ? 62 : 42}
          width={type === 'court_overview' && step === 2 ? 426 : 480}
          height={type === 'court_overview' && step === 1 ? 186 : 226}
          fill={type === 'court_overview' && step >= 1 ? '#165DFF' : 'none'}
          fillOpacity={type === 'court_overview' && step >= 1 ? 0.16 : 0}
          stroke="#FFFFFF"
          strokeWidth="2.2"
          style={{ transition: 'all 0.45s ease' }}
        />
        <line x1="60" y1="62" x2="540" y2="62" stroke="#FFFFFF" strokeOpacity="0.7" />
        <line x1="60" y1="248" x2="540" y2="248" stroke="#FFFFFF" strokeOpacity="0.7" />
        <line x1="230" y1="42" x2="230" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="370" y1="42" x2="370" y2="268" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="300" y1="30" x2="300" y2="280" stroke="#00D68F" strokeWidth="3.5" strokeDasharray="6 4" />

        {/* Dynamic Ball Line */}
        <line x1={tc.homeX} y1={tc.homeY} x2={tc.x} y2={tc.y} stroke="#00D68F" strokeWidth="3" strokeDasharray="6 4" />

        {/* Dynamic Home Player */}
        <g transform={`translate(${tc.homeX}, ${tc.homeY})`} style={{ transition: 'all 0.55s ease' }}>
          <circle r="15" fill="#165DFF" stroke="#FFFFFF" strokeWidth="2.5" />
          <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">我</text>
        </g>

        {/* Target Zone Pulse */}
        <g transform={`translate(${tc.x}, ${tc.y})`} style={{ transition: 'all 0.55s ease' }}>
          <circle r="20" fill="#FF6B2C" fillOpacity="0.28" />
          <circle r="9" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2" />
        </g>

        <g transform="translate(22, 10)">
          <rect width="310" height="28" rx="14" fill="#0B1736" stroke="#165DFF" />
          <text x="12" y="18" fill="#00D68F" fontSize="11.5" fontWeight="800">{cues[step].shortTitle}</text>
          <text x="130" y="18" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
        </g>
      </svg>
    );
  };

  return (
    <div className="space-y-4">
      {/* Main Interactive Motion Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
        {renderAnimatedCanvas()}

        {/* Playback Controls + 4 Interactive Keyframe Pills */}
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
              <div
                className={`text-xs font-extrabold ${
                  step === idx ? 'text-[#165DFF]' : 'text-[#0B1736]'
                }`}
              >
                {c.shortTitle}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{c.tag}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Visual Right ✓ vs Wrong ✗ Split Graphic Comparison */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#047857]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>正确示范</span>
          </div>
          <svg viewBox="0 0 220 96" className="w-full h-auto rounded-lg bg-[#0B1736]">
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
                <rect x="26" y="14" width="168" height="68" fill="#0F4C3A" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="72" cy="48" r="10" fill="#165DFF" stroke="#FFF" strokeWidth="1.5" />
                <circle cx="136" cy="48" r="10" fill="#00D68F" stroke="#FFF" strokeWidth="1.5" />
                <line x1="84" y1="48" x2="124" y2="48" stroke="#00D68F" strokeDasharray="3 3" />
              </>
            )}
            {(rw.mode === 'net' || rw.mode === 'defense') && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#34D399" strokeWidth="2" />
                <line x1="115" y1="44" x2="115" y2="82" stroke="#FFFFFF" strokeWidth="2.5" />
                <path d="M 65 56 Q 115 36 140 80" fill="none" stroke="#00D68F" strokeWidth="3" />
                <circle cx="115" cy="44" r="3.5" fill="#00D68F" />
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
          <svg viewBox="0 0 220 96" className="w-full h-auto rounded-lg bg-[#0B1736]">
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
                <rect x="26" y="14" width="168" height="68" fill="#0F4C3A" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="104" cy="46" r="10" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />
                <circle cx="118" cy="52" r="10" fill="#F97316" stroke="#FFF" strokeWidth="1.5" />
                <text x="112" y="76" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontWeight="700">重叠撞拍</text>
              </>
            )}
            {(rw.mode === 'net' || rw.mode === 'defense') && (
              <>
                <line x1="20" y1="82" x2="200" y2="82" stroke="#64748B" strokeWidth="2" />
                <line x1="115" y1="44" x2="115" y2="82" stroke="#FFFFFF" strokeWidth="2.5" />
                <path d="M 65 70 Q 115 10 165 65" fill="none" stroke="#EF4444" strokeWidth="3" strokeDasharray="4 3" />
                <text x="148" y="28" fill="#FCA5A5" fontSize="9.5" fontWeight="700">送半高球</text>
              </>
            )}
          </svg>
          <p className="text-[11px] font-bold text-red-700 leading-snug">{rw.wrongLabel}</p>
        </div>
      </div>
    </div>
  );
};

/** Compact Mini SVG Preview for Academy Catalog Cards */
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
    <svg viewBox="0 0 120 68" className="w-full h-full rounded-lg bg-[#0B1736]">
      {isGrip ? (
        <>
          <polygon points="48,14 72,14 82,26 82,42 72,54 48,54 38,42 38,26" fill="#13234D" stroke="#60A5FA" strokeWidth="2" />
          <circle cx={type === 'grip_forehand' ? 76 : 80} cy={type === 'grip_forehand' ? 20 : 34} r="6.5" fill="#00D68F" />
        </>
      ) : isCourt ? (
        <>
          <rect x="12" y="10" width="96" height="48" rx="4" fill="#0F4C3A" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" />
          <line x1="60" y1="10" x2="60" y2="58" stroke="#00D68F" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="36" cy="34" r="5" fill="#165DFF" stroke="#FFF" strokeWidth="1.2" />
          <circle cx="88" cy="22" r="4.5" fill="#FF6B2C" />
          <line x1="41" y1="32" x2="83" y2="23" stroke="#00D68F" strokeWidth="1.5" strokeDasharray="3 2" />
        </>
      ) : (
        <>
          <line x1="10" y1="56" x2="110" y2="56" stroke="#34D399" strokeWidth="1.5" />
          <line x1="60" y1="36" x2="60" y2="56" stroke="#FFFFFF" strokeWidth="2" />
          {type === 'smash_angle' ? (
            <line x1="28" y1="16" x2="94" y2="54" stroke="#FF6B2C" strokeWidth="2.5" />
          ) : (
            <path d="M 24 22 Q 62 4 98 54" fill="none" stroke="#00D68F" strokeWidth="2.2" />
          )}
          <circle cx="28" cy="18" r="3.5" fill="#FFFFFF" stroke="#FF6B2C" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};
