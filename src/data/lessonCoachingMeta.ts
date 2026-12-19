import type { DiagramType, Lesson } from '../types/domain';

export interface LessonDeepCoaching {
  gripSpec: string;
  contactPoint: string;
  powerChain: string[];
  whenToUse: string;
  nextShotLink: string;
  threeStageDrills: {
    stage: string;
    task: string;
    passCriteria: string;
  }[];
}

const DEFAULT_BY_DIAGRAM: Record<DiagramType, LessonDeepCoaching> = {
  court_overview: {
    gripSpec: '上场前先熟悉正手握手式与场地界线对应关系',
    contactPoint: '单打看内侧边线 + 最外底线；双打发球看外边线 + 内后发球线',
    powerChain: ['识别发球区奇偶', '判断来球界内外', '明确动态回中基准点', '建立空间距离感'],
    whenToUse: '每场球开赛前 2 分钟热身绕场，确认灯光、风向与边线参照物',
    nextShotLink: '熟悉界线后立刻进入「正手握拍」与「反手握拍」定型练习',
    threeStageDrills: [
      { stage: '① 静态辨线', task: '站在球场中线，逐一用手指指出单打边线、双打发球后线与前发球线', passCriteria: '10 秒内全部指对零犹豫' },
      { stage: '② 走位演练', task: '模拟 0-0 到 5-4 比分，走位演练单双打偶右奇左发球站位', passCriteria: '连续 6 分站位与换位全对' },
      { stage: '③ 落点判断', task: '同伴向底线与边线抛球，口头判断界内/界外后核对第一落点', passCriteria: '10 球判断准确率 ≥ 8 球' },
    ],
  },
  grip_forehand: {
    gripSpec: '正手握手式：虎口 V 字对准窄面斜棱，食指第二指节略上移呈扣扳机状',
    contactPoint: '掌心留出可容一小颗葡萄的空隙，击球前松握，触球刹那后三指骤抓',
    powerChain: ['松握引拍', '小臂内旋', '食指微压引导', '无名指小指骤抓制动'],
    whenToUse: '覆盖正手高远球、杀球、吊球、正手挑球、正手发球等 70% 核心技术',
    nextShotLink: '配合「反手握拍」练习无球手指快速捻动切换',
    threeStageDrills: [
      { stage: '① 握拍自检', task: '伸直持拍臂，眼睛正视拍框应只看到窄边而非大拍面', passCriteria: '连续 10 次放下再拿起均一次到位' },
      { stage: '② 松紧闪动', task: '原地做「松握-瞬间捏紧内旋」空挥，听清脆破风声', passCriteria: '3 组 × 30 次手腕不酸痛、声脆集中' },
      { stage: '③ 颠球定型', task: '用正手握拍连续向上颠球，保持球头稳定落于甜区中央', passCriteria: '单次连续颠球 50 下不落地' },
    ],
  },
  grip_backhand: {
    gripSpec: '反手拇指握拍：大拇指指腹平贴拍柄内侧宽面，其余四指自然并拢轻扣',
    contactPoint: '以大拇指第一指节作为前顶支点，掌心保留回扣空间',
    powerChain: ['手指捻动转柄', '大拇指顶宽面', '小臂短促外旋', '后三指回扣制动'],
    whenToUse: '反手发小球、反手挑球、中场反手平抽挡、追身接杀防守及反手后场摆脱',
    nextShotLink: '打完反手技术后第一时间用手指回捻至中立准备握拍',
    threeStageDrills: [
      { stage: '① 拇指顶推', task: '对着墙面距离 1.5 米做纯反手连续轻抽，感受拇指支点发力', passCriteria: '连续对墙反手抽球 30 拍不掉球' },
      { stage: '② 正反手捻拍', task: '不低头看拍柄，单手用手指快速在正手与反手间捻动切换', passCriteria: '60 秒完成 50 次流畅转换' },
      { stage: '③ 反手挑球实战', task: '同伴抛球至左前场，用反手拇指顶推将球挑至对方底线', passCriteria: '20 球中 16 球过双打后发球线' },
    ],
  },
  ready_stance: {
    gripSpec: '中立偏反手准备握拍（大拇指轻贴内斜棱，正反手均可 0.1 秒切换）',
    contactPoint: '球拍高举于胸前至下巴高度，拍头明显高于手腕，严禁垂拍',
    powerChain: ['双脚宽于肩', '屈膝沉髋提踵', '前脚掌弹性蓄力', '眼神紧锁对手拍面'],
    whenToUse: '每一次发接发前、每一拍击球回中后瞬间进入此姿态',
    nextShotLink: '紧接「启动步」在对手击球瞬间完成分腿落地启动',
    threeStageDrills: [
      { stage: '① 静态定格', task: '对镜保持标准低重心高举拍准备姿势 30 秒，检查脊柱直立不弯腰', passCriteria: '完成 3 组 × 30 秒膝盖不内扣' },
      { stage: '② 听令启动', task: '从准备姿势听同伴口令（左/右/前/后）瞬间迈出第一步', passCriteria: '15 次反应启动无先抬头再弯腰现象' },
      { stage: '③ 对拉回中定格', task: '半场温和对拉，每打完一拍强制回中停顿举拍 0.5 秒', passCriteria: '连续 20 拍全程保持拍头不低于胸口' },
    ],
  },
  serve_trajectory: {
    gripSpec: '正手发球用正手握手式；反手发球用反手拇指顶宽面，手腕保持稳定锁紧',
    contactPoint: '严格低于地面 1.15 米（约肋骨下沿以下），必须先击中软木球托',
    powerChain: ['双脚不踩线站稳', '持球手稳定定位', '一次连续向前挥拍', '发完即举拍封网'],
    whenToUse: '每分回合第 1 拍：双打以反手发 1/5 号内角小球为主，单打以高远/贴网小球结合',
    nextShotLink: '发球离拍瞬间立即将拍头举过胸口，防范对手接发扑推第三拍',
    threeStageDrills: [
      { stage: '① 高度自检', task: '在墙面 1.15m 处贴胶带作高度参照，练习持球与击球点稳定', passCriteria: '连续 20 球零过腰过手违例' },
      { stage: '② 靶心定点发', task: '在对方前发球线 1 号内角与 5 号外角放球筒作为目标靶心', passCriteria: '30 球内贴网落入靶区 ≥ 22 球' },
      { stage: '③ 真假偷后场', task: '每发 4 个贴网小球穿插 1 个完全同动作的反手偷后场平快球', passCriteria: '偷后场落入双打后发球线内不出界' },
    ],
  },
  overhead_clear: {
    gripSpec: '标准正手握手式（反手高远转为反手斜棱顶拇指），引拍松握、击球瞬抓',
    contactPoint: '身体右肩前上方最高点（伸直手臂刚好击中甜区，切忌落到脑后）',
    powerChain: ['右脚蹬地', '转髋展胸倒拍', '顶肘向前上方', '小臂极速内旋鞭打'],
    whenToUse: '后场相持拉吊、压制对手底线、以及被动局面争取宝贵回中时间',
    nextShotLink: '击球随挥后右脚顺势前迈一步迅速回中，盯防对手杀球或吊网前',
    threeStageDrills: [
      { stage: '① 4步分解空挥', task: '默念口令：1架拍→2倒拍→3顶肘内旋→4左下收拍，每天空挥', passCriteria: '3 组 × 30 次挥拍破风声响在最高点' },
      { stage: '② 定点底线互拉', task: '与球友半场互拉高远球，要求全部飞过对方双打后发球线', passCriteria: '连续对拉 20 拍不落地、不掉半场' },
      { stage: '③ 移动退步拉球', task: '中场启动→侧身并步退至底角→蹬转拉底线→立刻回中循环', passCriteria: '3 组 × 15 球保持底线深度不衰减' },
    ],
  },
  smash_angle: {
    gripSpec: '正手握拍微调略偏向内侧增加下压角度，触球瞬间后三指爆发骤紧',
    contactPoint: '比高远球更靠前约 20–30cm 的右前上方最高点，形成陡峭下压夹角',
    powerChain: ['退至球后蓄力', '蹬地收腹反弓', '肩肘带动前挥', '内旋压腕鞭打'],
    whenToUse: '对手挑球深度不足（不到底线两米内）或半场机会球时果断下压得分',
    nextShotLink: '8 成力重杀后重心顺势前压，随时上网抢扑对手被迫挡回的网前球',
    threeStageDrills: [
      { stage: '① 定点杀靶区', task: '在对方中后场直线边线与中路摆标志盘，用 8 成力精准杀击', passCriteria: '3 组 × 15 球下网/出界 ≤ 2 球' },
      { stage: '② 杀上网二拍', task: '后场杀直线→搭档挡网前→立刻两步上网扑球或推压完成得分', passCriteria: '4 组 × 10 轮流畅衔接不脱节' },
      { stage: '③ 重杀+劈杀混合', task: '每 2 拍直线重杀接 1 拍斜线劈杀，训练对手难以预判的落点变化', passCriteria: '动作前期架拍一致、落点分明' },
    ],
  },
  drop_net: {
    gripSpec: '松弛正/反手握拍，靠食指与拇指精细控面，切忌死攥拍柄导致出球发硬',
    contactPoint: '网前抢网带上方最高点；后场吊球保持与高远球完全一致的高前点击球点',
    powerChain: ['提前抢占高点', '手指微松卸力', '拍面斜切球托', '过网即坠举拍盯防'],
    whenToUse: '对手重心偏后场时吊网前；对手网前放球略高或相持时搓放逼迫对手挑高',
    nextShotLink: '放网或搓球后切勿退回底线，保持中前场微压姿势随时抓扑对手挑球',
    threeStageDrills: [
      { stage: '① 卸力接球手感', task: '搭档轻抛球，用拍面轻接卸力让球稳稳停在拍面或贴网翻落', passCriteria: '连续 15 球不弹高超过网带 15cm' },
      { stage: '② 网前近距对放', task: '两人在前发球线内交替搓放与勾对角，比拼贴网过顶质量', passCriteria: '3 组 × 30 拍失误下网率 < 15%' },
      { stage: '③ 吊上网连贯', task: '后场劈吊直线→快速跟进网前抢放或推压底角', passCriteria: '4 组 × 12 轮保证动作一致性' },
    ],
  },
  lift_defense: {
    gripSpec: '默认偏反手握拍迎在身前（覆盖胸腹追身区），正手来球瞬间捻转为正手',
    contactPoint: '身体前侧低中点迎球，切忌等球飞到身体侧面或身后才被动捞球',
    powerChain: ['双脚宽距沉重心', '拍面迎前看球路', '卸力轻挡近网 / 外旋顶深底线', '迅速还原防连杀'],
    whenToUse: '面对对手后场重杀或网前贴网小球被迫起球时，化解进攻并伺机防反',
    nextShotLink: '高质量挡近网后（双打）挡网人顺势上网封网，立刻由防转攻！',
    threeStageDrills: [
      { stage: '① 定点接杀挡网', task: '搭档后场 7 成力连续杀球，专练低重心轻迎卸力把球挡过网即落', passCriteria: '20 球中 15 球落于对方前发球线前' },
      { stage: '② 接杀顶深后场', task: '顺势借力用拇指与前臂外旋将重杀挑回对方后场底线', passCriteria: '20 球中 16 球深过双打后发球线' },
      { stage: '③ 一杀一防自由反击', task: '半场实战攻防，防守方自由切换挡网/分对角/顶后场', passCriteria: '连续防住 5 拍重杀并完成 1 次防反' },
    ],
  },
  drive_flat: {
    gripSpec: '高举拍中立握拍，正反手靠手指瞬时捻动无缝切换，手柄绝不握死',
    contactPoint: '胸前至肩部高度的身前 30cm 处，早截早打抢在球下落前出手',
    powerChain: ['半蹲低重心', '极短紧凑引拍', '前臂内/外旋+手指爆发', '击球即还原举拍'],
    whenToUse: '双打中前场快速平抽压制、接发抢推对手两腰及反手底角空档',
    nextShotLink: '平抽逼出对手半高球瞬间立刻压上网前扑死，或顺势后撤重杀',
    threeStageDrills: [
      { stage: '① 对墙高速平抽', task: '距墙 2 米高举拍连续平抽，强迫缩小引拍幅度并加快挥速', passCriteria: '3 组 × 60 秒无中断、拍头不垂' },
      { stage: '② 两人中场平抽挡', task: '双人中场面对面高速平抽，规定不准挑高球比拼连续压制', passCriteria: '单回合连续平抽 ≥ 25 拍' },
      { stage: '③ 抢网推两底角', task: '网前抢与网顶齐平来球，交替手指爆发平推直线与斜线底角', passCriteria: '20 球中 15 球平快越顶落底线内' },
    ],
  },
  footwork_six_point: {
    gripSpec: '移动全程保持标准准备握拍与高举拍姿态，绝不边跑边垂拍甩手',
    contactPoint: '脚到手到：最后一步弓箭步或蹬转落地刹那恰好与挥拍击球点重合',
    powerChain: ['对手触球瞬间启动步', '并步/交叉快速到位', '弓箭步或蹬转击球', '立刻弹回动态中心'],
    whenToUse: '覆盖全场左前、右前、左中、右中、正手后、头顶/反手后六大核心区域',
    nextShotLink: '每跑完一点必须做完整挥拍动作并立即踩回动态回中点',
    threeStageDrills: [
      { stage: '① 固定六点米字步', task: '按 1→2→3→4→5→6 顺序从中心出发，每点到位完整挥拍回中', passCriteria: '4 组 × 完整 6 点，全程膝不内扣' },
      { stage: '② 随机指点反应步', task: '搭档随机用手势指向任意点位，听令执行启动步与快速到位', passCriteria: '3 组 × 45 秒反应无卡顿' },
      { stage: '③ 全场多球衔接', task: '结合真实喂球打满 18–20 球全场移动，检验疲劳下动作不变形', passCriteria: '完成 4 组 × 20 球全程保质回中' },
    ],
  },
  footwork_step: {
    gripSpec: '启动与移动第一步同步完成侧身架拍或前伸举拍，切忌到位再抬手',
    contactPoint: '上网右脚（持拍腿）脚跟先着地过渡全脚掌，膝盖严格与脚尖同向且不过脚尖',
    powerChain: ['前脚掌弹性启动', '近用并步 / 远用交叉', '脚跟制动或蹬转剪刀跳', '借反作用力回中'],
    whenToUse: '所有单双打移动的底层发力与护膝制动基础',
    nextShotLink: '练熟单项步法后立即串联进入「六点米字步法」综合跑位',
    threeStageDrills: [
      { stage: '① 慢动作护膝定格', task: '上网跨出弓箭步停顿 2 秒，自检脚跟先着地、膝盖不超脚尖、上身挺直', passCriteria: '3 组 × 12 次动作 100% 规范' },
      { stage: '② 边线水平并步', task: '沿中场左右边线做低重心水平并步折返，保持头部高度平稳不上下颠', passCriteria: '4 组 × 30 秒高速折返不绊脚' },
      { stage: '③ 后场剪刀蹬转', task: '侧身退两步→右脚蹬地空中换脚挥拍→左脚先落右脚前迈回中', passCriteria: '3 组 × 15 次落地不后仰踉跄' },
    ],
  },
  singles_zone: {
    gripSpec: '根据来球主动或被动状态灵活切换正反手，相持阶段以稳控落点优先',
    contactPoint: '尽量在身体前上方高点处理球，压低对手反应时间并封堵直线回球',
    powerChain: ['动态回中预判', '四方球拉吊消耗', '识别对手失衡半场球', '果断一拍突击上网'],
    whenToUse: '单打全场对抗：用前后 13.4m 与左右大对角调度撕开对手防线',
    nextShotLink: '每打出一拍立刻按「打高偏后回中、放网偏前回中」动态微调站位',
    threeStageDrills: [
      { stage: '① 半场单打控点', task: '只用半边单打场地对抗，专磨前后场高远深度与网前小球精度', passCriteria: '打满 2 局 15 分，非受迫失误 ≤ 4 次' },
      { stage: '② 前4拍禁杀拉吊局', task: '全场单打规定每回合前 4 拍禁止重杀，逼出四方球拉吊与控网耐心', passCriteria: '完成 1 局 21 分，形成清晰突击得分' },
      { stage: '③ 16平关键分高压赛', task: '直接从 16-16 开打抢 21 分，演练关键分最稳发接发与核心套路', passCriteria: '每周 5 局高压局复盘得失原因' },
    ],
  },
  doubles_attack: {
    gripSpec: '前场全程高举拍偏反手预备封网；后场正手握拍随时连贯下压重杀/劈吊',
    contactPoint: '前场抢网带以上高点短促扑压；后场优先打直线与对方两人中路结合部',
    powerChain: ['发接发抢前3拍', '瞬间落位前后进攻', '后场重杀/软吊做球', '前场封网收割或流畅轮转'],
    whenToUse: '只要本方未起高球、发小球或抓到网前先手，立刻坚决形成前后进攻阵型',
    nextShotLink: '后场顺势杀上网时，原前场搭档敏锐沿另一侧流畅后撤完成补位轮转',
    threeStageDrills: [
      { stage: '① 前三拍双倍分局', task: '正常双打 21 分，凡第 1–4 拍内抢网或推压直接得分记 2 分', passCriteria: '本方接发不盲目挑高，抢网率 ≥ 70%' },
      { stage: '② 半场连续杀封', task: '固定前后站位面对防守方连续进攻，前场绝不回头、专抓平球与挡网', passCriteria: '4 组 × 2 分钟保持高压连贯不撞拍' },
      { stage: '③ 轮转补位实战', task: '刻意演练后场吊/杀上网 + 前场撤后接管后场的圆弧轮转配合', passCriteria: '每局流畅完成 ≥ 3 次无缝前后轮转' },
    ],
  },
  doubles_defense: {
    gripSpec: '双人中后场低重心反手预备握拍，覆盖追身与胸前；赛前约定中路结合部球权',
    contactPoint: '身体正前方迎球卸力，切忌退至底线死站或站直仰身被动挨打',
    powerChain: ['起高球1秒退平行', '正手侧喊声管中路', '接杀高质量挡近网', '谁挡谁跟进瞬间转进攻'],
    whenToUse: '本方被迫起高球给对手后场进攻时，第一时间拉开左右平行防线',
    nextShotLink: '一旦挡出贴网球或抽压迫使对手起球，挡网人立刻前压上网切换为前后进攻！',
    threeStageDrills: [
      { stage: '① 起高退防落位', task: '只要本方挑高球，前场搭档 1 秒内迅速退至直线或斜线中场落位平行', passCriteria: '连续 15 回合无前场呆站原地漏空档' },
      { stage: '② 喊声结合部防撞拍', task: '对手专杀两人中路结合部，规定每球必须先开口喊「我来」再接球', passCriteria: '20 球零撞拍、零互相谦让漏球' },
      { stage: '③ 挡网防转攻专项', task: '防守方接杀挡网后立刻由挡网人前压封网、搭档退后场完成反杀', passCriteria: '3 组 × 15 分防转攻得分记双倍' },
    ],
  },
  drill_multiball: {
    gripSpec: '高强度疲劳下依然严守握拍松紧转换与高举拍纪律，动作变形即刻暂停',
    contactPoint: '坚持「先到位、留半臂空间、再高点击球」，不追着球用肚子顶球',
    powerChain: ['明确单组训练主题', '每组15–20球高强度', '组间歇60–90秒补水', '清场防踩球防扭伤'],
    whenToUse: '每周 1–2 次球馆专项提分训练，短时间内高密度雕刻动作肌肉记忆',
    nextShotLink: '练完立刻在「个人中心 → 训练日志」打卡记录组数、时长与薄弱环节',
    threeStageDrills: [
      { stage: '① 定点定型多球', task: '单一落点连续 20 球打磨核心动作发力链，追求动作 100% 一致', passCriteria: '2 组 × 20 球落点合格率 ≥ 80%' },
      { stage: '② 两点连贯多球', task: '前网后底或左右两点交替喂球，强化步法与击球无缝衔接', passCriteria: '2 组 × 20 球每拍均回中启动' },
      { stage: '③ 全场随机抗压', task: '模拟决胜局疲劳状态全场六点随机喂球，检验实战上限', passCriteria: '2 组 × 15 球清场安全零滑倒' },
    ],
  },
};

const LESSON_OVERRIDES: Partial<Record<string, Partial<LessonDeepCoaching>>> = {
  'les-beg-06': {
    gripSpec: '重点认识八棱手柄的宽面、窄面与斜棱（正反手精准握拍的天然标尺）',
    contactPoint: '拍面中心偏上约 2–3cm 处的「甜区」是弹性最大、最省力且不震手的击球点',
    powerChain: ['选 4U 平衡全碳拍', '新手穿 22–24 磅耐打线', '缠防滑平面手胶', '断线立即十字剪线护框'],
    whenToUse: '选购第一支球拍、首次穿线或更换手胶前必看',
    nextShotLink: '认识八棱手柄结构后，立即进入第 7 课「正手握拍」实操！',
  },
  'les-beg-11': {
    gripSpec: '标准正手握手式，左手轻捏球毛中部前伸，右手向右侧后下方自然引拍',
    contactPoint: '身体右前下方、严格低于 1.15m 规则线，松手垂直落球后内旋挥拍击中球托',
    powerChain: ['左脚在前侧身站', '自然松手不抛球', '右脚蹬转送髋', '内旋闪腕随挥至左肩'],
    whenToUse: '单打发球核心技术：发出又高又深直压对方单打底线的高远发球',
  },
  'les-beg-12': {
    gripSpec: '标准反手握拍（大拇指顶住宽面），肘部自然微抬离开躯干',
    contactPoint: '胸腹下方严格低于 1.15m 处，左手捏羽毛顶端使球托正对拍面中心',
    powerChain: ['重心压在前脚', '手腕锁稳不乱甩', '小臂短促平稳前推', '发完即举拍封网'],
    whenToUse: '现代双打与单打主流发球：80% 发贴网 1/5 号位小球 + 20% 同动作偷后场',
  },
  'les-str-02': {
    gripSpec: '反手握拍微调：大拇指指腹顶在内侧斜棱与宽面之间，更利背身爆发转腕',
    contactPoint: '身体背对球网时右肩侧上方高点，依靠抬肘亮背创造完整加速行程',
    powerChain: ['右脚交叉到位背对网', '抬高右肘亮背蓄力', '小臂骤然外旋+拇指顶', '击球瞬间突然制动收力'],
    whenToUse: '头顶正手来不及绕头时的极限反手底角解围（能正手绕头优先正手）',
  },
  'les-str-04': {
    gripSpec: '与正手高远球 100% 一致的侧身架拍握拍，只在触球前最后 15cm 瞬间切击收力',
    contactPoint: '比高远球略微靠前的高点，用拍面轻切球托右侧（劈吊）或轻收力（轻吊）',
    powerChain: ['高吊杀同源架拍', '加速挥拍迷惑对手', '触球瞬间斜切减速', '球贴网带坠落前发球线'],
    whenToUse: '对手被高远球压退至底线重心偏后时，突然吊网前撕裂前后防线',
  },
  'les-str-06': {
    gripSpec: '正手握拍松握预备，缩短引拍幅度，依靠手指骤然抓紧拍柄释放瞬时爆发力',
    contactPoint: '高点击球点略靠前，出手极快不大幅后仰，保证落点尖且不破坏自身重心',
    powerChain: ['高点紧凑架拍', '小臂短促内旋', '后三指爆发点抓制动', '零延迟跟进上网'],
    whenToUse: '单打拉吊中抓对手站位微偏或体能下降时的突然突击得分',
  },
  'les-str-10': {
    gripSpec: '手指极致放松的正/反手握拍，靠手腕微托与拍面 35° 斜切制造强烈旋转',
    contactPoint: '网带上沿高点，手臂充分前伸贴近球网缩短飞行距离',
    powerChain: ['两步上网抢高点', '松指轻贴球托底部', '35° 斜向轻快切削', '球体翻滚紧贴网顶下坠'],
    whenToUse: '网前主动对抗逼迫对手无法回放、只能低点挑高球送出后场杀球机会',
  },
  'les-str-11': {
    gripSpec: '架拍动作与放直线、挑后场完全一致，触球瞬间转腕切击球托侧面送向对角',
    contactPoint: '网前高点（球点过低时切忌强行勾对角，极易下网）',
    powerChain: ['假装放直线诱导对手', '高点内收/外展拍面', '轻巧切送对角网前角', '立即向对侧中前场补位'],
    whenToUse: '对手重兵扑抢直线网前、另一侧前场暴露大空档时一拍致命调动',
  },
  'les-ftw-05': {
    gripSpec: '侧身退步同时完成正手架拍，重心压在后侧右脚蓄力',
    contactPoint: '空中双腿剪刀交换至最高点瞬间完成高远/吊/杀鞭打',
    powerChain: ['右脚爆发蹬地腾空', '空中剪刀前后换脚', '最高点转体击球', '左脚先落右脚前迈回中'],
    whenToUse: '后场正手与头顶区主动进攻，既加力又省下 1 步宝贵的回中时间',
  },
};

export function getLessonDeepCoaching(lesson: Lesson): LessonDeepCoaching {
  const base = DEFAULT_BY_DIAGRAM[lesson.diagramType];
  const ov = LESSON_OVERRIDES[lesson.lesson_id];
  return ov ? { ...base, ...ov } : base;
}
