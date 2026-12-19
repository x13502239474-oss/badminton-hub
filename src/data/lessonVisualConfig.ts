import type { DiagramType } from '../types/domain';

export interface StepCue {
  shortTitle: string;
  tag: string;
}

export interface PhotoLessonSpec {
  imgSrc: string;
  badge: string;
  subtitle: string;
  /** True for single-subject vertical/square cropped cards so we constrain height nicely */
  compact?: boolean;
  compareImg?: string;
  leftCaption?: string;
  rightCaption?: string;
  sideArcType?: 'clear' | 'smash' | 'drop' | 'serve_fh' | 'serve_bh' | 'net' | 'drive' | 'defense';
  cues: StepCue[];
}

export type SideInfographicKind =
  | 'sport_intro'
  | 'scoring_21'
  | 'serve_rules_115'
  | 'flat_clear_arc'
  | 'standing_smash_angle'
  | 'lift_forehand'
  | 'lift_backhand'
  | 'net_tumble_physics';

export interface SideInfographicSpec {
  kind: SideInfographicKind;
  badge: string;
  subtitle: string;
  cues: StepCue[];
}

export interface CourtMarker {
  x: number;
  y: number;
  label: string;
  color: string;
  textColor?: string;
}

export interface CourtArrow {
  from: [number, number];
  to: [number, number];
  color: string;
  dashed?: boolean;
  label?: string;
}

export interface CourtZone {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label?: string;
}

export interface CourtStepFrame {
  cue: StepCue;
  players: CourtMarker[];
  opponents?: CourtMarker[];
  arrows?: CourtArrow[];
  zones?: CourtZone[];
  shuttle?: [number, number];
  highlightMode?: 'none' | 'singles' | 'doubles_serve';
  showDimensions?: boolean;
}

export interface CourtPlaySpec {
  badge: string;
  subtitle: string;
  frames: [CourtStepFrame, CourtStepFrame, CourtStepFrame, CourtStepFrame];
}

/**
 * 1) 21 套一对一专属高清教材图解映射（每项技术动作严格绑定独立画面，彻底杜绝混用/错图）
 */
export const LESSON_PHOTO_MAP: Record<string, PhotoLessonSpec> = {
  'les-beg-06': {
    imgSrc: './images/lessons/racket-anatomy.jpg',
    badge: '专属图解 · 球拍结构与八棱手柄解剖',
    subtitle: '绿框为最佳击球「甜区」；右下角展示八棱手柄的宽面（反手拇指区）与窄面斜棱（正手虎口区）',
    cues: [
      { shortTitle: '① 拍头甜区', tag: '中心偏上 2cm 弹性最佳不震手' },
      { shortTitle: '② 三通 T 头', tag: '决定拍面抗扭与回球指向精度' },
      { shortTitle: '③ 中杆硬度', tag: '新手选适中偏软更易借力出球' },
      { shortTitle: '④ 八棱手柄', tag: '宽面配反手 · 窄斜棱配正手' },
    ],
  },
  'les-beg-07': {
    imgSrc: './images/lessons/grip-forehand.jpg',
    badge: '真实手部特写 · 正手握手式握拍',
    subtitle: '像握手一样自然贴合手柄：绿色 V 字虎口对准窄面斜棱，立拍看窄边，食指略上移呈扣扳机状',
    compareImg: './images/lessons/grip-compare.jpg',
    leftCaption: '✓ 正确：握手式立拍（掌心留空，小臂可自由内旋）',
    rightCaption: '✗ 错误：苍蝇拍平握（拳头死攥，拍面朝正前无法发力）',
    cues: [
      { shortTitle: '① 拍框立直', tag: '眼睛正视拍框仅看到窄边' },
      { shortTitle: '② 虎口对斜棱', tag: '绿色 V 字槽对齐窄面斜棱' },
      { shortTitle: '③ 食指扣扳机', tag: '食指第二指节略上移掌心留空' },
      { shortTitle: '④ 触球瞬抓', tag: '引拍松握 · 击球刹那后三指骤紧' },
    ],
  },
  'les-beg-08': {
    imgSrc: './images/lessons/grip-backhand.jpg',
    badge: '真实手部特写 · 反手拇指顶宽面',
    subtitle: '在正手基础上向外微捻手柄约 30°，大拇指指腹平贴宽面作为前顶支点，掌心保留回扣空间',
    compareImg: './images/lessons/grip-compare.jpg',
    leftCaption: '✓ 正确：拇指平贴宽面、掌心留空、外旋顺畅',
    rightCaption: '✗ 错误：拇指竖顶窄边或拳握死攥导致手腕僵硬',
    cues: [
      { shortTitle: '① 手指微捻', tag: '正手向外轻捻手柄约 30°' },
      { shortTitle: '② 拇指顶宽面', tag: '第一指节平贴拍柄宽面支点' },
      { shortTitle: '③ 四指轻扣', tag: '掌心留空隙便于发力回扣' },
      { shortTitle: '④ 外旋顶推', tag: '大拇指前顶配合小臂外旋爆发' },
    ],
  },
  'les-beg-09': {
    imgSrc: './images/lessons/ready-stance-alt.jpg',
    badge: '专属动作图 · 标准高举拍准备姿势',
    subtitle: '双脚宽于肩、屈膝微蹲、球拍始终高举在胸前（拍头高于手腕），随时迎击来球绝不垂拍',
    compact: true,
    cues: [
      { shortTitle: '① 宽站距', tag: '双脚略宽于肩 · 脚尖微朝前' },
      { shortTitle: '② 屈膝含胸', tag: '微弯膝盖脊柱直立不弯腰' },
      { shortTitle: '③ 胸前高举拍', tag: '拍头高于手腕省去抬拍延迟' },
      { shortTitle: '④ 盯对手拍面', tag: '判断出球瞬间提前 0.2s 启动' },
    ],
  },
  'les-beg-10': {
    imgSrc: './images/lessons/ready-stance.jpg',
    badge: '专属动作图 · 低重心控制与前脚掌蓄力',
    subtitle: '脚跟微离地约 1cm，将体重均匀压在前脚掌（绿色弹性箭头），重心平稳下沉、启动瞬间爆发',
    cues: [
      { shortTitle: '① 重心压前掌', tag: '脚跟微离地保持弹簧弹性' },
      { shortTitle: '② 屈髋沉膝', tag: '降低重心防止接球时直立后仰' },
      { shortTitle: '③ 头部稳水平', tag: '移动中头不上下剧烈颠簸' },
      { shortTitle: '④ 制动稳核心', tag: '急停刹那收紧核心防前冲丢位' },
    ],
  },
  'les-beg-11': {
    imgSrc: './images/lessons/forehand-serve.jpg',
    badge: '3 帧连拍示范 · 正手发高远球（单打必备）',
    subtitle: '① 侧身站位左脚在前 → ② 自然松手低于 1.15m 橙线内旋击球托 → ③ 随挥至左肩上方送出高深弧线',
    sideArcType: 'serve_fh',
    cues: [
      { shortTitle: '① 侧身引拍', tag: '左脚在前 · 左手捏球毛自然前伸' },
      { shortTitle: '② 低于1.15m', tag: '松手垂直落球严守腰下规则线' },
      { shortTitle: '③ 转髋内旋', tag: '右脚蹬转带动小臂内旋击球托' },
      { shortTitle: '④ 随挥左肩', tag: '完整送球直压对方单打底线' },
    ],
  },
  'les-beg-12': {
    imgSrc: './images/lessons/backhand-serve.jpg',
    badge: '专属动作图 · 反手发小球（双打/现代单打主流）',
    subtitle: '右脚在前、大拇指顶宽面、手腕锁稳，在橙色 1.15m 虚线下方短促平稳前推，擦网落入 1/5 号位',
    compact: true,
    sideArcType: 'serve_bh',
    cues: [
      { shortTitle: '① 抬肘离躯干', tag: '反手握拍持球手轻捏羽毛顶端' },
      { shortTitle: '② 低于1.15m', tag: '球托高度严格低于橙色虚线' },
      { shortTitle: '③ 锁腕轻推', tag: '不乱甩手腕靠小臂稳定前送' },
      { shortTitle: '④ 发完即举拍', tag: '立刻封堵对方抢推第三拍' },
    ],
  },
  'les-str-01': {
    imgSrc: './images/lessons/overhead-clear.jpg',
    badge: '4 帧连拍示范 · 正手高远球完整发力链',
    subtitle: '从左到右：① 侧身架拍 → ② 转髋展胸倒拍蓄力 → ③ 右前上方最高点伸臂内旋鞭打 → ④ 左下随挥收拍',
    sideArcType: 'clear',
    cues: [
      { shortTitle: '① 侧身架拍', tag: '左肩对网 · 持拍肘与肩同高' },
      { shortTitle: '② 转体倒拍', tag: '右脚蹬地转髋 · 拍头顺势下垂' },
      { shortTitle: '③ 最高点内旋', tag: '顶肘伸直手臂 · 小臂极速内旋' },
      { shortTitle: '④ 随挥回中', tag: '顺势收拍至左下 · 右脚迈前' },
    ],
  },
  'les-str-02': {
    imgSrc: './images/lessons/backhand-clear.jpg',
    badge: '3 帧连拍示范 · 反手高远球背身鞭打',
    subtitle: '① 右脚交叉到位背对球网亮肘 → ② 小臂骤然外旋 + 大拇指顶宽面瞬间制动 → ③ 转身还原快速回中',
    sideArcType: 'clear',
    cues: [
      { shortTitle: '① 背网亮肘', tag: '右脚最后一步到位背对球网' },
      { shortTitle: '② 抬肘蓄力', tag: '大臂先行抬高形成鞭打杠杆' },
      { shortTitle: '③ 外旋骤停', tag: '拇指顶推 + 外旋击球即刻制动' },
      { shortTitle: '④ 借力回中', tag: '顺势转身回到动态中场基准' },
    ],
  },
  'les-str-04': {
    imgSrc: './images/lessons/drop-shot.jpg',
    badge: '3 帧连拍示范 · 后场高点吊球（高吊杀同源）',
    subtitle: '① 与高远球完全一致的侧身架拍（制造隐蔽性）→ ② 高点轻快斜切收力 → ③ 球紧贴网带下坠前发球线',
    sideArcType: 'drop',
    cues: [
      { shortTitle: '① 同源架拍', tag: '前半程动作与高远球完全相同' },
      { shortTitle: '② 高点迎前', tag: '击球点略靠前确保过网即坠' },
      { shortTitle: '③ 斜切减速', tag: '最后瞬间收力轻切球托控速' },
      { shortTitle: '④ 贴网下坠', tag: '迫使对手长距离奔袭低点挑球' },
    ],
  },
  'les-str-06': {
    imgSrc: './images/lessons/point-smash.jpg',
    badge: '专属动作图 · 原地高点快节奏点杀',
    subtitle: '不大幅后仰引拍，抢在最高点靠小臂短促内旋与后三指爆发点抓，出手极快且绝不丢自身重心',
    compact: true,
    sideArcType: 'smash',
    cues: [
      { shortTitle: '① 紧凑架拍', tag: '缩小引拍幅度抢出最快出手速度' },
      { shortTitle: '② 瞬时点抓', tag: '后三指骤然抓紧手柄闪动下压' },
      { shortTitle: '③ 落点尖锐', tag: '优先点杀空档边线与对手追身' },
      { shortTitle: '④ 零延迟跟进', tag: '落地不失衡随时上网扑下一拍' },
    ],
  },
  'les-str-09': {
    imgSrc: './images/lessons/net-drop.jpg',
    badge: '专属手部特写 · 网前高点轻托放网',
    subtitle: '提前伸臂抢占网带上沿高点，手指充分放松轻托卸力，让球划出极低短弧紧贴网顶落向对方前场',
    compact: true,
    sideArcType: 'net',
    cues: [
      { shortTitle: '① 伸臂抢高', tag: '击球点越接近网顶过网越稳' },
      { shortTitle: '② 松指卸力', tag: '手指微松缓冲来球冲力防弹高' },
      { shortTitle: '③ 轻托微送', tag: '仅靠前臂微推控制极低过网弧' },
      { shortTitle: '④ 举拍盯网', tag: '放完不退底线准备扑杀半高挑' },
    ],
  },
  'les-str-10': {
    imgSrc: './images/lessons/net-spin.jpg',
    badge: '专属手部特写 · 网前斜切翻滚搓球',
    subtitle: '拍面与球托底部呈约 35° 斜切（橙色切削路径），制造强烈前旋（绿色翻滚箭头），让对手极难回放',
    compact: true,
    sideArcType: 'net',
    cues: [
      { shortTitle: '① 高点迎球', tag: '拍面提前伸至网带上方等球' },
      { shortTitle: '② 35° 斜切', tag: '水平切削球托底部而非硬撞' },
      { shortTitle: '③ 制造翻滚', tag: '旋转让球过网后急速贴网下坠' },
      { shortTitle: '④ 逼出高球', tag: '迫使对手无奈起高送杀球机会' },
    ],
  },
  'les-str-11': {
    imgSrc: './images/lessons/net-hook.jpg',
    badge: '专属手部特写 · 网前转腕勾对角',
    subtitle: '先摆出放直线架势迷惑对手，触球刹那小臂转腕（橙色弧箭）切击球托侧面，轻巧斜送对角网前空档',
    compact: true,
    sideArcType: 'net',
    cues: [
      { shortTitle: '① 直线假势', tag: '前期伸拍与放直线保持一致' },
      { shortTitle: '② 抢高点勾', tag: '球过低时不强勾防止下网送分' },
      { shortTitle: '③ 转腕切侧', tag: '轻切球托侧面送向对角网前角' },
      { shortTitle: '④ 防对角反勾', tag: '勾完立刻微移补防另一侧空档' },
    ],
  },
  'les-str-12': {
    imgSrc: './images/lessons/net-push.jpg',
    badge: '专属动作图 · 网前高点爆发推后场',
    subtitle: '弓箭步上网抢在网顶高度，靠大拇指与手指短促爆发（绿色平快箭头）直接平推越顶压制对方两底角',
    compact: true,
    sideArcType: 'drive',
    cues: [
      { shortTitle: '① 弓步抢网', tag: '抢到与网带齐平高点才具备推球条件' },
      { shortTitle: '② 手指闪推', tag: '不抡大臂 · 靠拇指食指骤然发力' },
      { shortTitle: '③ 刚过对手顶', tag: '弧线低平越头顶直压后发球线' },
      { shortTitle: '④ 撕裂前后距', tag: '专治对手死蹲网前扑球的绝招' },
    ],
  },
  'les-str-13': {
    imgSrc: './images/lessons/flat-drive.jpg',
    badge: '专属动作图 · 中场贴网高速平抽挡',
    subtitle: '半蹲降低重心、高举球拍在胸前 30cm 处极短引拍，靠小臂旋转与手指爆发贴网水平快抽压迫对手',
    compact: true,
    sideArcType: 'drive',
    cues: [
      { shortTitle: '① 半蹲高举', tag: '拍头绝不低于胸口省出反应时间' },
      { shortTitle: '② 身前早截', tag: '迎在身前 30cm 击球不缩手' },
      { shortTitle: '③ 贴网平飞', tag: '紧擦网顶压对手胸肩难以借力' },
      { shortTitle: '④ 零停顿连抽', tag: '打完即刻回位准备下一拍快抽' },
    ],
  },
  'les-str-14': {
    imgSrc: './images/lessons/smash-defense.jpg',
    badge: '专属动作图 · 低重心反手迎前接杀球',
    subtitle: '宽站距下沉重心、提前转反手握拍护住胸腹追身区，迎在身前轻挡卸力落近网或外旋借力顶深底线',
    compact: true,
    sideArcType: 'defense',
    cues: [
      { shortTitle: '① 宽距低重心', tag: '视线压低到与来球接近水平' },
      { shortTitle: '② 反手护中路', tag: '提前将拍面迎在胸腹正前方' },
      { shortTitle: '③ 卸力挡近网', tag: '轻触缓冲让重杀过网即落' },
      { shortTitle: '④ 外旋顶底线', tag: '借杀球来力高深挑回对方底角' },
    ],
  },
  'les-str-15': {
    imgSrc: './images/lessons/grip-switch.jpg',
    badge: '专属对照图 · 正手 ↔ 反手手指快速捻动转换',
    subtitle: '球拍从不离手，仅凭大拇指、食指与中指在 0.1 秒内轻捻八棱拍柄完成正反手无缝切换，全程掌心留空',
    cues: [
      { shortTitle: '① 掌心留空', tag: '握死拍柄永远转不动八棱手柄' },
      { shortTitle: '② 拇指顺推', tag: '正转反：大拇指前推顶住宽面' },
      { shortTitle: '③ 食指回拨', tag: '反转正：食指轻拨恢复 V 字虎口' },
      { shortTitle: '④ 盲操练肌肉', tag: '每天不看拍柄连续捻动 100 次' },
    ],
  },
  'les-ftw-01': {
    imgSrc: './images/lessons/split-step.jpg',
    badge: '专属动作图 · 对手触球瞬间的分腿启动步',
    subtitle: '在对手拍面即将击球的 0.1 秒前双脚微跳分腿落地（绿色弹簧蓄力），落地刹那借地板反作用力向来球爆发蹬出',
    compact: true,
    cues: [
      { shortTitle: '① 盯对手触球', tag: '对手击球刹那刚好完成双脚落地' },
      { shortTitle: '② 宽距微跳', tag: '起跳高度仅 3–5cm 切忌跳太高' },
      { shortTitle: '③ 落前脚掌', tag: '屈膝蓄满弹性势能随时定向蹬出' },
      { shortTitle: '④ 异侧脚先蹬', tag: '向右移动左脚先发力蹬地推送' },
    ],
  },
  'les-ftw-03': {
    imgSrc: './images/lessons/chasse-step.jpg',
    badge: '2 帧连拍示范 · 水平低重心并步快速滑移',
    subtitle: '后脚迅速向前脚内侧靠拢「并步」的同时重心紧贴水平虚线平稳平移（头不上下晃），瞬间衔接大步到位',
    cues: [
      { shortTitle: '① 头部走直线', tag: '沿水平虚线平稳滑移不上下颠' },
      { shortTitle: '② 后脚迅靠拢', tag: '后脚快蹬靠近前脚完成二次蓄力' },
      { shortTitle: '③ 步频快且稳', tag: '中短距离移动最稳最省力的步法' },
      { shortTitle: '④ 无缝接跨步', tag: '并步末端直接接弓箭步或蹬转' },
    ],
  },
  'les-ftw-05': {
    imgSrc: './images/lessons/footwork-scissors.jpg',
    badge: '3 帧连拍示范 · 后场空中剪刀蹬转步',
    subtitle: '① 侧身退至后场右脚蹬地 → ② 空中双腿如剪刀前后交换同时最高点挥拍 → ③ 左脚先落、右脚顺势前迈回中',
    cues: [
      { shortTitle: '① 右脚蓄力蹬', tag: '退到球后侧身，重心压实右脚' },
      { shortTitle: '② 空中剪刀换', tag: '腾空瞬间左脚后摆、右脚前收' },
      { shortTitle: '③ 空中鞭打', tag: '借转体合力在最高点完成击球' },
      { shortTitle: '④ 顺势回中', tag: '左脚先缓冲落地、右脚直接跨回' },
    ],
  },
  'les-ftw-06': {
    imgSrc: './images/lessons/lunge-only.jpg',
    badge: '专属护膝示范 · 标准上网制动弓箭步',
    subtitle: '持拍侧右脚大步跨出，脚跟先着地平稳过渡全脚掌，膝盖严格对齐绿色垂线绝不超过脚尖，上身挺直护膝防伤',
    compact: true,
    cues: [
      { shortTitle: '① 必出持拍腿', tag: '右手持拍上网最后一步必出右脚' },
      { shortTitle: '② 脚跟先落地', tag: '脚跟滚至全脚掌缓冲急停冲击' },
      { shortTitle: '③ 膝不过脚尖', tag: '对齐绿色参考线且与脚尖同向' },
      { shortTitle: '④ 后脚拖稳蹬回', tag: '左脚内侧轻拖平衡 · 击完蹬回' },
    ],
  },
  'les-adv-01': {
    imgSrc: './images/lessons/smash-jump.jpg',
    badge: '3 帧连拍示范 · 腾空反弓双脚跳杀',
    subtitle: '① 双脚平行微蹲爆发蹬起 → ② 空中挺胸收腹形成满弓，在最高点陡峭下压砸击 → ③ 前脚掌弹性缓冲落地跟进',
    sideArcType: 'smash',
    cues: [
      { shortTitle: '① 双脚爆发跳', tag: '退至球后方半步双腿蹬地起跳' },
      { shortTitle: '② 空中满反弓', tag: '空中挺髋展腹小腿自然微屈' },
      { shortTitle: '③ 陡峭砸地板', tag: '比原地杀球高 30cm 线路极尖' },
      { shortTitle: '④ 落地即跟进', tag: '前脚掌缓冲落地顺势扑向网前' },
    ],
  },
  'les-adv-02': {
    imgSrc: './images/lessons/slice-smash.jpg',
    badge: '专属动作图 · 高点斜线切削劈杀',
    subtitle: '高举拍与直线重杀完全同源，触球瞬间拍面斜切球托外侧（绿色弧箭），打出大角度贴网快坠斜线撕开防线',
    compact: true,
    sideArcType: 'smash',
    cues: [
      { shortTitle: '① 重杀假架拍', tag: '前期动作与重杀 100% 一致迷惑对手' },
      { shortTitle: '② 高点包切', tag: '拍面与球托外侧形成斜切角度' },
      { shortTitle: '③ 大角度落线', tag: '直指单打大对角边线中前场空档' },
      { shortTitle: '④ 省力高威胁', tag: '仅需 7 成力却比盲目重杀更难防' },
    ],
  },
  'les-adv-05': {
    imgSrc: './images/lessons/defense-counter.jpg',
    badge: '专属动作图 · 被动重压下的反抽解围反击',
    subtitle: '面对追身或大角度重压，低重心强稳核心、短促爆发平抽对手身前或空档，瞬间把被动挨打扭转为平抽对攻',
    compact: true,
    sideArcType: 'defense',
    cues: [
      { shortTitle: '① 稳核不失衡', tag: '被动时刻先扎稳马步防摔倒丢位' },
      { shortTitle: '② 迎前抢早点', tag: '绝不等球掉过腰线才捞半高球' },
      { shortTitle: '③ 借力平抽反击', tag: '利用来球速度短促发力抽过网顶' },
      { shortTitle: '④ 分对角喘息', tag: '无把握抽时果断挑高争取回中时间' },
    ],
  },
};

/**
 * 2) 8 套专属侧视球路/规则/物理机制精讲图（每课独立绘制，绝不重复）
 */
export const LESSON_SIDE_VISUALS: Record<string, SideInfographicSpec> = {
  'les-beg-01': {
    kind: 'sport_intro',
    badge: '入门图解 · 羽毛球运动核心参数一览',
    subtitle: '世界球速最快的隔网持拍运动：16 片天然鹅/鸭毛构成高阻速降球体，球网中央高 1.524m，含五大正式竞赛单项',
    cues: [
      { shortTitle: '① 最快球速', tag: '职业重杀初速突破 493 km/h' },
      { shortTitle: '② 16片羽球', tag: '重 4.74–5.50g · 软木球托定心' },
      { shortTitle: '③ 球网高度', tag: '中央 1.524m · 两侧网柱 1.55m' },
      { shortTitle: '④ 五大单项', tag: '男单/女单/男双/女双/混双' },
    ],
  },
  'les-beg-04': {
    kind: 'scoring_21',
    badge: '规则图解 · 21 分每球得分制与 20 平加分流程',
    subtitle: '三局两胜、每球得分；11 分享 60 秒间歇，20-20 须净胜 2 分，29-29 先到 30 分直接锁定胜局',
    cues: [
      { shortTitle: '① 21分三局两胜', tag: '无论发球方还是接发方赢球均得 1 分' },
      { shortTitle: '② 11分间歇', tag: '领先方到 11 分享 60 秒指导与补水' },
      { shortTitle: '③ 20平需赢2分', tag: '例如 22-20 或 25-23 才算赢下该局' },
      { shortTitle: '④ 29平30封顶', tag: '双方战至 29 平后谁先拿第 30 分获胜' },
    ],
  },
  'les-beg-05': {
    kind: 'serve_rules_115',
    badge: '规则图解 · BWF 1.15m 合法发球线与常见违例',
    subtitle: '发球击球刹那整颗羽球必须低于地面 1.15m 规则红线，双脚不得踩线或离地，球拍须一次连续向前挥动',
    cues: [
      { shortTitle: '① ≤1.15m 高度', tag: '击球瞬间球托必须低于 1.15m 线' },
      { shortTitle: '② 先击球托', tag: '拍面必须先接触软木底部而非羽毛' },
      { shortTitle: '③ 双脚不离地', tag: '发球完成前双脚部分保持着地不踩线' },
      { shortTitle: '④ 禁假动作停顿', tag: '向前挥拍必须连续一次完成不得停顿' },
    ],
  },
  'les-str-03': {
    kind: 'flat_clear_arc',
    badge: '侧视球路对比 · 平高球 vs 标准高远球弧线',
    subtitle: '平高球（橙色低平快弧）刚过对手伸拍拦截高度便极速压向底线，比标准高远球快 0.4 秒，专打进攻型突击',
    cues: [
      { shortTitle: '① 击球点略靠前', tag: '比高远球更靠前 10cm 压低出球仰角' },
      { shortTitle: '② 越顶刚好不可截', tag: '弧顶控制在对手跳起拦截高度之上 30cm' },
      { shortTitle: '③ 压缩对手时间', tag: '让对手来不及侧身架拍就被迫后仰被动' },
      { shortTitle: '④ 落点压底线内', tag: '发力更干脆短促防止用力过猛出底线' },
    ],
  },
  'les-str-05': {
    kind: 'standing_smash_angle',
    badge: '侧视力学图 · 原地杀球陡峭下压角度与击球点',
    subtitle: '把击球点前移至右前上方 25cm（绿点）可打出 32° 陡峭下压砸地板路线；若等球落到脑后（红点）必打飘或下网',
    cues: [
      { shortTitle: '① 退至球后半步', tag: '先跑到位把球让在身前才压得下去' },
      { shortTitle: '② 25cm 黄金前点', tag: '比高远球更靠前创造陡峭下压倾角' },
      { shortTitle: '③ 8成力控落点', tag: '盲目 100% 抡臂极易下网且伤肩' },
      { shortTitle: '④ 紧盯中后场边线', tag: '直压边线与追身比纯追求响声更致命' },
    ],
  },
  'les-str-07': {
    kind: 'lift_forehand',
    badge: '侧视球路图 · 正手网前挑球高深解围弧线',
    subtitle: '右手上网弓箭步迎前，在身前低中点借正手小臂内旋与食指引导，送出高深弧线直落对方双打后发球线至底线区',
    cues: [
      { shortTitle: '① 弓箭步稳制动', tag: '先停稳重心再挥拍避免边冲边挑出界' },
      { shortTitle: '② 身前早迎球', tag: '拍面主动前伸抢在球落到膝盖前击出' },
      { shortTitle: '③ 小臂闪动顶深', tag: '靠前臂内旋爆发而非直臂大抡肩' },
      { shortTitle: '④ 挑完立刻退防', tag: '挑高后迅速退回中后场准备接杀' },
    ],
  },
  'les-str-08': {
    kind: 'lift_backhand',
    badge: '侧视球路图 · 反手网前拇指顶挑底线弧线',
    subtitle: '左前场反手上网，以大拇指平贴宽面为支点、配合小臂短促外旋发力，将贴网小球高深顶回对方后场底线',
    cues: [
      { shortTitle: '① 提前转反手', tag: '上网途中手指即完成拇指顶宽面转换' },
      { shortTitle: '② 拍头微垂蓄力', tag: '手腕略展留出外旋爆发的加速行程' },
      { shortTitle: '③ 拇指顶推制动', tag: '触球刹那拇指爆发前顶后即刻收力' },
      { shortTitle: '④ 追求底线深度', tag: '半场挑球等于送分，宁深勿浅压底线' },
    ],
  },
  'les-adv-03': {
    kind: 'net_tumble_physics',
    badge: '物理机制图 · 极限贴网滚网球切削角度',
    subtitle: '拍面在网带上沿仅高 2cm 处以 35° 斜切球托底缘，羽球翻滚擦过白色网带后几乎垂直坠落对方前场 0.4m 内',
    cues: [
      { shortTitle: '① 抢占极致高点', tag: '击球点必须接近或略高于 1.524m 网顶' },
      { shortTitle: '② 35° 薄切球托', tag: '几乎零前推力，全部能量转化为旋转' },
      { shortTitle: '③ 擦带垂直下坠', tag: '旋转抵消前冲惯性，过网即贴网坠落' },
      { shortTitle: '④ 预判抢扑挑球', tag: '对手几乎只能低点挑高，准备后场杀球' },
    ],
  },
};

/**
 * 3) 52 节场地步法/规则/单双打战术/专项训练的「一课一战术剧本」1:1 BWF 真实场地动画
 * 坐标系严格对齐 RealTopCourt (620×330):
 * 球场外框 x: 55..565 (13.40m), y: 54..286 (6.10m)
 * 单打边线 y: 71.5 & 268.5 | 后发球线 x: 84 & 536 | 前发球线 x: 235 & 385 | 球网 x: 310 | 中线 y: 170
 */
const P = (x: number, y: number, label = '我', color = '#165DFF', textColor = '#FFFFFF'): CourtMarker => ({
  x,
  y,
  label,
  color,
  textColor,
});
const O = (x: number, y: number, label = '敌'): CourtMarker => ({
  x,
  y,
  label,
  color: '#334155',
  textColor: '#E2E8F0',
});
const P2 = (x: number, y: number, label = '乙'): CourtMarker => ({
  x,
  y,
  label,
  color: '#00D68F',
  textColor: '#0B1736',
});

export const LESSON_COURT_PLAYS: Record<string, CourtPlaySpec> = {
  // === 入门场地与基础对打 (4课) ===
  'les-beg-02': {
    badge: '1:1 BWF 场地解剖 · 逐条认清界线与发球区',
    subtitle: '严格按 13.40m × 6.10m 等比绘制：点击下方 4 步逐一高亮单打界线、双打发球区、前发球线与回中基准',
    frames: [
      {
        cue: { shortTitle: '① 标准总尺寸', tag: '全长 13.40m × 双打总宽 6.10m' },
        players: [P(185, 170, '中')],
        showDimensions: true,
      },
      {
        cue: { shortTitle: '② 单打区「细长」', tag: '内边线 (5.18m) + 最外侧底线' },
        players: [P(185, 170, '单')],
        highlightMode: 'singles',
        showDimensions: true,
      },
      {
        cue: { shortTitle: '③ 双打发球「短胖」', tag: '外边线 (6.10m) + 内后发球线 (少0.76m)' },
        players: [P(215, 225, '发')],
        highlightMode: 'doubles_serve',
        showDimensions: true,
        arrows: [{ from: [215, 225], to: [430, 112], color: '#00D68F', dashed: true, label: '斜发对角' }],
      },
      {
        cue: { shortTitle: '④ 前发球线 1.98m', tag: '发球必须越过此线否则算短球违例' },
        players: [P(235, 170, 'T')],
        zones: [
          { x: 235, y: 54, w: 75, h: 232, color: '#FF6B2C', label: '发球禁区' },
          { x: 310, y: 54, w: 75, h: 232, color: '#FF6B2C', label: '发球禁区' },
        ],
      },
    ],
  },
  'les-beg-03': {
    badge: '1:1 BWF 规则对照 · 单打 vs 双打有效界线',
    subtitle: '口诀「单打细长、双打宽胖；双打仅发球看内后线，接发一过全场全用」',
    frames: [
      {
        cue: { shortTitle: '① 单打有效区', tag: '全程使用内边线 + 最外底线' },
        players: [P(185, 170, '甲')],
        opponents: [O(440, 170, '乙')],
        highlightMode: 'singles',
      },
      {
        cue: { shortTitle: '② 双打发球区', tag: '仅发球这一拍不得超过内后发球线' },
        players: [P(225, 220, '发'), P2(125, 170, '伴')],
        opponents: [O(400, 115, '接'), O(495, 210, '伴')],
        highlightMode: 'doubles_serve',
        arrows: [{ from: [225, 220], to: [405, 120], color: '#00D68F', dashed: true }],
      },
      {
        cue: { shortTitle: '③ 双打相持全场', tag: '接发球起外边线 + 最外底线全部有效' },
        players: [P(245, 170, '前'), P2(115, 170, '后')],
        opponents: [O(455, 110, '左'), O(455, 230, '右')],
        zones: [{ x: 55, y: 54, w: 510, h: 232, color: '#00D68F', label: '双打相持全区有效' }],
      },
      {
        cue: { shortTitle: '④ 偶右奇左站位', tag: '发球方 0/2/4 偶分站右区，1/3/5 奇分站左区' },
        players: [P(205, 228, '偶')],
        opponents: [O(420, 112, '接')],
        showDimensions: true,
        arrows: [{ from: [205, 228], to: [420, 112], color: '#FF6B2C', dashed: true, label: '偶分斜线' }],
      },
    ],
  },
  'les-beg-13': {
    badge: '1:1 BWF 接发站位 · 抢占黄金接发点',
    subtitle: '单打站前发球线后约 1.2m 兼顾前后；双打紧贴前发球线高举拍压迫对手发球质量',
    frames: [
      {
        cue: { shortTitle: '① 单打接发站位', tag: '前发球线后 1.2m 偏中线防直线偷后' },
        players: [P(175, 212, '接')],
        opponents: [O(415, 120, '发')],
        zones: [{ x: 155, y: 185, w: 45, h: 55, color: '#165DFF', label: '单打接发区' }],
      },
      {
        cue: { shortTitle: '② 双打压线站位', tag: '左脚贴前发球线高举拍施压对手' },
        players: [P(222, 205, '接'), P2(125, 150, '伴')],
        opponents: [O(398, 130, '发'), O(495, 185, '伴')],
        arrows: [{ from: [222, 205], to: [320, 190], color: '#00D68F', dashed: true, label: '抢扑威胁' }],
      },
      {
        cue: { shortTitle: '③ 接发回直线网前', tag: '遇到贴网小球稳健搓放回网前' },
        players: [P(268, 205, '接')],
        opponents: [O(398, 130, '发')],
        arrows: [{ from: [268, 205], to: [350, 215], color: '#00D68F', label: '放网前' }],
        shuttle: [350, 215],
      },
      {
        cue: { shortTitle: '④ 接发平推两腰', tag: '来球偏高果断平推对手身后空档' },
        players: [P(262, 195, '接')],
        opponents: [O(398, 130, '发'), O(495, 185, '伴')],
        arrows: [{ from: [262, 195], to: [515, 255], color: '#FF6B2C', label: '推底角' }],
        shuttle: [515, 255],
      },
    ],
  },
  'les-beg-14': {
    badge: '1:1 BWF 对打循环 · 新手半场稳定 10 拍对拉',
    subtitle: '先从「半场直线高远 + 网前柔和过渡」起步，养成「击球 → 回中 → 启动」的稳定节奏循环',
    frames: [
      {
        cue: { shortTitle: '① 半场高远开拉', tag: '只打半边场地减少跑动先磨手感' },
        players: [P(110, 220, '我')],
        opponents: [O(505, 220, '友')],
        zones: [{ x: 55, y: 170, w: 510, h: 98.5, color: '#00D68F', label: '半场对拉区' }],
        arrows: [{ from: [110, 220], to: [505, 220], color: '#00D68F', label: '稳拉高远' }],
      },
      {
        cue: { shortTitle: '② 打完立刻回中', tag: '绝不站在底线看球，退一步回到中场' },
        players: [P(190, 215, '我')],
        opponents: [O(505, 220, '友')],
        arrows: [{ from: [110, 220], to: [190, 215], color: '#60A5FA', dashed: true, label: '回中举拍' }],
      },
      {
        cue: { shortTitle: '③ 识别短球上网', tag: '球友回球偏短，两步上网轻放/轻挑' },
        players: [P(268, 222, '我')],
        opponents: [O(460, 215, '友')],
        arrows: [{ from: [190, 215], to: [268, 222], color: '#FF6B2C', dashed: true }, { from: [268, 222], to: [520, 220], color: '#00D68F', label: '挑回后场' }],
      },
      {
        cue: { shortTitle: '④ 连贯 10 拍达标', tag: '稳定不盲目发力，优先保持多拍连贯' },
        players: [P(185, 215, '我')],
        opponents: [O(435, 215, '友')],
        arrows: [{ from: [185, 215], to: [435, 215], color: '#00D68F', dashed: true, label: '连续 10 拍+' }],
      },
    ],
  },

  // === 步法跑位专属场地剧本 (11课，其余4课用高清动作图) ===
  'les-ftw-02': {
    badge: '1:1 BWF 步法图 · 垫步短距微调与节奏衔接',
    subtitle: '垫步不是大步跨，而是启动后用一小步快速调整步幅，让最后一步持拍腿精准踩在最佳击球距离上',
    frames: [
      {
        cue: { shortTitle: '① 中场启动蓄力', tag: '识别来球在右前场中等距离' },
        players: [P(180, 175, '起')],
        shuttle: [285, 245],
      },
      {
        cue: { shortTitle: '② 小垫步调距', tag: '左脚向前轻快垫一小步缩短间距' },
        players: [P(225, 210, '垫')],
        arrows: [{ from: [180, 175], to: [225, 210], color: '#60A5FA', dashed: true, label: '小垫步' }],
        shuttle: [285, 245],
      },
      {
        cue: { shortTitle: '③ 右脚弓步到位', tag: '刚好一步跨到击球点不远不近' },
        players: [P(272, 240, '击')],
        arrows: [{ from: [225, 210], to: [272, 240], color: '#00D68F', label: '弓箭步' }],
        shuttle: [285, 245],
      },
      {
        cue: { shortTitle: '④ 反垫步弹回', tag: '击球后轻垫一步顺畅撤回中心' },
        players: [P(185, 175, '回')],
        arrows: [{ from: [272, 240], to: [185, 175], color: '#FF6B2C', dashed: true, label: '回中' }],
      },
    ],
  },
  'les-ftw-04': {
    badge: '1:1 BWF 步法图 · 远距离后场交叉步急救',
    subtitle: '当来球飞向最远底角、并步来不及覆盖时，果断用前交叉/后交叉大步幅瞬间跨越 3.5 米直达底线',
    frames: [
      {
        cue: { shortTitle: '① 对手偷推底角', tag: '我在前场被对手突然平推反手深底角' },
        players: [P(255, 220, '我')],
        shuttle: [72, 85],
        arrows: [{ from: [350, 210], to: [72, 85], color: '#FF6B2C', dashed: true, label: '被推底角' }],
      },
      {
        cue: { shortTitle: '② 转身第一步交叉', tag: '迅速侧转迈出大步幅交叉跨越中场' },
        players: [P(170, 155, '交1')],
        arrows: [{ from: [255, 220], to: [170, 155], color: '#00D68F', label: '大步交叉' }],
        shuttle: [72, 85],
      },
      {
        cue: { shortTitle: '③ 右脚跨步到位', tag: '持拍腿跨到位背对网完成反手过渡' },
        players: [P(86, 95, '击')],
        arrows: [{ from: [170, 155], to: [86, 95], color: '#00D68F', label: '一步到位' }],
        shuttle: [72, 85],
      },
      {
        cue: { shortTitle: '④ 高远争取回中', tag: '打出高深球为自己赢得回中时间' },
        players: [P(182, 170, '回')],
        arrows: [{ from: [86, 95], to: [182, 170], color: '#60A5FA', dashed: true, label: '稳步回中' }],
      },
    ],
  },
  'les-ftw-07': {
    badge: '1:1 BWF 步法图 · 前场左右两角两步上网',
    subtitle: '从中心到左右前网角永远只需「1 步垫/并 + 1 步持拍腿弓箭步」，切忌碎步小跑浪费 0.4 秒',
    frames: [
      {
        cue: { shortTitle: '① 中心启动', tag: '盯紧对手吊球或放网瞬间启动' },
        players: [P(185, 170, '中')],
        zones: [
          { x: 245, y: 72, w: 60, h: 65, color: '#00D68F', label: '左前网' },
          { x: 245, y: 203, w: 60, h: 65, color: '#00D68F', label: '右前网' },
        ],
      },
      {
        cue: { shortTitle: '② 正手两步上网', tag: '垫一步 + 右脚大弓箭步抢右前高点' },
        players: [P(276, 238, '右前')],
        arrows: [{ from: [185, 170], to: [276, 238], color: '#00D68F', label: '两步上网' }],
        shuttle: [292, 242],
      },
      {
        cue: { shortTitle: '③ 弹回中心衔接', tag: '击完借前脚蹬地立即撤回中心' },
        players: [P(185, 170, '中')],
        arrows: [{ from: [276, 238], to: [185, 170], color: '#60A5FA', dashed: true }],
      },
      {
        cue: { shortTitle: '④ 反手两步上网', tag: '垫一步 + 依然出持拍右脚抢左前网' },
        players: [P(276, 102, '左前')],
        arrows: [{ from: [185, 170], to: [276, 102], color: '#FF6B2C', label: '仍出右脚' }],
        shuttle: [292, 98],
      },
    ],
  },
  'les-ftw-08': {
    badge: '1:1 BWF 步法图 · 中场左右快速横移接杀与抽挡',
    subtitle: '中场覆盖距离短、球速极快，以「分腿启动 + 一步侧跨/单步垫跨」第一时间护住两侧边线',
    frames: [
      {
        cue: { shortTitle: '① 中场低重心准备', tag: '位于中线前发球线后 1.2m 高举拍' },
        players: [P(185, 170, '中')],
        zones: [
          { x: 145, y: 72, w: 80, h: 55, color: '#165DFF', label: '左中区' },
          { x: 145, y: 213, w: 80, h: 55, color: '#165DFF', label: '右中区' },
        ],
      },
      {
        cue: { shortTitle: '② 右侧一步迎截', tag: '左脚蹬地、右脚侧跨抢点挡网或平抽' },
        players: [P(188, 244, '右中')],
        arrows: [{ from: [185, 170], to: [188, 244], color: '#00D68F', label: '一步侧跨' }],
        shuttle: [195, 255],
      },
      {
        cue: { shortTitle: '③ 零滞留回中', tag: '右脚回蹬瞬间还原中线防反抽' },
        players: [P(185, 170, '中')],
        arrows: [{ from: [188, 244], to: [185, 170], color: '#60A5FA', dashed: true }],
      },
      {
        cue: { shortTitle: '④ 左侧反手横移', tag: '右脚大步跨向左侧反手护住直线空档' },
        players: [P(188, 96, '左中')],
        arrows: [{ from: [185, 170], to: [188, 96], color: '#FF6B2C', label: '反手迎截' }],
        shuttle: [195, 85],
      },
    ],
  },
  'les-ftw-09': {
    badge: '1:1 BWF 步法图 · 后场正手区与头顶区侧身退步',
    subtitle: '永远侧身退步绝不倒着跑！边退边完成架拍，头顶区优先用绕头正手保持进攻威胁',
    frames: [
      {
        cue: { shortTitle: '① 侧身启动转体', tag: '判断高球过顶，第一时间右脚后撤侧身' },
        players: [P(170, 175, '侧')],
        zones: [
          { x: 60, y: 72, w: 68, h: 75, color: '#FF6B2C', label: '头顶/反手底' },
          { x: 60, y: 193, w: 68, h: 75, color: '#00D68F', label: '正手底角' },
        ],
      },
      {
        cue: { shortTitle: '② 并步直退正手底', tag: '两步并步急退正手底角接蹬转高远/杀' },
        players: [P(84, 240, '正后')],
        arrows: [{ from: [170, 175], to: [84, 240], color: '#00D68F', label: '侧身并步' }],
        shuttle: [75, 246],
      },
      {
        cue: { shortTitle: '③ 蹬转顺势回中', tag: '空中剪刀换脚后右脚前迈直回中心' },
        players: [P(185, 170, '中')],
        arrows: [{ from: [84, 240], to: [185, 170], color: '#60A5FA', dashed: true }],
      },
      {
        cue: { shortTitle: '④ 侧身绕头突击', tag: '抢占头顶底角用正手下压避免被迫反手' },
        players: [P(86, 102, '头顶')],
        arrows: [{ from: [185, 170], to: [86, 102], color: '#FF6B2C', label: '绕头正手' }],
        shuttle: [78, 96],
      },
    ],
  },
  'les-ftw-10': {
    badge: '1:1 BWF 步法图 · 左右边线高速横移接发与防抽',
    subtitle: '横向移动靠髋部推送与低重心滑步，切忌双腿直立大步交叉导致变向刹不住车',
    frames: [
      {
        cue: { shortTitle: '① 中心宽站待命', tag: '重心压低在两脚之间随时双向启动' },
        players: [P(185, 170, '中')],
      },
      {
        cue: { shortTitle: '② 向右极速横移', tag: '左脚内侧爆发蹬地推向右侧边线' },
        players: [P(185, 255, '右线')],
        arrows: [{ from: [185, 170], to: [185, 255], color: '#00D68F', label: '左蹬右跨' }],
      },
      {
        cue: { shortTitle: '③ 急停反蹬折返', tag: '右脚外侧稳刹，借反弹直冲左侧边线' },
        players: [P(185, 85, '左线')],
        arrows: [{ from: [185, 255], to: [185, 85], color: '#FF6B2C', label: '大跨度横移' }],
      },
      {
        cue: { shortTitle: '④ 稳守中轴线', tag: '折返结束立刻回归中轴双侧等距覆盖' },
        players: [P(185, 170, '中')],
        arrows: [{ from: [185, 85], to: [185, 170], color: '#60A5FA', dashed: true }],
      },
    ],
  },
  'les-ftw-11': {
    badge: '1:1 BWF 步法图 · 全场六点米字步标准路线',
    subtitle: '以中心为原点辐射前左、前右、中左、中右、后左、后右六大落点，练透全场地零死角覆盖',
    frames: [
      {
        cue: { shortTitle: '① 中心原点蓄力', tag: '前发球线后 1.3m 居中分腿启动' },
        players: [P(185, 170, '中')],
        zones: [
          { x: 262, y: 74, w: 32, h: 32, color: '#00D68F', label: '1' },
          { x: 262, y: 234, w: 32, h: 32, color: '#00D68F', label: '2' },
          { x: 170, y: 72, w: 32, h: 32, color: '#60A5FA', label: '3' },
          { x: 170, y: 236, w: 32, h: 32, color: '#60A5FA', label: '4' },
          { x: 64, y: 74, w: 32, h: 32, color: '#FF6B2C', label: '5' },
          { x: 64, y: 234, w: 32, h: 32, color: '#FF6B2C', label: '6' },
        ],
      },
      {
        cue: { shortTitle: '② 抢扑 1/2 号前网', tag: '垫步+弓箭步两步上网抢高点搓放' },
        players: [P(276, 90, '1')],
        arrows: [{ from: [185, 170], to: [276, 90], color: '#00D68F', label: '前角上网' }],
      },
      {
        cue: { shortTitle: '③ 侧跨 3/4 号中场', tag: '一步跨步封锁左右腰线平抽与杀球' },
        players: [P(186, 250, '4')],
        arrows: [{ from: [185, 170], to: [186, 250], color: '#60A5FA', label: '中场截击' }],
      },
      {
        cue: { shortTitle: '④ 急退 5/6 号底角', tag: '侧身并步+蹬转击完立刻弹回中心' },
        players: [P(80, 248, '6')],
        arrows: [{ from: [185, 170], to: [80, 248], color: '#FF6B2C', label: '后场蹬转' }],
      },
    ],
  },
  'les-ftw-12': {
    badge: '1:1 BWF 站位图 · 动态回中意识（不是死站一个点）',
    subtitle: '「回中」随自己出球线路动态微调：放网后偏前站、打高远后偏后站、打直线略偏直线一侧封堵',
    frames: [
      {
        cue: { shortTitle: '① 静态中心基准', tag: '中线前发球线后约 1.3m 为默认原点' },
        players: [P(185, 170, '基准')],
        zones: [{ x: 165, y: 150, w: 40, h: 40, color: '#165DFF', label: '中心' }],
      },
      {
        cue: { shortTitle: '② 放网后偏前回中', tag: '前移半步紧盯对手回放或勾对角' },
        players: [P(218, 188, '偏前')],
        arrows: [{ from: [218, 188], to: [345, 240], color: '#00D68F', dashed: true, label: '我放右网' }],
        shuttle: [345, 240],
      },
      {
        cue: { shortTitle: '③ 起高后偏后回中', tag: '后退半步扩大防守视野准备接杀' },
        players: [P(148, 168, '偏后')],
        arrows: [{ from: [148, 168], to: [540, 100], color: '#FF6B2C', dashed: true, label: '我挑底角' }],
        shuttle: [540, 100],
      },
      {
        cue: { shortTitle: '④ 封直线留斜线', tag: '直线球飞行距离最短，站位微偏直线半步' },
        players: [P(185, 194, '护直')],
        opponents: [O(520, 238, '敌')],
        arrows: [{ from: [520, 238], to: [205, 238], color: '#FF6B2C', label: '最短直线' }],
      },
    ],
  },
  'les-ftw-13': {
    badge: '1:1 BWF 步法图 · 连续多点折返耐力节奏',
    subtitle: '重点练「击球回中不停顿、启动不泄气」：前网 → 底角 → 另一侧前网 → 对角底线 4 点无缝衔接',
    frames: [
      {
        cue: { shortTitle: '① 第一拍抢右前网', tag: '轻快两步上网搓放右前角' },
        players: [P(275, 240, '①')],
        arrows: [{ from: [185, 170], to: [275, 240], color: '#00D68F' }],
      },
      {
        cue: { shortTitle: '② 急退头顶深底角', tag: '长斜线跨场急退后场拉高远' },
        players: [P(82, 92, '②')],
        arrows: [{ from: [275, 240], to: [82, 92], color: '#FF6B2C', label: '对角折返' }],
      },
      {
        cue: { shortTitle: '③ 再冲左前网扑搓', tag: '蹬转前冲两步直扑左前网前' },
        players: [P(275, 95, '③')],
        arrows: [{ from: [82, 92], to: [275, 95], color: '#00D68F', label: '直线前冲' }],
      },
      {
        cue: { shortTitle: '④ 退守正手底角', tag: '完成 4 点循环保持动作不变形' },
        players: [P(82, 245, '④')],
        arrows: [{ from: [275, 95], to: [82, 245], color: '#60A5FA', label: '循环达标' }],
      },
    ],
  },
  'les-ftw-14': {
    badge: '1:1 BWF 多球训练 · 喂球手与跑位点协同',
    subtitle: '多球核心不是跑死自己，而是每组 15–20 球保证动作 100% 规范，组间歇 60 秒清散球防踩球扭伤',
    frames: [
      {
        cue: { shortTitle: '① 喂球手隔网控节奏', tag: '盯紧教练抬手喂球节拍完成启动步' },
        players: [P(185, 170, '练')],
        opponents: [O(355, 170, '喂')],
        arrows: [{ from: [355, 170], to: [275, 240], color: '#00D68F', dashed: true, label: '喂前网' }],
      },
      {
        cue: { shortTitle: '② 抢高点回放/挑', tag: '到位护膝制动高质量处理第 1 球' },
        players: [P(275, 240, '练')],
        opponents: [O(355, 170, '喂')],
        arrows: [{ from: [275, 240], to: [355, 240], color: '#00D68F' }],
      },
      {
        cue: { shortTitle: '③ 立刻后撤接后场球', tag: '不看落点即刻启动退守正手底线' },
        players: [P(84, 240, '练')],
        opponents: [O(355, 170, '喂')],
        arrows: [{ from: [355, 170], to: [84, 240], color: '#FF6B2C', dashed: true, label: '喂底线' }],
      },
      {
        cue: { shortTitle: '④ 20 球清场保安全', tag: '单组结束立刻将地面散球推向网下' },
        players: [P(185, 170, '休')],
        opponents: [O(355, 170, '喂')],
        zones: [{ x: 280, y: 65, w: 30, h: 210, color: '#00D68F', label: '收球区' }],
      },
    ],
  },
  'les-ftw-15': {
    badge: '1:1 BWF 步法击球衔接 · 手脚合一「脚到手到」',
    subtitle: '业余球友 80% 的失误来自「跑到位才抬手」；正确顺序是「启动同步架拍 → 落地瞬间击球 → 借力弹回」',
    frames: [
      {
        cue: { shortTitle: '① 启动即架拍', tag: '脚步动的第一毫秒手已举起侧身架拍' },
        players: [P(185, 170, '架')],
        shuttle: [90, 238],
      },
      {
        cue: { shortTitle: '② 留半臂空间到位', tag: '绝不冲到球正下方用肚子顶着打' },
        players: [P(115, 226, '距')],
        arrows: [{ from: [185, 170], to: [115, 226], color: '#00D68F', label: '留足击球空间' }],
        shuttle: [90, 238],
      },
      {
        cue: { shortTitle: '③ 落地刹那击球', tag: '弓步或蹬转落脚与鞭打击球完美同步' },
        players: [P(96, 236, '合')],
        arrows: [{ from: [96, 236], to: [530, 105], color: '#FF6B2C', label: '手脚合一发力' }],
        shuttle: [530, 105],
      },
      {
        cue: { shortTitle: '④ 随挥带动回中', tag: '利用挥拍惯性自然迈出回中第一步' },
        players: [P(185, 170, '回')],
        arrows: [{ from: [96, 236], to: [185, 170], color: '#60A5FA', dashed: true }],
      },
    ],
  },

  // === 进阶战术与路线控场 (5课，其余4课用专属插图/物理图) ===
  'les-adv-04': {
    badge: '1:1 BWF 决策图 · 反手深底角 3 种化解线路',
    subtitle: '被逼到反手极限深底角时不要硬拼底线，按来球高度灵活选择「反手高远 / 贴网直线吊 / 大对角过渡」',
    frames: [
      {
        cue: { shortTitle: '① 被压极限反手底', tag: '右脚交叉背对球网抢到尚可高度' },
        players: [P(76, 86, '我')],
        opponents: [O(430, 170, '敌')],
        zones: [{ x: 56, y: 72, w: 50, h: 52, color: '#FF6B2C', label: '被动区' }],
      },
      {
        cue: { shortTitle: '② 选择 A：反手高远', tag: '球点尚高时拇指爆发外旋顶回对方底线' },
        players: [P(76, 86, '我')],
        opponents: [O(430, 170, '敌')],
        arrows: [{ from: [76, 86], to: [542, 96], color: '#00D68F', label: '顶深直线' }],
        shuttle: [542, 96],
      },
      {
        cue: { shortTitle: '③ 选择 B：直线轻吊', tag: '球点偏低时轻切贴网直线避开对手扑杀' },
        players: [P(76, 86, '我')],
        opponents: [O(430, 170, '敌')],
        arrows: [{ from: [76, 86], to: [350, 92], color: '#60A5FA', label: '直线过渡' }],
        shuttle: [350, 92],
      },
      {
        cue: { shortTitle: '④ 选择 C：斜线软过渡', tag: '对手压前封直线时切送斜线对角网前' },
        players: [P(76, 86, '我')],
        opponents: [O(380, 120, '敌')],
        arrows: [{ from: [76, 86], to: [360, 248], color: '#FF6B2C', label: '斜线摆脱' }],
        shuttle: [360, 248],
      },
    ],
  },
  'les-adv-06': {
    badge: '1:1 BWF 进攻连招 · 重杀 → 上网扑压连续进攻',
    subtitle: '真正的高手很少靠一拍杀死，而是「第 1 拍重杀逼挡网 → 第 2 拍上网抢扑 → 第 3 拍再压空档」窒息压制',
    frames: [
      {
        cue: { shortTitle: '① 后场 8 成力重杀', tag: '留 2 成余力保证重心立刻前压' },
        players: [P(115, 225, '我')],
        opponents: [O(455, 220, '敌')],
        arrows: [{ from: [115, 225], to: [455, 220], color: '#FF6B2C', label: '第一拍重杀' }],
      },
      {
        cue: { shortTitle: '② 对手被迫挡网前', tag: '预判挡网路线两步前冲抢占网顶' },
        players: [P(255, 215, '我')],
        opponents: [O(455, 220, '敌')],
        arrows: [{ from: [455, 220], to: [275, 220], color: '#94A3B8', dashed: true }, { from: [115, 225], to: [255, 215], color: '#00D68F', label: '杀上网' }],
      },
      {
        cue: { shortTitle: '③ 网前高点扑推', tag: '抢到高点直接扑杀或推向空档对角' },
        players: [P(275, 220, '我')],
        opponents: [O(455, 220, '敌')],
        arrows: [{ from: [275, 220], to: [515, 92], color: '#FF6B2C', label: '连贯扑推' }],
        shuttle: [515, 92],
      },
      {
        cue: { shortTitle: '④ 封死空档得分', tag: '对手救球不及彻底锁定进攻回合' },
        players: [P(225, 165, '我')],
        opponents: [O(510, 105, '敌')],
        zones: [{ x: 325, y: 200, w: 120, h: 65, color: '#00D68F', label: '巨大空档' }],
      },
    ],
  },
  'les-adv-07': {
    badge: '1:1 BWF 战术图 · 停顿二次发力假动作原理',
    subtitle: '假动作的前提是「提前抢到高点」：先摆出逼真放网/吊球姿态诱使对手二次启动失衡，再骤然发力推/挑身后',
    frames: [
      {
        cue: { shortTitle: '① 极早抢占网前高点', tag: '只有提前 0.3s 到位才有停顿做假的时间' },
        players: [P(276, 232, '我')],
        opponents: [O(435, 175, '敌')],
        shuttle: [292, 234],
      },
      {
        cue: { shortTitle: '② 摆放网假势诱敌', tag: '伸拍放缓拍速，诱使对手急冲网前救球' },
        players: [P(276, 232, '顿')],
        opponents: [O(365, 222, '骗')],
        arrows: [{ from: [435, 175], to: [365, 222], color: '#FF6B2C', dashed: true, label: '对手被骗前冲' }],
      },
      {
        cue: { shortTitle: '③ 骤然发力推身后', tag: '等对手重心前倾刹那，手指闪推反手深底角' },
        players: [P(276, 232, '推')],
        opponents: [O(365, 222, '定')],
        arrows: [{ from: [276, 232], to: [540, 90], color: '#00D68F', label: '二次发力越顶' }],
        shuttle: [540, 90],
      },
      {
        cue: { shortTitle: '④ 对手二次启动定身', tag: '对手重心彻底反向，直接轻松得分' },
        players: [P(210, 170, '我')],
        opponents: [O(375, 215, '定')],
        zones: [{ x: 470, y: 74, w: 90, h: 70, color: '#00D68F', label: '得分落区' }],
      },
    ],
  },
  'les-adv-08': {
    badge: '1:1 BWF 线路控场 · 直线优先 + 精准斜线破局',
    subtitle: '80% 稳打最短距离直线减少失误并缩短回防路程，20% 抓对手重心偏死直线时果断变大对角斜线得分',
    frames: [
      {
        cue: { shortTitle: '① 直线球最短最快', tag: '直线飞行短、出界率低且自身最易封堵' },
        players: [P(105, 240, '我')],
        opponents: [O(445, 195, '敌')],
        arrows: [{ from: [105, 240], to: [540, 245], color: '#00D68F', label: '直线压制' }],
      },
      {
        cue: { shortTitle: '② 连压直线诱偏移', tag: '连续直线吊杀迫使对手站位大幅偏向一侧' },
        players: [P(105, 240, '我')],
        opponents: [O(420, 238, '偏')],
        arrows: [{ from: [105, 240], to: [355, 248], color: '#00D68F', label: '再压直线网' }],
      },
      {
        cue: { shortTitle: '③ 精准突变大斜线', tag: '对手全力死守直线时一拍突击斜线空档' },
        players: [P(105, 240, '我')],
        opponents: [O(420, 238, '偏')],
        arrows: [{ from: [105, 240], to: [525, 86], color: '#FF6B2C', label: '斜线破局' }],
        shuttle: [525, 86],
      },
      {
        cue: { shortTitle: '④ 严防斜线反直线', tag: '打完斜线后第一时间微移护住对方反直线' },
        players: [P(185, 145, '护')],
        opponents: [O(515, 92, '敌')],
        arrows: [{ from: [515, 92], to: [220, 92], color: '#60A5FA', dashed: true, label: '提防直线' }],
      },
    ],
  },
  'les-adv-09': {
    badge: '1:1 BWF 变速控场 · 慢拉吊 → 突然提速突击',
    subtitle: '全程拼命加速容易自爆；高手靠「两拍高远慢节奏麻痹 → 突然平高/点杀提速」打乱对手步点',
    frames: [
      {
        cue: { shortTitle: '① 慢节奏高远相持', tag: '高弧线稳控底线让对手习惯缓慢节拍' },
        players: [P(115, 175, '慢')],
        opponents: [O(505, 170, '敌')],
        arrows: [{ from: [115, 175], to: [540, 100], color: '#60A5FA', dashed: true, label: '高远慢节奏' }],
      },
      {
        cue: { shortTitle: '② 突然平高球提速', tag: '节奏陡然加快 0.4 秒直插对手反手底角' },
        players: [P(135, 185, '快')],
        opponents: [O(455, 185, '慌')],
        arrows: [{ from: [135, 185], to: [545, 92], color: '#FF6B2C', label: '平高提速!' }],
      },
      {
        cue: { shortTitle: '③ 逼出半场过渡球', tag: '对手仓促退步只来得及回出中场高球' },
        players: [P(195, 165, '抢')],
        opponents: [O(525, 96, '被动')],
        arrows: [{ from: [525, 96], to: [195, 165], color: '#94A3B8', dashed: true }],
      },
      {
        cue: { shortTitle: '④ 加速连贯收割', tag: '瞬间提速重杀直线结束回合' },
        players: [P(180, 165, '杀')],
        opponents: [O(460, 130, '敌')],
        arrows: [{ from: [180, 165], to: [460, 245], color: '#00D68F', label: '变速绝杀' }],
        shuttle: [460, 245],
      },
    ],
  },

  // === 单打战术 8 课（一课一专属战术图） ===
  'les-sgl-01': {
    badge: '1:1 BWF 单打战术 · 基本站位与动态中心热区',
    subtitle: '单打全场 5.18m × 13.40m 由一人独自覆盖，守住中心黄金原点就能让跑向四角距离全部相等',
    frames: [
      {
        cue: { shortTitle: '① 黄金站位点', tag: '前发球线后 1.3m 居中略偏向正手半步' },
        players: [P(182, 174, '我')],
        highlightMode: 'singles',
        zones: [{ x: 162, y: 150, w: 42, h: 46, color: '#00D68F', label: '中心区' }],
      },
      {
        cue: { shortTitle: '② 等距辐射四角', tag: '从中心出发 2 步直达单打四角任意位置' },
        players: [P(182, 174, '我')],
        arrows: [
          { from: [182, 174], to: [275, 90], color: '#00D68F', dashed: true },
          { from: [182, 174], to: [275, 250], color: '#00D68F', dashed: true },
          { from: [182, 174], to: [75, 90], color: '#60A5FA', dashed: true },
          { from: [182, 174], to: [75, 250], color: '#60A5FA', dashed: true },
        ],
      },
      {
        cue: { shortTitle: '③ 放网微前移', tag: '回出网前球时重心前压半步防二次搓放' },
        players: [P(218, 172, '前移')],
        opponents: [O(355, 170, '敌')],
      },
      {
        cue: { shortTitle: '④ 高远微后移', tag: '回出深高远球时后退半步防重杀直线' },
        players: [P(148, 172, '后移')],
        opponents: [O(525, 170, '敌')],
      },
    ],
  },
  'les-sgl-02': {
    badge: '1:1 BWF 单打战术 · 纵向 13.4m 前后场大调动',
    subtitle: '羽毛球场长 13.4m 远大于宽 5.18m，用「深压底线 → 突然吊网前 → 再推底线」最易拖垮对手体能',
    frames: [
      {
        cue: { shortTitle: '① 先压深底线', tag: '高远球打过双打后发球线把对手推到底' },
        players: [P(170, 170, '我')],
        opponents: [O(535, 175, '退')],
        arrows: [{ from: [170, 170], to: [545, 175], color: '#60A5FA', label: '深压底线' }],
      },
      {
        cue: { shortTitle: '② 突然贴网吊前', tag: '对手重心在底线时突然轻吊紧贴网带' },
        players: [P(170, 170, '我')],
        opponents: [O(495, 175, '冲')],
        arrows: [{ from: [170, 170], to: [345, 185], color: '#00D68F', label: '拉吊前场' }],
        shuttle: [345, 185],
      },
      {
        cue: { shortTitle: '③ 再推身后底线', tag: '对手气喘吁吁冲到网前瞬间平推头顶底线' },
        players: [P(245, 180, '我')],
        opponents: [O(355, 185, '困')],
        arrows: [{ from: [245, 180], to: [545, 100], color: '#FF6B2C', label: '二次越顶' }],
        shuttle: [545, 100],
      },
      {
        cue: { shortTitle: '④ 撕开纵向防线', tag: '前后折返超 10 米直接逼出半场送分球' },
        players: [P(185, 170, '我')],
        opponents: [O(520, 105, '累')],
        zones: [{ x: 315, y: 170, w: 120, h: 95, color: '#00D68F', label: '前场无人区' }],
      },
    ],
  },
  'les-sgl-03': {
    badge: '1:1 BWF 单打战术 · 横向左右边线大角度调动',
    subtitle: '精准压迫单打左右内边线，让对手横向疲于奔命并暴露转身空档，严防回球打到场地正中送机会',
    frames: [
      {
        cue: { shortTitle: '① 压右内边线', tag: '把对手拉出右侧单打边线外' },
        players: [P(175, 170, '我')],
        opponents: [O(480, 252, '右')],
        arrows: [{ from: [175, 170], to: [485, 255], color: '#00D68F', label: '拉右角' }],
      },
      {
        cue: { shortTitle: '② 转压左内边线', tag: '紧接着大角度调向左前/左后反手空档' },
        players: [P(175, 170, '我')],
        opponents: [O(460, 245, '追')],
        arrows: [{ from: [175, 170], to: [495, 86], color: '#FF6B2C', label: '调左反手' }],
        shuttle: [495, 86],
      },
      {
        cue: { shortTitle: '③ 重复落点抓回中', tag: '对手拼命往回跑时反手再打一次原落点' },
        players: [P(185, 160, '我')],
        opponents: [O(435, 155, '回')],
        arrows: [{ from: [185, 160], to: [515, 88], color: '#60A5FA', label: '重复落点!' }],
      },
      {
        cue: { shortTitle: '④ 空档一拍定音', tag: '彻底打乱对手横移节奏轻松得分' },
        players: [P(190, 170, '我')],
        opponents: [O(495, 95, '失')],
        zones: [{ x: 350, y: 205, w: 170, h: 60, color: '#00D68F', label: '右侧全空' }],
      },
    ],
  },
  'les-sgl-04': {
    badge: '1:1 BWF 单打核心 · 四方球拉吊突击战术',
    subtitle: '业余到职业最通用的单打赢球体系：四角拉吊耐心磨掉对手重心，一旦出现半场高球立即果断突击！',
    frames: [
      {
        cue: { shortTitle: '① 拉后场反手底角', tag: '高远球起手试探并压制对手弱侧' },
        players: [P(175, 170, '我')],
        opponents: [O(525, 92, '敌')],
        arrows: [{ from: [175, 170], to: [535, 90], color: '#60A5FA', label: '① 拉底角' }],
      },
      {
        cue: { shortTitle: '② 劈吊对角前网', tag: '拉完底角立刻吊对角正手网前' },
        players: [P(175, 170, '我')],
        opponents: [O(470, 140, '奔')],
        arrows: [{ from: [175, 170], to: [348, 250], color: '#00D68F', label: '② 吊对角' }],
      },
      {
        cue: { shortTitle: '③ 抓对手半场挑球', tag: '对手救球仓促挑不到底线，机会出现！' },
        players: [P(160, 185, '抓')],
        opponents: [O(365, 240, '危')],
        arrows: [{ from: [365, 240], to: [160, 185], color: '#94A3B8', dashed: true, label: '半场机会球' }],
      },
      {
        cue: { shortTitle: '④ 突击空档跟进', tag: '果断突击直线大空档并压上网前收割' },
        players: [P(160, 185, '杀')],
        opponents: [O(420, 215, '败')],
        arrows: [{ from: [160, 185], to: [485, 95], color: '#FF6B2C', label: '④ 突击得分' }],
        shuttle: [485, 95],
      },
    ],
  },
  'les-sgl-05': {
    badge: '1:1 BWF 单打思维 · 主动进攻 vs 被动防守切换',
    subtitle: '高点在身前 = 主动下压抢攻；低点在身后 = 坚决拉高远/稳过渡争取回中，绝不在被动时瞎杀送分',
    frames: [
      {
        cue: { shortTitle: '① 主动区：坚决下压', tag: '中后场高点击球坚决杀/吊/平高抢先手' },
        players: [P(165, 170, '攻')],
        zones: [{ x: 140, y: 72, w: 165, h: 196, color: '#00D68F', label: '主动进攻区' }],
        arrows: [{ from: [165, 170], to: [480, 245], color: '#00D68F', label: '主动下压' }],
      },
      {
        cue: { shortTitle: '② 被动区：坚决摆脱', tag: '被压到底线极限角时优先高深球争取回中' },
        players: [P(72, 90, '防')],
        zones: [{ x: 55, y: 72, w: 70, h: 196, color: '#FF6B2C', label: '被动防反区' }],
        arrows: [{ from: [72, 90], to: [548, 170], color: '#60A5FA', label: '高深解围' }],
      },
      {
        cue: { shortTitle: '③ 接杀挡网转攻', tag: '高质量贴网挡球迫使对手低点挑高' },
        players: [P(155, 170, '挡')],
        opponents: [O(490, 230, '杀')],
        arrows: [{ from: [155, 170], to: [345, 240], color: '#00D68F', label: '挡网反客为主' }],
      },
      {
        cue: { shortTitle: '④ 重夺进攻权', tag: '对手挑高半场，成功由防转攻！' },
        players: [P(175, 165, '反杀')],
        opponents: [O(385, 235, '防')],
        arrows: [{ from: [175, 165], to: [495, 92], color: '#FF6B2C', label: '防反得分' }],
      },
    ],
  },
  'les-sgl-06': {
    badge: '1:1 BWF 体能策略 · 三局体能分配与低耗控场',
    subtitle: '单打不是百米冲刺：前半局用稳健高远摸清对手并控心率，11 分后与关键局再用连续进攻收割',
    frames: [
      {
        cue: { shortTitle: '① 开局 0-11：控心率', tag: '用高远+轻吊消耗对手，避免前 5 分盲目跳杀' },
        players: [P(182, 170, '稳')],
        opponents: [O(455, 170, '敌')],
        zones: [{ x: 465, y: 72, w: 98, h: 196, color: '#60A5FA', label: '深区消耗' }],
      },
      {
        cue: { shortTitle: '② 中段 11-16：拉大跑距', tag: '打大对角逼对手每拍跑超 5 米加速体能透支' },
        players: [P(182, 170, '调')],
        opponents: [O(495, 245, '喘')],
        arrows: [{ from: [182, 170], to: [348, 92], color: '#00D68F' }, { from: [348, 92], to: [540, 250], color: '#FF6B2C', dashed: true }],
      },
      {
        cue: { shortTitle: '③ 喘息局：高弧慢控', tag: '自己气喘时多打高远深球赢取 1.5 秒呼吸间歇' },
        players: [P(160, 170, '缓')],
        arrows: [{ from: [160, 170], to: [545, 170], color: '#60A5FA', label: '高远回气' }],
      },
      {
        cue: { shortTitle: '④ 16-21 冲刺收官', tag: '攒够体能在最后 5 分全力提速突击锁定胜局' },
        players: [P(195, 170, '冲')],
        opponents: [O(475, 165, '竭')],
        arrows: [{ from: [195, 170], to: [495, 92], color: '#FF6B2C', label: '决胜提速' }],
      },
    ],
  },
  'les-sgl-07': {
    badge: '1:1 BWF 侦查战术 · 瞄准对手三大常见弱点区',
    subtitle: '前 5 分先试探「头顶反手底角、追身持拍肩、网前低点」三大弱点区，找准软肋持续放大打击',
    frames: [
      {
        cue: { shortTitle: '① 弱点 1：反手深底角', tag: '90% 业余球友反手被动高远打不到底线' },
        players: [P(175, 175, '我')],
        opponents: [O(445, 180, '敌')],
        zones: [{ x: 485, y: 72, w: 78, h: 72, color: '#FF6B2C', label: '反手弱区' }],
        arrows: [{ from: [175, 175], to: [535, 96], color: '#FF6B2C', label: '主攻反手' }],
      },
      {
        cue: { shortTitle: '② 弱点 2：追身持拍腋下', tag: '直打持拍肩/腋下让对手正反手难切换' },
        players: [P(175, 175, '我')],
        opponents: [O(445, 185, '敌')],
        arrows: [{ from: [175, 175], to: [445, 198], color: '#00D68F', label: '追身点杀' }],
      },
      {
        cue: { shortTitle: '③ 弱点 3：移动差打前后', tag: '面对高大慢速对手坚持吊前推后拖节奏' },
        players: [P(175, 175, '我')],
        opponents: [O(495, 170, '慢')],
        zones: [{ x: 315, y: 72, w: 72, h: 196, color: '#00D68F', label: '前场软肋' }],
        arrows: [{ from: [175, 175], to: [345, 240], color: '#00D68F', label: '主攻网前' }],
      },
      {
        cue: { shortTitle: '④ 持续加压不手软', tag: '对手被迫补防弱点时再突击露出的大空档' },
        players: [P(185, 170, '我')],
        opponents: [O(505, 98, '补')],
        arrows: [{ from: [185, 170], to: [450, 250], color: '#60A5FA', label: '反打空档' }],
      },
    ],
  },
  'les-sgl-08': {
    badge: '1:1 BWF 关键分 · 18 平后心理与比赛节奏控制',
    subtitle: '关键分少试高风险花哨球！用自己最稳的发球套路 + 主动控制发球准备节拍，把比赛拉回舒适区',
    frames: [
      {
        cue: { shortTitle: '① 稳住发球前节拍', tag: '对手连得分时擦汗深呼吸 3 秒打断连胜势头' },
        players: [P(200, 215, '稳')],
        opponents: [O(415, 120, '急')],
        arrows: [{ from: [200, 215], to: [405, 125], color: '#00D68F', dashed: true, label: '稳健发球' }],
      },
      {
        cue: { shortTitle: '② 只打 80% 把握线路', tag: '避开极易出界的大边线，稳压高胜率核心区' },
        players: [P(175, 170, '我')],
        zones: [{ x: 335, y: 92, w: 205, h: 156, color: '#00D68F', label: '高容错安全区' }],
      },
      {
        cue: { shortTitle: '③ 关键分偷袭偷节奏', tag: '19-19 时出其不意偷发后场或突然平高抢攻' },
        players: [P(205, 215, '偷')],
        opponents: [O(395, 125, '懵')],
        arrows: [{ from: [205, 215], to: [545, 96], color: '#FF6B2C', label: '关键偷后场' }],
      },
      {
        cue: { shortTitle: '④ 坚决出手不手软', tag: '机会出现果断按平素肌肉记忆下压得分' },
        players: [P(180, 165, '赢')],
        opponents: [O(460, 190, '敌')],
        arrows: [{ from: [180, 165], to: [475, 92], color: '#00D68F', label: '21分锁定!' }],
      },
    ],
  },

  // === 双打战术 10 课（一课一专属双人阵型演练） ===
  'les-dbl-01': {
    badge: '1:1 BWF 双打规则 · 发球区站位与得分换位规则',
    subtitle: '双打得分后仅「发球方两人交换左右发球区」，接发方站位绝不乱动；且每人仅在发球权交替时轮换发球',
    frames: [
      {
        cue: { shortTitle: '① 0-0 偶分右区发', tag: '甲站右发球区发斜对角，乙在中后场补位' },
        players: [P(222, 222, '甲发'), P2(128, 155, '乙')],
        opponents: [O(400, 118, '丙接'), O(492, 212, '丁')],
        highlightMode: 'doubles_serve',
        arrows: [{ from: [222, 222], to: [400, 118], color: '#00D68F', dashed: true }],
      },
      {
        cue: { shortTitle: '② 赢球 1-0 发球方换位', tag: '甲继续发球但换到左发球区，乙换到右半区' },
        players: [P(222, 118, '甲发'), P2(128, 212, '乙')],
        opponents: [O(400, 222, '丁接'), O(492, 118, '丙')],
        arrows: [{ from: [222, 118], to: [400, 222], color: '#FF6B2C', dashed: true, label: '换发给丁' }],
      },
      {
        cue: { shortTitle: '③ 丢分换发不换位', tag: '对手拿回发球权，本方甲乙保持原左右站位' },
        players: [P(210, 118, '甲'), P2(125, 220, '乙')],
        opponents: [O(398, 222, '丁发'), O(495, 130, '丙')],
        arrows: [{ from: [398, 222], to: [210, 118], color: '#60A5FA', dashed: true }],
      },
      {
        cue: { shortTitle: '④ 发球线内全有效', tag: '接发一触球立即全双打外边线+最外底线有效' },
        players: [P(245, 170, '甲'), P2(120, 170, '乙')],
        opponents: [O(455, 112, '丙'), O(455, 228, '丁')],
        zones: [{ x: 55, y: 54, w: 510, h: 232, color: '#00D68F', label: '全场双打有效区' }],
      },
    ],
  },
  'les-dbl-02': {
    badge: '1:1 BWF 双打进攻 · 标准前后站位分工图',
    subtitle: '前场蹲 T 字区高举拍管网前与扑杀（绝不回头看搭档！），后场全权管中后场重杀/劈吊为前场做球',
    frames: [
      {
        cue: { shortTitle: '① 前场蹲 T 字区', tag: '甲高举拍蹲前发球线中点，专盯对方挡网' },
        players: [P(250, 170, '甲前'), P2(115, 170, '乙后')],
        opponents: [O(460, 112, '左'), O(460, 228, '右')],
        zones: [{ x: 220, y: 80, w: 86, h: 180, color: '#00D68F', label: '前场封网区' }],
      },
      {
        cue: { shortTitle: '② 后场专攻中路缝隙', tag: '乙重杀对手两人中路结合部制造混乱' },
        players: [P(250, 170, '甲前'), P2(115, 170, '乙后')],
        opponents: [O(460, 112, '左'), O(460, 228, '右')],
        arrows: [{ from: [115, 170], to: [460, 170], color: '#FF6B2C', label: '攻结合部' }],
      },
      {
        cue: { shortTitle: '③ 前场微偏球路侧', tag: '乙杀直线时甲自动微偏直线半步封死挡直线' },
        players: [P(256, 206, '甲封'), P2(115, 228, '乙杀')],
        opponents: [O(460, 112, '左'), O(460, 228, '右')],
        arrows: [{ from: [115, 228], to: [460, 228], color: '#FF6B2C' }, { from: [460, 228], to: [270, 215], color: '#00D68F', dashed: true, label: '甲抓扑!' }],
      },
      {
        cue: { shortTitle: '④ 前场一拍收割', tag: '对手挡网略高，甲在网顶一拍扑死得分' },
        players: [P(274, 210, '扑!'), P2(145, 200, '乙')],
        opponents: [O(460, 112, '左'), O(460, 228, '右')],
        arrows: [{ from: [274, 210], to: [390, 170], color: '#00D68F', label: '网前扑杀' }],
        shuttle: [390, 170],
      },
    ],
  },
  'les-dbl-03': {
    badge: '1:1 BWF 双打防守 · 左右平行站位与结合部保护',
    subtitle: '一旦本方起高球立刻退成左右平行防线，两人均站在中后场（不是退到底线！），由正手侧主动喊声护中路',
    frames: [
      {
        cue: { shortTitle: '① 起高瞬间退平行', tag: '甲乙同时落位中后场左右半区（约中线后1.5m）' },
        players: [P(155, 112, '甲左'), P2(155, 228, '乙右')],
        opponents: [O(375, 170, '敌前'), O(505, 170, '敌后')],
        zones: [
          { x: 60, y: 58, w: 170, h: 108, color: '#165DFF', label: '左半防区' },
          { x: 60, y: 174, w: 170, h: 108, color: '#00D68F', label: '右半防区' },
        ],
      },
      {
        cue: { shortTitle: '② 正手侧护中路', tag: '球杀中路结合部：左区右手持拍者正手优先喊「我来」' },
        players: [P(155, 130, '我来'), P2(155, 232, '让')],
        opponents: [O(375, 170, '敌前'), O(505, 170, '敌后')],
        zones: [{ x: 130, y: 152, w: 54, h: 36, color: '#FF6B2C', label: '结合部' }],
        arrows: [{ from: [505, 170], to: [155, 162], color: '#FF6B2C', label: '杀中路' }],
      },
      {
        cue: { shortTitle: '③ 随杀球角微错位', tag: '敌在右侧杀直线：直线防守人略靠后、斜线人略靠前' },
        players: [P(138, 108, '直防'), P2(178, 224, '斜防')],
        opponents: [O(375, 135, '敌前'), O(505, 96, '敌杀')],
        arrows: [{ from: [505, 96], to: [138, 108], color: '#FF6B2C', label: '防直线重杀' }],
      },
      {
        cue: { shortTitle: '④ 接杀分空档解围', tag: '高质量挡直线网前或平抽斜线空档脱离被动' },
        players: [P(145, 108, '挡'), P2(178, 224, '备')],
        opponents: [O(375, 135, '敌前'), O(505, 96, '敌后')],
        arrows: [{ from: [145, 108], to: [350, 248], color: '#00D68F', label: '分对角空档' }],
      },
    ],
  },
  'les-dbl-04': {
    badge: '1:1 BWF 双打核心 · 「谁挡网谁上网」瞬间攻防转换',
    subtitle: '双打赢球精髓就在一拍之间：平行防守时只要挡出贴网好球，挡网人立刻压上网封网，搭档顺势退后转攻！',
    frames: [
      {
        cue: { shortTitle: '① 平行接杀待机', tag: '本方左右平行稳健面对对手后场重杀' },
        players: [P(155, 112, '甲'), P2(155, 228, '乙')],
        opponents: [O(375, 170, '敌前'), O(505, 215, '敌杀')],
        arrows: [{ from: [505, 215], to: [155, 228], color: '#FF6B2C' }],
      },
      {
        cue: { shortTitle: '② 乙挡出贴网好球', tag: '乙轻卸力把球精准挡落对方前发球线前' },
        players: [P(155, 112, '甲'), P2(165, 225, '乙挡')],
        opponents: [O(375, 170, '敌前'), O(505, 215, '敌后')],
        arrows: [{ from: [165, 225], to: [345, 232], color: '#00D68F', label: '高质量挡网' }],
        shuttle: [345, 232],
      },
      {
        cue: { shortTitle: '③ 乙上网 · 甲退后', tag: '乙挡完立即顺势前冲封网，甲敏锐后撤居中准备杀' },
        players: [P(118, 170, '甲后'), P2(252, 185, '乙前')],
        opponents: [O(360, 225, '挑'), O(490, 135, '敌')],
        arrows: [
          { from: [165, 225], to: [252, 185], color: '#00D68F', dashed: true, label: '乙上网' },
          { from: [155, 112], to: [118, 170], color: '#60A5FA', dashed: true, label: '甲退后' },
        ],
      },
      {
        cue: { shortTitle: '④ 完成防转攻反杀', tag: '对手被迫起高球，甲后场重杀夺回主动权！' },
        players: [P(118, 170, '甲杀'), P2(252, 170, '乙封')],
        opponents: [O(455, 115, '防'), O(455, 225, '防')],
        arrows: [{ from: [118, 170], to: [455, 170], color: '#FF6B2C', label: '防反得分!' }],
      },
    ],
  },
  'les-dbl-05': {
    badge: '1:1 BWF 双打命脉 · 发接发 1/5 号位前三拍争夺',
    subtitle: '高水平双打 60% 胜负在前三拍决出：发球紧咬 1 号内角减少角度，接发坚决抢平推/放网不乱挑高',
    frames: [
      {
        cue: { shortTitle: '① 瞄准 1 号内角发', tag: '内角发球封锁对方大角度斜线扑推空间' },
        players: [P(222, 200, '甲发'), P2(125, 165, '乙')],
        opponents: [O(400, 135, '丙接'), O(495, 195, '丁')],
        zones: [
          { x: 385, y: 142, w: 28, h: 28, color: '#00D68F', label: '1号' },
          { x: 385, y: 56, w: 28, h: 28, color: '#60A5FA', label: '5号' },
        ],
        arrows: [{ from: [222, 200], to: [398, 156], color: '#00D68F', label: '主发1号位' }],
      },
      {
        cue: { shortTitle: '② 发完立刻举拍封网', tag: '甲发完绝不退，留在前场封对方放网与平推' },
        players: [P(242, 180, '甲封'), P2(125, 165, '乙备')],
        opponents: [O(382, 148, '丙抢'), O(495, 195, '丁')],
      },
      {
        cue: { shortTitle: '③ 接发抢推对手两腰', tag: '若我方接发，抢高点平推对手前场肩后空档' },
        players: [P(258, 142, '我接'), P2(145, 210, '伴')],
        opponents: [O(396, 200, '敌发'), O(495, 160, '敌后')],
        arrows: [{ from: [258, 142], to: [445, 255], color: '#FF6B2C', label: '推结合部/腰' }],
      },
      {
        cue: { shortTitle: '④ 第三拍抢占下压权', tag: '前三拍谁先把球压低谁就立即占据前后进攻' },
        players: [P(255, 170, '前'), P2(125, 170, '后')],
        opponents: [O(455, 115, '防'), O(455, 225, '防')],
        arrows: [{ from: [125, 170], to: [455, 170], color: '#00D68F', label: '抢下进攻权' }],
      },
    ],
  },
  'les-dbl-06': {
    badge: '1:1 BWF 前场统治 · 网前封网 T 字区扑压范围',
    subtitle: '前场不是站在球网上发呆！蹲在前发球线 T 字区高举拍，球拍过顶就留给后场，凡过网平/短球瞬间封死',
    frames: [
      {
        cue: { shortTitle: '① 蹲守黄金 T 字区', tag: '距网约 1.8m，兼顾左右两边网前挡球' },
        players: [P(246, 170, '封网'), P2(110, 170, '后攻')],
        zones: [{ x: 228, y: 95, w: 78, h: 150, color: '#00D68F', label: '封网扇区' }],
      },
      {
        cue: { shortTitle: '② 抓扑直线挡网', tag: '搭档杀球瞬间向直线侧微倾，提前拦截挡网' },
        players: [P(275, 225, '扑!'), P2(115, 225, '后')],
        opponents: [O(455, 112, '敌'), O(455, 228, '敌')],
        arrows: [{ from: [455, 228], to: [285, 228], color: '#94A3B8', dashed: true }, { from: [275, 225], to: [410, 215], color: '#FF6B2C', label: '闪电封死' }],
      },
      {
        cue: { shortTitle: '③ 高球坚决放手让后场', tag: '球挑过头顶千万别仰身硬捞，直接让后场搭档重杀' },
        players: [P(245, 170, '让!'), P2(105, 170, '乙杀')],
        arrows: [{ from: [455, 112], to: [105, 170], color: '#60A5FA', dashed: true, label: '过顶交后场' }],
      },
      {
        cue: { shortTitle: '④ 绝不回头保护双眼', tag: '搭档杀球时紧盯对手拍面，切忌回头被误伤' },
        players: [P(248, 170, '看前'), P2(112, 170, '重杀')],
        opponents: [O(455, 115, '敌'), O(455, 225, '敌')],
        arrows: [{ from: [248, 170], to: [440, 170], color: '#00D68F', dashed: true, label: '视线锁对手' }],
      },
    ],
  },
  'les-dbl-07': {
    badge: '1:1 BWF 后场艺术 · 后场重杀、软吊与做球配合',
    subtitle: '后场不是无脑闷头猛砸：8 成力重杀找结合部 + 突然软吊网前迫对手起半高球，为前场搭档喂出必杀饼！',
    frames: [
      {
        cue: { shortTitle: '① 直线重杀找追身', tag: '用 8 成力连续重杀把对手死死钉在底线' },
        players: [P(248, 185, '前'), P2(108, 228, '后杀')],
        opponents: [O(460, 112, '敌'), O(460, 228, '敌')],
        arrows: [{ from: [108, 228], to: [460, 228], color: '#FF6B2C', label: '8成力压制' }],
      },
      {
        cue: { shortTitle: '② 穿插软吊贴网前', tag: '对手防重杀重心后坐时突然软吊网前做球' },
        players: [P(255, 190, '前备'), P2(108, 228, '后吊')],
        opponents: [O(475, 115, '敌'), O(480, 232, '冲')],
        arrows: [{ from: [108, 228], to: [345, 215], color: '#00D68F', label: '软吊做球' }],
      },
      {
        cue: { shortTitle: '③ 喂给前场搭档收割', tag: '对手急冲网前被迫挑半高，前场直接扑死' },
        players: [P(275, 200, '前扑!'), P2(130, 195, '后')],
        opponents: [O(365, 215, '挑'), O(480, 125, '敌')],
        arrows: [{ from: [275, 200], to: [430, 180], color: '#FF6B2C', label: '搭档收割' }],
      },
      {
        cue: { shortTitle: '④ 严禁后场乱起高球', tag: '能平抽软过渡绝不轻易挑高交出进攻权' },
        players: [P(248, 170, '前'), P2(115, 170, '后控')],
        zones: [{ x: 320, y: 110, w: 155, h: 120, color: '#00D68F', label: '下压目标区' }],
      },
    ],
  },
  'les-dbl-08': {
    badge: '1:1 BWF 防守轮转 · 被动起高后的直线/斜线撤防',
    subtitle: '原则极简：后场一旦被迫挑直线高球，挑球人守直线、前场搭档顺势斜退守斜线，1 秒无缝展开平行防线',
    frames: [
      {
        cue: { shortTitle: '① 前后阵型被迫起高', tag: '乙在左后场极度被动，无奈挑直线高球解围' },
        players: [P(248, 170, '甲前'), P2(88, 95, '乙挑')],
        opponents: [O(375, 165, '敌'), O(520, 95, '敌杀')],
        arrows: [{ from: [88, 95], to: [520, 95], color: '#60A5FA', label: '被迫挑直线' }],
      },
      {
        cue: { shortTitle: '② 乙守直线 · 甲退斜线', tag: '乙顺势前移至左中场守直线，甲迅速退至右中场' },
        players: [P(168, 228, '甲退'), P2(142, 110, '乙守')],
        opponents: [O(375, 130, '敌前'), O(520, 95, '敌杀')],
        arrows: [
          { from: [248, 170], to: [168, 228], color: '#00D68F', dashed: true, label: '甲斜退' },
          { from: [88, 95], to: [142, 110], color: '#60A5FA', dashed: true, label: '乙进中场' },
        ],
      },
      {
        cue: { shortTitle: '③ 展开双人防线接杀', tag: '绝不留甲呆站网前吃重杀，两人完美覆盖全场' },
        players: [P(168, 228, '甲'), P2(142, 110, '乙')],
        opponents: [O(375, 130, '敌前'), O(520, 95, '敌杀')],
        arrows: [{ from: [520, 95], to: [142, 110], color: '#FF6B2C', label: '稳稳接住' }],
      },
      {
        cue: { shortTitle: '④ 反抽摆脱再寻反击', tag: '顶住前三拍重杀，寻机挡网切回前后进攻' },
        players: [P(168, 228, '甲'), P2(142, 110, '乙')],
        arrows: [{ from: [142, 110], to: [350, 240], color: '#00D68F', label: '挡斜线转攻' }],
      },
    ],
  },
  'les-dbl-09': {
    badge: '1:1 BWF 黄金轮转 · 杀上网圆弧流畅补位配合',
    subtitle: '后场顺势吊/杀上网时，原前场搭档像「时钟指针」一样沿另一侧流畅后撤接管后场，实现永动连续进攻',
    frames: [
      {
        cue: { shortTitle: '① 乙在右后场劈吊上网', tag: '乙劈吊直线后重心顺势前冲准备上网抓球' },
        players: [P(245, 165, '甲前'), P2(110, 232, '乙吊')],
        opponents: [O(460, 112, '敌'), O(460, 228, '敌')],
        arrows: [{ from: [110, 232], to: [345, 235], color: '#00D68F', label: '乙吊直线' }],
      },
      {
        cue: { shortTitle: '② 时钟圆弧同步轮转', tag: '乙沿右侧直扑网前，甲沿左侧圆弧后撤补后场' },
        players: [P(155, 125, '甲撤'), P2(225, 215, '乙上')],
        opponents: [O(365, 230, '救'), O(490, 130, '敌')],
        arrows: [
          { from: [110, 232], to: [225, 215], color: '#00D68F', dashed: true, label: '乙顺势上网' },
          { from: [245, 165], to: [155, 125], color: '#60A5FA', dashed: true, label: '甲左弧撤后' },
        ],
      },
      {
        cue: { shortTitle: '③ 角色无缝互换完成', tag: '乙落位前场封网，甲已在后场蓄力准备接力杀' },
        players: [P(115, 165, '甲后'), P2(254, 185, '乙前')],
        opponents: [O(455, 115, '敌'), O(455, 225, '敌')],
      },
      {
        cue: { shortTitle: '④ 永动机连续强攻', tag: '后场保持满体能连续重杀彻底击穿防线' },
        players: [P(115, 165, '甲杀'), P2(254, 170, '乙封')],
        opponents: [O(455, 115, '敌'), O(455, 225, '敌')],
        arrows: [{ from: [115, 165], to: [455, 170], color: '#FF6B2C', label: '接力重杀!' }],
      },
    ],
  },
  'les-dbl-10': {
    badge: '1:1 BWF 实战复盘 · 双打高频失分三大热区诊断',
    subtitle: '赛后别只看比分，直接按「发接发失误、中路结合部撞拍、盲目起高送杀」三大热区逐一复盘提分最快',
    frames: [
      {
        cue: { shortTitle: '① 失分区 1：发接发偏高', tag: '发球过网超 10cm 直接被一拍扑死' },
        players: [P(225, 200, '甲'), P2(125, 165, '乙')],
        zones: [{ x: 310, y: 120, w: 80, h: 100, color: '#FF6B2C', label: '发球扑杀区' }],
      },
      {
        cue: { shortTitle: '② 失分区 2：中路没人喊', tag: '两人互看漏球或撞拍断线是业余最大丢分点' },
        players: [P(155, 112, '甲'), P2(155, 228, '乙')],
        zones: [{ x: 115, y: 145, w: 85, h: 50, color: '#FF6B2C', label: '沉默结合部' }],
      },
      {
        cue: { shortTitle: '③ 失分区 3：无压乱挑高', tag: '中前场能平抽软放却习惯性挑高白送进攻权' },
        players: [P(235, 170, '误挑'), P2(130, 170, '乙')],
        arrows: [{ from: [235, 170], to: [470, 170], color: '#FF6B2C', dashed: true, label: '忌半场起高' }],
      },
      {
        cue: { shortTitle: '④ 提分处方：抓前3拍+喊声', tag: '下场球只做这两点，业余双打胜率立涨 30%' },
        players: [P(248, 170, '甲'), P2(120, 170, '乙')],
        zones: [{ x: 315, y: 65, w: 125, h: 210, color: '#00D68F', label: '抢网得分区' }],
      },
    ],
  },

  // === 专项训练 10 课（一课一球馆实操靶区图） ===
  'les-drl-01': {
    badge: '球馆训练靶图 · 发球 1/5 号位 + 偷后场靶心课',
    subtitle: '在对方前发球线 1 号内角、5 号外角与双打后发球线摆 3 个球筒，每课 60 球量化命中率',
    frames: [
      {
        cue: { shortTitle: '① 1 号内角靶心 20 球', tag: '目标：贴网落入内角球筒 30cm 圈内' },
        players: [P(222, 200, '发')],
        zones: [{ x: 385, y: 140, w: 34, h: 30, color: '#00D68F', label: '1号靶' }],
        arrows: [{ from: [222, 200], to: [400, 155], color: '#00D68F' }],
      },
      {
        cue: { shortTitle: '② 5 号外角靶心 20 球', tag: '拉开角度调动接发站位偏中的对手' },
        players: [P(222, 200, '发')],
        zones: [{ x: 385, y: 56, w: 34, h: 30, color: '#60A5FA', label: '5号靶' }],
        arrows: [{ from: [222, 200], to: [400, 72], color: '#60A5FA' }],
      },
      {
        cue: { shortTitle: '③ 同动作偷后场 20 球', tag: '目标：落于双打后发球线前 50cm 内不出界' },
        players: [P(222, 200, '发')],
        zones: [{ x: 495, y: 58, w: 40, h: 108, color: '#FF6B2C', label: '偷后靶' }],
        arrows: [{ from: [222, 200], to: [518, 92], color: '#FF6B2C' }],
      },
      {
        cue: { shortTitle: '④ 4+1 混合实战检验', tag: '4 小球 + 1 偷后场连续循环，达标命中 ≥ 75%' },
        players: [P(222, 200, '发')],
        zones: [
          { x: 385, y: 140, w: 34, h: 30, color: '#00D68F', label: '80%' },
          { x: 495, y: 58, w: 40, h: 108, color: '#FF6B2C', label: '20%' },
        ],
      },
    ],
  },
  'les-drl-02': {
    badge: '球馆训练靶图 · 接发球抢扑/放网/推腰三合一',
    subtitle: '搭档连续发小球，练习者压前发球线按口令交替练习「抢放贴网、平推两腰、抓高一拍扑杀」',
    frames: [
      {
        cue: { shortTitle: '① 压线举拍待发', tag: '前脚掌蹬地、球拍举过网顶高度准备' },
        players: [P(225, 202, '接')],
        opponents: [O(398, 138, '发')],
      },
      {
        cue: { shortTitle: '② 抢高点搓放贴网', tag: '针对贴网好球柔和抢放落回对方前发球线前' },
        players: [P(272, 202, '放')],
        opponents: [O(398, 138, '发')],
        arrows: [{ from: [272, 202], to: [345, 205], color: '#00D68F', label: '稳放网前' }],
      },
      {
        cue: { shortTitle: '③ 闪腕平推两腰底角', tag: '抢到平网高点迅速手指爆发平推两底角' },
        players: [P(268, 195, '推')],
        opponents: [O(398, 138, '发')],
        arrows: [{ from: [268, 195], to: [525, 255], color: '#60A5FA', label: '推正手腰' }],
      },
      {
        cue: { shortTitle: '④ 偏高球直接一拍扑', tag: '凡过网超 15cm 毫不犹豫一步扑死得分' },
        players: [P(282, 185, '扑!'),],
        opponents: [O(398, 138, '发')],
        arrows: [{ from: [282, 185], to: [435, 165], color: '#FF6B2C', label: '一拍扑死' }],
      },
    ],
  },
  'les-drl-03': {
    badge: '球馆训练靶图 · 高远球底线深度量化训练',
    subtitle: '在对方双打后发球线与最外底线之间划定「0.76m 黄金得分带」，每组 20 球统计落入深度带比例',
    frames: [
      {
        cue: { shortTitle: '① 划定 0.76m 黄金底线带', tag: '凡落入此带的高远球均视为优质深球' },
        players: [P(95, 220, '我')],
        opponents: [O(520, 220, '友')],
        zones: [{ x: 536, y: 72, w: 29, h: 196, color: '#00D68F', label: '深' }],
      },
      {
        cue: { shortTitle: '② 半场直线定型 20 拍', tag: '专注 4 步发力链，追求声脆省力落入绿带' },
        players: [P(95, 220, '我')],
        opponents: [O(520, 220, '友')],
        arrows: [{ from: [95, 220], to: [548, 220], color: '#00D68F', label: '落入深带' }],
      },
      {
        cue: { shortTitle: '③ 退步→拉球→回中', tag: '每拍强制回中线一步再退回底线打下一拍' },
        players: [P(175, 215, '回')],
        opponents: [O(520, 220, '友')],
        arrows: [{ from: [95, 220], to: [175, 215], color: '#60A5FA', dashed: true, label: '强制回中' }],
      },
      {
        cue: { shortTitle: '④ 斜线对拉验收', tag: '大对角拉底线依然稳过双打后发球线即过关' },
        players: [P(95, 240, '我')],
        opponents: [O(525, 92, '友')],
        arrows: [{ from: [95, 240], to: [548, 92], color: '#FF6B2C', label: '大斜线深拉' }],
      },
    ],
  },
  'les-drl-04': {
    badge: '球馆训练靶图 · 8 成力精准杀球靶区 + 杀上网',
    subtitle: '把靶盘摆在「直线边线中后场」与「中路结合部」，练精准落点与连贯杀上网，拒绝盲目甩大臂',
    frames: [
      {
        cue: { shortTitle: '① 摆定双杀球靶区', tag: '靶 1：直线边线内侧；靶 2：对手中路结合部' },
        players: [P(125, 225, '杀')],
        zones: [
          { x: 420, y: 222, w: 68, h: 42, color: '#FF6B2C', label: '直线靶' },
          { x: 420, y: 150, w: 68, h: 40, color: '#00D68F', label: '中路靶' },
        ],
      },
      {
        cue: { shortTitle: '② 直线 8 成力定点杀', tag: '连杀 15 球要求下网率 ≤ 15% 且落点贴线' },
        players: [P(125, 225, '杀')],
        arrows: [{ from: [125, 225], to: [454, 242], color: '#FF6B2C', label: '精准打靶' }],
      },
      {
        cue: { shortTitle: '③ 杀上网二拍扑杀', tag: '搭档轻挡网前，杀完顺势两步上网扑球' },
        players: [P(265, 220, '扑')],
        opponents: [O(455, 240, '挡')],
        arrows: [{ from: [125, 225], to: [265, 220], color: '#00D68F', dashed: true, label: '跟进上网' }],
      },
      {
        cue: { shortTitle: '④ 重杀+劈杀混合', tag: '2 拍直线重杀接 1 拍斜线劈杀检验动作一致性' },
        players: [P(125, 225, '变')],
        arrows: [
          { from: [125, 225], to: [454, 242], color: '#FF6B2C' },
          { from: [125, 225], to: [435, 92], color: '#60A5FA', dashed: true, label: '突劈斜线' },
        ],
      },
    ],
  },
  'les-drl-05': {
    badge: '球馆训练靶图 · 一杀一防接杀挡网与顶后场课',
    subtitle: '搭档连续 7 成力杀球，防守者专练「低重心卸力挡近网」与「借力外旋顶深底线」双选反击',
    frames: [
      {
        cue: { shortTitle: '① 中后场宽距降重心', tag: '站位前发球线后 1.8m 反手提前迎胸前' },
        players: [P(155, 215, '防')],
        opponents: [O(485, 220, '杀')],
        arrows: [{ from: [485, 220], to: [155, 215], color: '#FF6B2C', label: '连续来杀' }],
      },
      {
        cue: { shortTitle: '② 目标 A：轻挡前发球线前', tag: '20 球中 ≥ 15 球软落对方前发球线以内' },
        players: [P(155, 215, '挡')],
        opponents: [O(485, 220, '杀')],
        zones: [{ x: 312, y: 175, w: 70, h: 90, color: '#00D68F', label: '挡网靶' }],
        arrows: [{ from: [155, 215], to: [345, 220], color: '#00D68F' }],
      },
      {
        cue: { shortTitle: '③ 目标 B：借力顶回底线', tag: '20 球中 ≥ 16 球高深越过对方双打后发球线' },
        players: [P(155, 215, '挑')],
        opponents: [O(485, 220, '杀')],
        zones: [{ x: 525, y: 175, w: 38, h: 90, color: '#60A5FA', label: '深挑靶' }],
        arrows: [{ from: [155, 215], to: [545, 220], color: '#60A5FA' }],
      },
      {
        cue: { shortTitle: '④ 半场自由防反赛', tag: '连防 5 拍并成功挡网转攻即可记 1 分！' },
        players: [P(235, 215, '反攻')],
        opponents: [O(460, 220, '杀')],
        arrows: [{ from: [155, 215], to: [235, 215], color: '#00D68F', dashed: true, label: '防转攻!' }],
      },
    ],
  },
  'les-drl-06': {
    badge: '球馆训练靶图 · 固定六点 + 随机指点步法强化课',
    subtitle: '前半程固定 1→6 顺序雕刻护膝弓箭步与蹬转定型，后半程看搭档随机手势强练反应启动步',
    frames: [
      {
        cue: { shortTitle: '① 固定六点雕动作', tag: '4 组 × 6 点完整挥拍回中，慢而准不偷懒' },
        players: [P(185, 170, '中')],
        zones: [
          { x: 262, y: 74, w: 30, h: 30, color: '#00D68F', label: '1' },
          { x: 262, y: 236, w: 30, h: 30, color: '#00D68F', label: '2' },
          { x: 66, y: 74, w: 30, h: 30, color: '#FF6B2C', label: '5' },
          { x: 66, y: 236, w: 30, h: 30, color: '#FF6B2C', label: '6' },
        ],
      },
      {
        cue: { shortTitle: '② 看手势随机启动', tag: '隔网搭档随机指角，听令瞬间做分腿启动' },
        players: [P(275, 245, '跑')],
        opponents: [O(360, 170, '指')],
        arrows: [{ from: [185, 170], to: [275, 245], color: '#00D68F', label: '随机指令' }],
      },
      {
        cue: { shortTitle: '③ 30 秒极速折返', tag: '高强度 30 秒 + 休 30 秒 × 4 组提升无氧步速' },
        players: [P(80, 90, '冲')],
        opponents: [O(360, 170, '指')],
        arrows: [{ from: [275, 245], to: [80, 90], color: '#FF6B2C', label: '极速跨场' }],
      },
      {
        cue: { shortTitle: '④ 疲态护膝检查', tag: '最后一组依然严守脚跟先落地、膝不过脚尖' },
        players: [P(185, 170, '稳')],
        zones: [{ x: 162, y: 148, w: 46, h: 44, color: '#165DFF', label: '回中' }],
      },
    ],
  },
  'les-drl-07': {
    badge: '球馆训练靶图 · 网前放/搓/勾三项精细手感课',
    subtitle: '只在双方前发球线以内的小网前区域对抗，剥离大力量依赖，专磨手指细腻控面与抢高点嗅觉',
    frames: [
      {
        cue: { shortTitle: '① 划定纯网前对抗区', tag: '规定所有回球必须落在前发球线前才算有效' },
        players: [P(268, 170, '我')],
        opponents: [O(352, 170, '友')],
        zones: [
          { x: 235, y: 72, w: 74, h: 196, color: '#00D68F', label: '网前区' },
          { x: 311, y: 72, w: 74, h: 196, color: '#00D68F', label: '网前区' },
        ],
      },
      {
        cue: { shortTitle: '② 直线近网对放 30 拍', tag: '比拼贴网过顶高度与松指卸力稳定性' },
        players: [P(275, 232, '搓')],
        opponents: [O(345, 232, '放')],
        arrows: [{ from: [275, 232], to: [345, 232], color: '#00D68F', label: '贴网对搓' }],
      },
      {
        cue: { shortTitle: '③ 抢高点勾对角调动', tag: '看到来球略高立即转腕勾斜线对角空档' },
        players: [P(275, 232, '勾')],
        opponents: [O(345, 232, '追')],
        arrows: [{ from: [275, 232], to: [345, 96], color: '#FF6B2C', label: '对角轻勾' }],
      },
      {
        cue: { shortTitle: '④ 网前 11 分抢分赛', tag: '用 11 分小赛检验实战网前细腻手感' },
        players: [P(268, 165, '我')],
        opponents: [O(352, 175, '友')],
        arrows: [{ from: [268, 165], to: [352, 238], color: '#60A5FA', dashed: true, label: '11分实战' }],
      },
    ],
  },
  'les-drl-08': {
    badge: '球馆训练靶图 · 20 球多球综合抗压循环课',
    subtitle: '「定点 20 球雕动作 → 两点 20 球练连贯 → 全场 15 球抗疲劳」，打造职业级球馆提分密度',
    frames: [
      {
        cue: { shortTitle: '① 阶段1：定点 20 球', tag: '单一后场或网前落点，追求动作 100% 稳定' },
        players: [P(92, 238, '练')],
        opponents: [O(360, 170, '喂')],
        arrows: [{ from: [360, 170], to: [92, 238], color: '#00D68F', label: '连续20球' }],
      },
      {
        cue: { shortTitle: '② 阶段2：前网后底两点', tag: '一网前一底线交替喂球，打通拉吊上网连贯' },
        players: [P(275, 235, '前')],
        opponents: [O(360, 170, '喂')],
        arrows: [
          { from: [360, 170], to: [275, 235], color: '#00D68F' },
          { from: [360, 170], to: [88, 238], color: '#FF6B2C', dashed: true },
        ],
      },
      {
        cue: { shortTitle: '③ 阶段3：全场随机 15 球', tag: '模拟决胜局高压心率检验技术不变形' },
        players: [P(185, 170, '全')],
        opponents: [O(360, 170, '喂')],
        arrows: [
          { from: [360, 170], to: [275, 92], color: '#00D68F', dashed: true },
          { from: [360, 170], to: [82, 92], color: '#FF6B2C', dashed: true },
          { from: [360, 170], to: [82, 245], color: '#60A5FA', dashed: true },
        ],
      },
      {
        cue: { shortTitle: '④ 严格间歇与打卡', tag: '每组歇 90 秒清球补水，练完记入训练日志' },
        players: [P(185, 170, '录')],
        zones: [{ x: 145, y: 135, w: 80, h: 70, color: '#165DFF', label: '90s间歇' }],
      },
    ],
  },
  'les-drl-09': {
    badge: '球馆训练靶图 · 单打半场控点 + 16 平高压实战课',
    subtitle: '先打 2 局「半场单打」磨出极高落点精度，再用「16-16 关键分抢 21」锤炼大心脏赢球能力',
    frames: [
      {
        cue: { shortTitle: '① 半场单打磨前后', tag: '只打半边场地，高远压底 + 吊球贴网比精度' },
        players: [P(165, 220, '我')],
        opponents: [O(460, 220, '友')],
        zones: [{ x: 55, y: 170, w: 510, h: 98.5, color: '#00D68F', label: '半场单打区' }],
      },
      {
        cue: { shortTitle: '② 前 4 拍禁杀拉吊局', tag: '全场单打前 4 拍禁止重杀，逼出四方球耐心' },
        players: [P(180, 170, '拉')],
        opponents: [O(460, 170, '吊')],
        highlightMode: 'singles',
        arrows: [{ from: [180, 170], to: [535, 92], color: '#60A5FA' }, { from: [180, 170], to: [348, 248], color: '#00D68F' }],
      },
      {
        cue: { shortTitle: '③ 16-16 关键分高压局', tag: '直接从 16 平开打抢 21 分，每分当赛点处理' },
        players: [P(200, 212, '16')],
        opponents: [O(415, 125, '16')],
        arrows: [{ from: [200, 212], to: [415, 125], color: '#FF6B2C', label: '关键分抢21' }],
      },
      {
        cue: { shortTitle: '④ 赛后 3 分钟速记复盘', tag: '记录本场主要得分手段与最大丢分弱点' },
        players: [P(185, 170, '盘')],
        zones: [{ x: 350, y: 90, w: 180, h: 160, color: '#165DFF', label: '复盘落点热区' }],
      },
    ],
  },
  'les-drl-10': {
    badge: '球馆训练靶图 · 双打前三拍双倍分 + 轮转实战课',
    subtitle: '通过「前三拍得分记 2 分」与「防转攻得分记 2 分」条件赛，把双打意识直接刻进实战本能',
    frames: [
      {
        cue: { shortTitle: '① 前三拍双倍分赛', tag: '凡发接发前 3 拍抢攻得分记 2 分，杜绝乱挑高' },
        players: [P(225, 200, '甲'), P2(125, 165, '乙')],
        opponents: [O(400, 135, '丙'), O(495, 195, '丁')],
        zones: [{ x: 310, y: 58, w: 110, h: 224, color: '#FF6B2C', label: '前3拍×2分' }],
      },
      {
        cue: { shortTitle: '② 半场连杀连封对抗', tag: '攻方固定前后连续压制 2 分钟，磨合前场封网' },
        players: [P(250, 170, '甲封'), P2(115, 170, '乙杀')],
        opponents: [O(455, 115, '防'), O(455, 225, '防')],
        arrows: [{ from: [115, 170], to: [455, 170], color: '#FF6B2C' }],
      },
      {
        cue: { shortTitle: '③ 结合部喊声专项', tag: '中路来球必须开口喊「我来」否则直接判失分' },
        players: [P(155, 112, '喊!'), P2(155, 228, '乙')],
        zones: [{ x: 130, y: 150, w: 54, h: 40, color: '#00D68F', label: '必喊区' }],
      },
      {
        cue: { shortTitle: '④ 防转攻双倍分决胜', tag: '成功接杀挡网+上网切换转攻得分直接记 2 分！' },
        players: [P(120, 170, '甲后'), P2(252, 175, '乙前')],
        opponents: [O(455, 115, '敌'), O(455, 225, '敌')],
        arrows: [{ from: [120, 170], to: [455, 225], color: '#00D68F', label: '防转攻×2分' }],
      },
    ],
  },
};

/** Fallback cues by DiagramType (safety net only; all 81 lessons are explicitly mapped above) */
export const FALLBACK_CUES: Record<DiagramType, StepCue[]> = {
  court_overview: LESSON_COURT_PLAYS['les-beg-02'].frames.map((f) => f.cue),
  grip_forehand: LESSON_PHOTO_MAP['les-beg-07'].cues,
  grip_backhand: LESSON_PHOTO_MAP['les-beg-08'].cues,
  ready_stance: LESSON_PHOTO_MAP['les-beg-09'].cues,
  serve_trajectory: LESSON_PHOTO_MAP['les-beg-12'].cues,
  overhead_clear: LESSON_PHOTO_MAP['les-str-01'].cues,
  smash_angle: LESSON_PHOTO_MAP['les-adv-01'].cues,
  drop_net: LESSON_PHOTO_MAP['les-str-09'].cues,
  lift_defense: LESSON_PHOTO_MAP['les-str-14'].cues,
  drive_flat: LESSON_PHOTO_MAP['les-str-13'].cues,
  footwork_six_point: LESSON_COURT_PLAYS['les-ftw-11'].frames.map((f) => f.cue),
  footwork_step: LESSON_PHOTO_MAP['les-ftw-06'].cues,
  singles_zone: LESSON_COURT_PLAYS['les-sgl-01'].frames.map((f) => f.cue),
  doubles_attack: LESSON_COURT_PLAYS['les-dbl-02'].frames.map((f) => f.cue),
  doubles_defense: LESSON_COURT_PLAYS['les-dbl-03'].frames.map((f) => f.cue),
  drill_multiball: LESSON_COURT_PLAYS['les-drl-08'].frames.map((f) => f.cue),
};
