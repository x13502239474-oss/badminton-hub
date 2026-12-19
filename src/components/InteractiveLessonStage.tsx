import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, Pause, Play, RotateCcw, Sparkles, XCircle } from 'lucide-react';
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
    { shortTitle: '① 退至球后', tag: '侧身蓄力 · 屈膝蹬地' },
    { shortTitle: '② 腾空反弓', tag: '空中展腹 · 拍头后倒' },
    { shortTitle: '③ 高点陡峭下压', tag: '身前击球 · 鞭打砸向地板' },
    { shortTitle: '④ 缓冲落地跟进', tag: '前脚掌着地 · 准备封网' },
  ],
  grip_forehand: [
    { shortTitle: '① 握手式贴合', tag: '拍框垂直立于地面（看窄边）' },
    { shortTitle: '② 虎口对准斜棱', tag: '绿色 V 字槽对准窄面斜棱' },
    { shortTitle: '③ 食指微上移', tag: '呈扣扳机状 · 掌心留空松握' },
    { shortTitle: '④ 触球瞬间骤抓', tag: '后三指捏紧配合小臂内旋' },
  ],
  grip_backhand: [
    { shortTitle: '① 轻捻转柄', tag: '由正手向外微捻约 30°' },
    { shortTitle: '② 拇指顶住宽面', tag: '大拇指指腹平贴宽面发力' },
    { shortTitle: '③ 掌心保留空隙', tag: '四指并拢轻扣 · 勿死攥' },
    { shortTitle: '④ 拇指前顶爆发', tag: '配合小臂外旋与后三指回扣' },
  ],
  serve_trajectory: [
    { shortTitle: '① 肘部抬离身体', tag: '反手拇指顶宽面 · 持球手前伸' },
    { shortTitle: '② 低于 1.15m 红线', tag: '击球点严格低于腰肋虚线高度' },
    { shortTitle: '③ 平稳轻推贴网', tag: '手腕锁稳 · 落入前发球线内角' },
    { shortTitle: '④ 同动作偷发后场', tag: '突然加速平快越顶压后发球线' },
  ],
  drop_net: [
    { shortTitle: '① 提前上网抢高点', tag: '手臂前伸 · 拍面接近网带上沿' },
    { shortTitle: '② 松指轻托卸力', tag: '手指放松缓冲来球冲力' },
    { shortTitle: '③ 斜切球托滚网', tag: '拍面轻抹制造翻滚贴网下坠' },
    { shortTitle: '④ 举拍紧盯网前', tag: '防对手回放或抓扑半高挑球' },
  ],
  lift_defense: [
    { shortTitle: '① 低重心宽站位', tag: '双脚宽于肩 · 屈膝压低重心' },
    { shortTitle: '② 反手高举护身', tag: '拍面提前迎在胸前与腰腹前' },
    { shortTitle: '③ 轻迎卸力挡网', tag: '短促缓冲将重杀挡落网前' },
    { shortTitle: '④ 外旋顶回底线', tag: '借力发力高深挑回对方后场' },
  ],
  drive_flat: [
    { shortTitle: '① 半蹲高举拍', tag: '拍头始终高于胸口绝不垂拍' },
    { shortTitle: '② 身前极短引拍', tag: '不抡大臂 · 靠小臂与手指爆发' },
    { shortTitle: '③ 贴网水平快抽', tag: '紧擦球网平飞压迫对手' },
    { shortTitle: '④ 零延迟连续抽挡', tag: '击球后立刻回位接下一拍' },
  ],
  footwork_six_point: [
    { shortTitle: '① 中心启动步', tag: '前发球线后 1.3m 分腿蓄力' },
    { shortTitle: '② 两步上网', tag: '垫步+持拍腿弓箭步抢前角' },
    { shortTitle: '③ 侧身退后场', tag: '并步急退底角+蹬转回位' },
    { shortTitle: '④ 弹回动态中心', tag: '每拍必回中 · 覆盖六大点' },
  ],
  footwork_step: [
    { shortTitle: '① 持拍腿跨步', tag: '上网最后一步必出持拍侧右腿' },
    { shortTitle: '② 脚跟先着地', tag: '脚跟过渡全脚掌平稳制动' },
    { shortTitle: '③ 膝盖不超脚尖', tag: '对齐绿色参考线保护膝关节' },
    { shortTitle: '④ 准备姿势衔接', tag: '双脚宽于肩 · 屈膝高举拍' },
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
    { shortTitle: '① 双脚宽于肩', tag: '屈膝沉髋 · 重心压在前脚掌' },
    { shortTitle: '② 胸前高举拍', tag: '拍头高于手腕随时迎击' },
    { shortTitle: '③ 护膝弓箭步', tag: '上网制动膝盖与脚尖同向' },
    { shortTitle: '④ 盯对手拍面', tag: '比盯地板快 0.2 秒启动' },
  ],
  court_overview: [
    { shortTitle: '① 标准尺寸', tag: '全长 13.40m × 双打宽 6.10m' },
    { shortTitle: '② 单打区「细长」', tag: '内边线 (5.18m) + 最外底线' },
    { shortTitle: '③ 双打发球「短胖」', tag: '外边线 (6.10m) + 内后发球线' },
    { shortTitle: '④ 前发球线与中线', tag: '距网 1.98m · 偶右奇左斜发' },
  ],
};

interface IllustrationSpec {
  imgSrc: string;
  badge: string;
  subtitle: string;
  compareImg?: string;
  leftCaption?: string;
  rightCaption?: string;
  hasCourtTrajectory?: boolean;
}

/** 真实手部特写与人体动作教材插图映射表（直观易懂，彻底告别抽象几何与火柴人） */
const REAL_ILLUSTRATIONS: Partial<Record<DiagramType, IllustrationSpec>> = {
  grip_forehand: {
    imgSrc: './images/lessons/grip-forehand.jpg',
    badge: '真实手部特写 · 正手握手式',
    subtitle: '像握手一样自然握拍：绿色 V 字虎口对准窄棱，拍框立直看窄边，小臂可自由内旋发力',
    compareImg: './images/lessons/grip-compare.jpg',
    leftCaption: '✓ 正确：握手式立拍（食指微上移，拍面垂直）',
    rightCaption: '✗ 错误：苍蝇拍平握（拳头死攥，拍面朝正前）',
  },
  grip_backhand: {
    imgSrc: './images/lessons/grip-backhand.jpg',
    badge: '真实手部特写 · 反手拇指顶宽面',
    subtitle: '大拇指指腹平贴拍柄宽面作为顶推支点，其余四指自然回扣，掌心留出空间',
    compareImg: './images/lessons/grip-compare.jpg',
    leftCaption: '✓ 正确：掌心留空、灵活捻动转换正反手',
    rightCaption: '✗ 错误：掌心贴死握柄、手腕僵硬无法外旋',
  },
  overhead_clear: {
    imgSrc: './images/lessons/overhead-clear.jpg',
    badge: '4 帧真人动作连拍 · 正手高远球发力链',
    subtitle: '从左至右依次对应：① 侧身架拍 → ② 转体倒拍蓄力 → ③ 最高点伸臂内旋击球 → ④ 随挥收拍',
    hasCourtTrajectory: true,
  },
  smash_angle: {
    imgSrc: './images/lessons/smash-jump.jpg',
    badge: '3 帧真人动作连拍 · 腾空反弓杀球',
    subtitle: '从左至右：① 侧身蹬地蓄力 → ② 空中反弓身前最高点陡峭下压 → ③ 前脚掌缓冲落地跟进',
    hasCourtTrajectory: true,
  },
  footwork_step: {
    imgSrc: './images/lessons/lunge-footwork.jpg',
    badge: '真人动作双图 · 护膝弓箭步 & 启动准备',
    subtitle: '左图：上网持拍腿脚跟先着地、膝盖严格不超过绿线脚尖；右图：宽站距屈膝高举拍准备',
    hasCourtTrajectory: true,
  },
  ready_stance: {
    imgSrc: './images/lessons/lunge-footwork.jpg',
    badge: '真人姿态示范 · 准备姿势 & 护膝弓箭步',
    subtitle: '右图展示标准准备姿势（双脚宽于肩、屈膝沉髋、胸前高举拍）；左图展示上网制动标准护膝角度',
  },
  serve_trajectory: {
    imgSrc: './images/lessons/serve-net.jpg',
    badge: '真人双图示范 · 反手发球 & 网前搓放',
    subtitle: '左图：反手发球严格低于橙色 1.15m 虚线高度；右图：网前高点轻托过网带',
    hasCourtTrajectory: true,
  },
  drop_net: {
    imgSrc: './images/lessons/serve-net.jpg',
    badge: '真人手部特写 · 网前贴网搓放与发球手感',
    subtitle: '重点看右图：抢占网带上方高点，手指放松斜切球托制造翻滚，过网即坠',
    hasCourtTrajectory: true,
  },
  lift_defense: {
    imgSrc: './images/lessons/defense-drive.jpg',
    badge: '真人姿态示范 · 低重心接杀防守 & 平抽挡',
    subtitle: '重点看左图：宽站距压低重心、反手提前迎在身前卸力挡网或外旋顶后场',
    hasCourtTrajectory: true,
  },
  drive_flat: {
    imgSrc: './images/lessons/defense-drive.jpg',
    badge: '真人姿态示范 · 中场平抽挡 & 接杀防守',
    subtitle: '重点看右图：半蹲高举拍、身前短促爆发水平快抽，贴网平飞压迫对手',
    hasCourtTrajectory: true,
  },
};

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

    <rect x="55" y="54" width="510" height="232" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
    <line x1="55" y1="71.5" x2="565" y2="71.5" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="55" y1="268.5" x2="565" y2="268.5" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="84" y1="54" x2="84" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="536" y1="54" x2="536" y2="286" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="235" y1="54" x2="235" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />
    <line x1="385" y1="54" x2="385" y2="286" stroke="#FFFFFF" strokeWidth="1.9" />
    <line x1="55" y1="170" x2="235" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />
    <line x1="385" y1="170" x2="565" y2="170" stroke="#FFFFFF" strokeWidth="1.6" />

    <line x1="310" y1="48" x2="310" y2="292" stroke="#0F172A" strokeWidth="6" strokeOpacity="0.45" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#F8FAFC" strokeWidth="2.6" />
    <line x1="310" y1="48" x2="310" y2="292" stroke="#00D68F" strokeWidth="1.4" strokeDasharray="5 4" />
    <circle cx="310" cy="48" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />
    <circle cx="310" cy="292" r="3.5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1" />

    <text x="310" y="317" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontWeight="600">
      BWF 标准场地等比图：全长 13.40m × 双打宽 6.10m（单打内线 5.18m · 前发球线 1.98m · 后发球线 0.76m）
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

/** 真实比例侧视球路轨迹图（仅用于查看弧线对比） */
const RealSideTrajectory: React.FC<{ type: DiagramType }> = ({ type }) => (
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
    {/* Real Net (1.524m -> 58px -> y: 160..218) */}
    <rect x="307" y="162" width="6" height="29" fill="#FFFFFF" fillOpacity="0.2" stroke="#CBD5E1" strokeWidth="1" />
    <line x1="310" y1="160" x2="310" y2="218" stroke="#E2E8F0" strokeWidth="2.5" />
    <rect x="306" y="159" width="8" height="4" rx="1" fill="#FFFFFF" />

    {type === 'overhead_clear' && (
      <>
        <path d="M 110 102 Q 330 6 550 216" fill="none" stroke="#00D68F" strokeWidth="3.2" />
        <path d="M 110 102 Q 330 78 545 216" fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="6 4" />
        <text x="335" y="42" textAnchor="middle" fill="#00D68F" fontSize="11.5" fontWeight="700">标准高远球：高弧线直压对方底线</text>
        <text x="335" y="102" textAnchor="middle" fill="#60A5FA" fontSize="11">平高球：快速低平越顶突击</text>
      </>
    )}
    {type === 'smash_angle' && (
      <>
        <line x1="145" y1="88" x2="465" y2="216" stroke="#FF6B2C" strokeWidth="3.5" />
        <line x1="145" y1="88" x2="405" y2="216" stroke="#00D68F" strokeWidth="2.4" strokeDasharray="5 4" />
        <text x="395" y="138" fill="#FF8C5A" fontSize="11.5" fontWeight="700">重杀陡峭下压线路</text>
        <text x="275" y="152" fill="#00D68F" fontSize="11">点杀 / 劈杀落点更尖</text>
      </>
    )}
    {(type === 'serve_trajectory' || type === 'drop_net') && (
      <>
        <line x1="130" y1="174" x2="305" y2="174" stroke="#FF6B2C" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="132" y="167" fill="#FF8C5A" fontSize="10.5" fontWeight="700">1.15m 合法发球线</text>
        <path d="M 225 178 Q 310 144 392 216" fill="none" stroke="#00D68F" strokeWidth="3" />
        <path d="M 225 178 Q 380 48 536 216" fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeDasharray="5 4" />
        <text x="395" y="148" fill="#00D68F" fontSize="11" fontWeight="700">贴网小球 / 搓放</text>
        <text x="415" y="92" fill="#60A5FA" fontSize="11">反手偷后场</text>
      </>
    )}
    {(type === 'lift_defense' || type === 'drive_flat' || type === 'footwork_step') && (
      <>
        <line x1="175" y1="154" x2="495" y2="158" stroke="#00D68F" strokeWidth="3" />
        <path d="M 185 186 Q 272 146 342 216" fill="none" stroke="#FF6B2C" strokeWidth="2.4" strokeDasharray="5 4" />
        <path d="M 185 186 Q 375 20 548 216" fill="none" stroke="#60A5FA" strokeWidth="2.5" />
        <text x="390" y="144" fill="#00D68F" fontSize="11" fontWeight="700">贴网平抽挡</text>
        <text x="380" y="68" fill="#60A5FA" fontSize="11">接杀顶深后场</text>
      </>
    )}
  </svg>
);

export const InteractiveLessonStage: React.FC<{
  type: DiagramType;
  caption: string;
}> = ({ type, caption }) => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [showTrajectory, setShowTrajectory] = useState(false);

  const cues = STEP_CUES[type] || STEP_CUES.court_overview;
  const realIllust = REAL_ILLUSTRATIONS[type];

  useEffect(() => {
    setStep(0);
    setPlaying(true);
    setShowTrajectory(false);
  }, [type]);

  useEffect(() => {
    if (realIllust || !playing) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, slowMo ? 2600 : 1450);
    return () => clearInterval(interval);
  }, [realIllust, playing, slowMo]);

  // =================== MODE A: REAL TEXTBOOK ILLUSTRATION STAGE ===================
  if (realIllust) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
          {/* Header Badge + Optional Trajectory Switch */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-extrabold text-[#165DFF]">
              <Sparkles className="h-3.5 w-3.5" />
              {realIllust.badge}
            </span>
            {realIllust.hasCourtTrajectory && (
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
                <span>{showTrajectory ? '切回真人动作图' : '查看标准球路弧线'}</span>
              </button>
            )}
          </div>

          {/* Crisp Full-Width Real Coaching Illustration OR Side Trajectory */}
          {showTrajectory ? (
            <RealSideTrajectory type={type} />
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC]">
              <img
                src={realIllust.imgSrc}
                alt={realIllust.badge}
                className="w-full h-auto object-contain block"
              />
            </div>
          )}

          <p className="text-xs font-medium text-slate-600 leading-relaxed px-1">
            {realIllust.subtitle}
          </p>

          {/* 4 Aligned Crisp Visual Step Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {cues.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-left"
              >
                <div className="text-xs font-extrabold text-[#0B1736]">{c.shortTitle}</div>
                <div className="mt-0.5 text-[11px] text-slate-500 leading-snug">{c.tag}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Real-Hand Right vs Wrong Comparison Image for Grips */}
        {realIllust.compareImg && (
          <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1736]">
                正误手型实景对比（一眼告别「苍蝇拍」）
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">左对 · 右错</span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC]">
              <img
                src={realIllust.compareImg}
                alt="正手握拍正确与错误对比图"
                className="w-full h-auto object-contain block"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[11px] sm:text-xs font-bold">
              <div className="flex items-start gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200/80 px-3 py-2 text-[#065F46]">
                <CheckCircle2 className="h-4 w-4 text-[#047857] shrink-0 mt-0.5" />
                <span>{realIllust.leftCaption}</span>
              </div>
              <div className="flex items-start gap-1.5 rounded-xl bg-red-50 border border-red-200/80 px-3 py-2 text-red-700">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>{realIllust.rightCaption}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =================== MODE B: REAL 1:1 BWF TOP-DOWN ANIMATED COURT (Tactics / Six-Point / Rules) ===================
  const renderTopDownAnimatedCourt = () => {
    // 1. Six-Point Footwork & Multiball
    if (type === 'footwork_six_point' || type === 'drill_multiball') {
      const home = { x: 185, y: 170 };
      const coords = [home, { x: 278, y: 88 }, { x: 76, y: 248 }, home];
      const pos = coords[step];

      return (
        <RealTopCourt>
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
          <circle cx={home.x} cy={home.y} r="7" fill="#165DFF" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1={home.x} y1={home.y} x2={pos.x} y2={pos.y} stroke="#00D68F" strokeWidth="3.5" />
          <g transform={`translate(${pos.x}, ${pos.y})`} style={{ transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1)' }}>
            <circle r="20" fill="#00D68F" fillOpacity="0.25" />
            <circle r="12" fill="#FF6B2C" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">跑</text>
          </g>
          <g transform="translate(34, 6)">
            <rect width="315" height="24" rx="12" fill="#13234D" stroke="#165DFF" />
            <text x="12" y="16" fill="#00D68F" fontSize="11" fontWeight="800">{cues[step].shortTitle}</text>
            <text x="114" y="16" fill="#E2E8F0" fontSize="10.5">{cues[step].tag}</text>
          </g>
        </RealTopCourt>
      );
    }

    // 2. Doubles Attack / Defense Rotation
    if (type === 'doubles_attack' || type === 'doubles_defense') {
      const isAtk = type === 'doubles_attack';
      const p1Pos = isAtk
        ? [{ x: 248, y: 170 }, { x: 256, y: 170 }, { x: 252, y: 132 }, { x: 136, y: 205 }][step]
        : [{ x: 162, y: 114 }, { x: 158, y: 120 }, { x: 215, y: 118 }, { x: 252, y: 168 }][step];
      const p2Pos = isAtk
        ? [{ x: 124, y: 170 }, { x: 110, y: 170 }, { x: 116, y: 208 }, { x: 254, y: 142 }][step]
        : [{ x: 162, y: 226 }, { x: 158, y: 220 }, { x: 144, y: 214 }, { x: 122, y: 170 }][step];

      return (
        <RealTopCourt>
          <circle cx="458" cy="116" r="11" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="458" cy="224" r="11" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="434" y="156" width="54" height="28" rx="6" fill="#FF6B2C" fillOpacity="0.3" stroke="#FF6B2C" strokeDasharray="3 3" />
          <text x="461" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">结合部</text>
          <line x1={p1Pos.x} y1={p1Pos.y} x2={p2Pos.x} y2={p2Pos.y} stroke="#00D68F" strokeWidth="2.5" strokeDasharray="5 4" />
          <line x1={p2Pos.x} y1={p2Pos.y} x2={step === 2 ? 352 : 458} y2={170} stroke="#FF6B2C" strokeWidth="2.6" strokeDasharray="6 4" />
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

    // 3. Court Overview & Singles Tactics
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
    <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs space-y-3">
      {renderTopDownAnimatedCourt()}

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

/** Course Catalog Thumbnail: Real Illustrated Image for Action/Grip Lessons + Real BWF Court for Tactical Lessons */
export const LessonThumbSvg: React.FC<{ type: DiagramType }> = ({ type }) => {
  const realIllust = REAL_ILLUSTRATIONS[type];
  if (realIllust) {
    return (
      <img
        src={realIllust.imgSrc}
        alt={realIllust.badge}
        loading="lazy"
        className="w-full h-full object-cover rounded-lg bg-[#F8FAFC]"
      />
    );
  }

  return (
    <svg viewBox="0 0 120 68" className="w-full h-full rounded-lg bg-[#0A192F]">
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
    </svg>
  );
};
