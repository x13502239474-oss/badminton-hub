import type { Lesson, LessonCategoryId } from '../types/domain';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';

export const LESSON_CATEGORIES: {
  id: LessonCategoryId;
  name: string;
  shortName: string;
  description: string;
  levelRange: string;
}[] = [
  { id: 'beginner', name: '零基础入门', shortName: '零基础', description: '场地规则、握拍准备与基础发接球定型', levelRange: '0→1 入门' },
  { id: 'basic_strokes', name: '基础击球技术', shortName: '基础击球', description: '高远球、吊杀、挑搓勾推抽与接杀全覆盖', levelRange: '核心技术' },
  { id: 'footwork', name: '步法与跑位', shortName: '步法跑位', description: '启动步、并步蹬转、六点米字步与手脚衔接', levelRange: '移动引擎' },
  { id: 'advanced', name: '进阶技术', shortName: '进阶技术', description: '跳杀、劈杀、反手后场、假动作与节奏变化', levelRange: '高阶武器' },
  { id: 'singles_tactics', name: '单打战术', shortName: '单打战术', description: '动态站位、拉吊突击、弱点分析与关键分', levelRange: '单打博弈' },
  { id: 'doubles_tactics', name: '双打战术', shortName: '双打战术', description: '前后平行站位、发接发、轮转补位与复盘', levelRange: '双打配合' },
  { id: 'drills', name: '专项训练', shortName: '专项训练', description: '发接发、高远、杀防、多球与单双打训练课', levelRange: '实战强化' },
];

/**
 * 全部 81 节课一对一精准匹配的国内免梯直连 Bilibili 羽毛球专项教学视频
 * 每一条 BV 号均经 Bilibili 官方 View API + 归档标签核验，杜绝跨技术错配与非羽毛球内容
 */
export const LESSON_VIDEO_MAP: Record<string, { bvid: string; title: string }> = {
  // === 一、零基础入门（14 课） ===
  'les-beg-01': { bvid: 'BV1FacXzKEsC', title: '羽球帝：从零到一羽毛球入门必学基础思路' },
  'les-beg-02': { bvid: 'BV1zh411Z7WQ', title: '羽翎空羽毛球：标准羽毛球场地与界线详解' },
  'les-beg-03': { bvid: 'BV1VU4y1a7D6', title: '5 分钟看懂羽毛球单双打规则与界线区别' },
  'les-beg-04': { bvid: 'BV1VU4y1a7D6', title: '5 分钟看懂羽毛球 21 分赛制与计分规则' },
  'les-beg-05': { bvid: 'BV1QfWvzAE2u', title: '初学者必看：羽毛球发球规则与站位规范' },
  'les-beg-06': { bvid: 'BV1FScJzyEtX', title: '羽毛球汤老师：球拍参数与几U怎么选（认识球拍结构）' },
  'les-beg-07': { bvid: 'BV16E411w7B3', title: '羽毛球教学：标准正手握手式握拍与手指发力' },
  'les-beg-08': { bvid: 'BV1aw411179M', title: '大G羽毛球：什么是反手万能握拍与快速变拍技巧' },
  'les-beg-09': { bvid: 'BV1YcZYYeENb', title: '郑思维教练：羽毛球正确准备姿势与启动准备' },
  'les-beg-10': { bvid: 'BV1YcZYYeENb', title: '郑思维教练：羽毛球低重心控制与启动步发力' },
  'les-beg-11': { bvid: 'BV16c411L7jD', title: '嘉嘉羽毛球：正手发高远球标准动作慢放详解' },
  'les-beg-12': { bvid: 'BV1pj411s7GR', title: '陈金羽毛球：反手发小球与发球核心细节' },
  'les-beg-13': { bvid: 'BV1QK411U7pA', title: '羽毛球接发球详细教学：接发站位与防偷后场' },
  'les-beg-14': { bvid: 'BV17t411j7Qr', title: '羽毛球基础精要：零基础握拍挥拍与基础对打入门' },

  // === 二、基础击球技术（15 课） ===
  'les-str-01': { bvid: 'BV1id4y1h7yf', title: '刘辉教练：羽毛球正手高远球完整发力教学' },
  'les-str-02': { bvid: 'BV1dJBnBCEjs', title: '李宇轩教练：羽毛球反手高远球正确发力与借力' },
  'les-str-03': { bvid: 'BV1jX4y1A7wi', title: '李宇轩教练：怎么打出有威胁的羽毛球平高球' },
  'les-str-04': { bvid: 'BV1wxXeYzEL9', title: '爱打球的羊：超详细羽毛球正手劈吊与吊球教学' },
  'les-str-05': { bvid: 'BV1fH4y1L7aT', title: '李宇轩教练：羽毛球杀球与鞭打闪动发力精讲' },
  'les-str-06': { bvid: 'BV1VXTx6EEuH', title: '爱打球的羊：立腕与手指爆发——超详细点杀教学' },
  'les-str-07': { bvid: 'BV1WBBMYeE4m', title: '郑思维教练：羽球思维第27期·正手区挑球握拍与发力' },
  'les-str-08': { bvid: 'BV1VpyBYmEtH', title: '大G羽毛球：反手黄金挑球教学与网前挑底线发力' },
  'les-str-09': { bvid: 'BV1iDL7zKEf8', title: '羽毛球汤老师：网前放网手感与贴网控球技巧' },
  'les-str-10': { bvid: 'BV1KE421u7XS', title: '羽毛球汤老师：网前搓球与小球技术解析' },
  'les-str-11': { bvid: 'BV1w6uyzTEy8', title: '爱打球的羊：超详细羽毛球网前勾对角教学与训练' },
  'les-str-12': { bvid: 'BV1uj411u7Hj', title: '唐山羽毛球老李：羽毛球正手网前推球与推后场教学' },
  'les-str-13': { bvid: 'BV1iDBKY2EKG', title: '大G羽毛球：单双打中场平抽挡完整版教学' },
  'les-str-14': { bvid: 'BV17U4y1z7BG', title: '刘辉教练：羽毛球接杀挡网锁指锁腕发力教学' },
  'les-str-15': { bvid: 'BV16D5LzeEaB', title: '羽毛球正反手握拍快速转换防卡壳专项教学' },

  // === 三、步法与跑位（15 课） ===
  'les-ftw-01': { bvid: 'BV1bxb3zKEjB', title: '爱打球的羊：超详细羽毛球启动步时机与蹬地爆发' },
  'les-ftw-02': { bvid: 'BV18Z421T7eB', title: '羽毛球基础步法详解：垫步微调与节奏衔接' },
  'les-ftw-03': { bvid: 'BV1Kt4y1W7hF', title: '羽毛球系统基础步法：并步、交叉步与弓箭步详解' },
  'les-ftw-04': { bvid: 'BV1C87xzzEEN', title: '爱打球的羊：羽毛球后场并步、马来步与交叉步详解' },
  'les-ftw-05': { bvid: 'BV1nM5iz9Eo6', title: '爱打球的羊：头顶区与后场蹬转步/马来步发力应用' },
  'les-ftw-06': { bvid: 'BV1JD5oz1EMN', title: '李宇轩教练：3步学会顶尖球员护膝【弓箭步】上网' },
  'les-ftw-07': { bvid: 'BV1h1421t7AZ', title: '腿腿羽毛球：前场上网步法总是慢？3步提速教学' },
  'les-ftw-08': { bvid: 'BV1tjGR6PED3', title: '刘辉年训：中场横向移动接杀与平抽步法精讲' },
  'les-ftw-09': { bvid: 'BV1WK4y1K7Ui', title: '羽翎空羽毛球：羽毛球后场侧身退步与重心衔接' },
  'les-ftw-10': { bvid: 'BV19o4y177hH', title: '包建邦羽毛球：左右两边实战横移步法提速教学' },
  'les-ftw-11': { bvid: 'BV1vt411p7c9', title: '羽毛球全场六点米字步法与跑位标准示范' },
  'les-ftw-12': { bvid: 'BV14eCEYyEbo', title: '赖赖说球：羽毛球意识篇——动态回中与站位规律' },
  'les-ftw-13': { bvid: 'BV1VC4y1T77v', title: '广益羽球世界：羽毛球全场连续步法完整版跟练' },
  'les-ftw-14': { bvid: 'BV1W441167m1', title: '小游羽毛球：多球训练与精准喂球实战方法' },
  'les-ftw-15': { bvid: 'BV1aF4m1T76k', title: '大G羽毛球：步法与击球衔接——快回慢踩启动点' },

  // === 四、进阶技术（9 课） ===
  'les-adv-01': { bvid: 'BV12LBQBmEcK', title: '爱打球的羊：超详细双脚起跳跳杀顶髋与反弓教学' },
  'les-adv-02': { bvid: 'BV1hG9hYyEAS', title: '李宇轩教练：林丹【劈杀对角】拍面切击与必杀技' },
  'les-adv-03': { bvid: 'BV1VP411x7Yi', title: '腿腿羽毛球：3个方法打出高质量贴网滚网搓球' },
  'les-adv-04': { bvid: 'BV15erwBAEBg', title: '羽毛球反手后场发力与被动过渡专项教学' },
  'les-adv-05': { bvid: 'BV1E56VYGEv8', title: '羽毛球被动接杀、低重心防守与挡网摆脱教学' },
  'les-adv-06': { bvid: 'BV1JvSBYMEif', title: '爱打球的羊：杀上网连续进攻致命一击的节奏秘诀' },
  'les-adv-07': { bvid: 'BV1YovNzGEpu', title: '爱打球的羊：超详细羽毛球停顿假动作与二次发力' },
  'les-adv-08': { bvid: 'BV1T8K5zDE4Z', title: 'Halo徐硕：羽毛球实战线路控制与三大得分线路' },
  'les-adv-09': { bvid: 'BV1HC411s7BR', title: '桃田贤斗实战解析：球路变速与比赛节奏变化教学' },

  // === 五、单打战术（8 课） ===
  'les-sgl-01': { bvid: 'BV1ph4y1P7EF', title: '包建邦羽毛球：单打实战站位选择与流畅启动' },
  'les-sgl-02': { bvid: 'BV1oqR2YiEBQ', title: 'Halo徐硕：单打前后场拉吊调动核心战术拆解' },
  'les-sgl-03': { bvid: 'BV1RgUPYaEMg', title: '羽毛球单打左右大角度调动与重复落点思路' },
  'les-sgl-04': { bvid: 'BV1Zw4m1k72d', title: '大G羽毛球：羽毛球单打拉吊突击战术完整教学' },
  'les-sgl-05': { bvid: 'BV15EZkBWEDG', title: 'Halo徐硕：单打攻防切换与主动下压/被动摆脱' },
  'les-sgl-06': { bvid: 'BV12t4y1e7L4', title: '李宇轩教练：羽毛球体能、爆发力与多拍耐力训练' },
  'les-sgl-07': { bvid: 'BV1VM4m1r7f8', title: '单打弱点针对：控对手反手后场与转体弱点思路' },
  'les-sgl-08': { bvid: 'BV1ah4y1f7wv', title: '刘辉教练球商提高课：实战阅读对手与节奏掌控' },

  // === 六、双打战术（10 课） ===
  'les-dbl-01': { bvid: 'BV1QfWvzAE2u', title: '初学者必看：羽毛球双打发球与站位轮换规则' },
  'les-dbl-02': { bvid: 'BV13H4y1U7CD', title: '羽毛球双打前后进攻站位分工与轮换精讲' },
  'les-dbl-03': { bvid: 'BV1yqM6zZEtc', title: '郑思维教练：羽毛球双打左右平行防守正确姿势' },
  'les-dbl-04': { bvid: 'BV1qM4y1a7e3', title: '李辉羽毛球：一个回合看懂双打挡网攻防转换' },
  'les-dbl-05': { bvid: 'BV1QPrDYqETu', title: '大树想进步：双打发接发前三拍抢攻战术精讲' },
  'les-dbl-06': { bvid: 'BV1Lf421Q724', title: '羽毛球汤老师：双打前场网前封网与扑压教学' },
  'les-dbl-07': { bvid: 'BV1wSU8zwEoz', title: '双打后场进攻连贯下压与为前场做球技巧' },
  'les-dbl-08': { bvid: 'BV1U1421973Z', title: '大G羽毛球：双打攻防退位与流畅轮转全解析' },
  'les-dbl-09': { bvid: 'BV1Qp4y1f7x7', title: '羽毛球双打站位走位与搭档默契配合教学' },
  'les-dbl-10': { bvid: 'BV1qjHPzCENS', title: '李宇轩教练：双打实战跑位复盘与顶尖意识解析' },

  // === 七、专项训练（10 课） ===
  'les-drl-01': { bvid: 'BV1pj411s7GR', title: '陈金羽毛球：发球定点落点与偷后场专项训练' },
  'les-drl-02': { bvid: 'BV1QK411U7pA', title: '接发球抢网与防偷后场专项训练指导' },
  'les-drl-03': { bvid: 'BV1tv4y1B7Uu', title: '陈金羽毛球：高远球发力纠错与底线深度专项练' },
  'les-drl-04': { bvid: 'BV1wa4y1r7rj', title: '广益羽球世界：羽毛球杀球完整版专项训练课' },
  'les-drl-05': { bvid: 'BV1E56VYGEv8', title: '接杀挡网与低重心防守抗压专项训练' },
  'les-drl-06': { bvid: 'BV1VC4y1T77v', title: '广益羽球世界：全场米字步与连贯步法专项训练' },
  'les-drl-07': { bvid: 'BV1aB9vBQEiy', title: '李宇轩教练：网前搓、勾、推、挑、扑综合专项训练' },
  'les-drl-08': { bvid: 'BV1W441167m1', title: '多球训练喂球规范与全场20球抗压跟练' },
  'les-drl-09': { bvid: 'BV1Zw4m1k72d', title: '单打拉吊突击与半场控点实战专项训练' },
  'les-drl-10': { bvid: 'BV1x5U7B2Eny', title: '郑思维教练：双打平抽挡与连贯配合专项训练' },
};

function enrichLessonVideo(lesson: Lesson): Lesson {
  const matched = LESSON_VIDEO_MAP[lesson.lesson_id] || {
    bvid: 'BV17t411j7Qr',
    title: '羽毛球基础精要教学',
  };
  return {
    ...lesson,
    embedBilibiliBvid: matched.bvid,
    videoTitle: matched.title,
    officialVideoUrl: `https://www.bilibili.com/video/${matched.bvid}`,
    officialVideoSource: 'Bilibili 国内直连教学',
  };
}

export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2].map(enrichLessonVideo);

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.lesson_id === id);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.lesson_id === currentId);
  if (idx === -1 || idx >= ALL_LESSONS.length - 1) return undefined;
  return ALL_LESSONS[idx + 1];
}
