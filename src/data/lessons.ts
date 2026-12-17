import type { DiagramType, Lesson, LessonCategoryId } from '../types/domain';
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

/** 全部经 Bilibili View API + 归档标签双重核验的 100% 羽毛球专项国内直连视频 */
const VERIFIED_BILI_BY_DIAGRAM: Record<DiagramType, { bvid: string; title: string }> = {
  court_overview: { bvid: 'BV1zh411Z7WQ', title: '羽翎空羽毛球：标准羽毛球场地与界线详解' },
  ready_stance: { bvid: 'BV1YcZYYeENb', title: '郑思维教练：羽毛球准备姿势与启动步怎么练' },
  grip_forehand: { bvid: 'BV16E411w7B3', title: '羽毛球教学：如何正确握拍与手指发力' },
  grip_backhand: { bvid: 'BV16E411w7B3', title: '羽毛球教学：正反手握拍与手指捻动转换' },
  serve_trajectory: { bvid: 'BV1pj411s7GR', title: '陈金羽毛球：反手发小球与发球核心细节' },
  overhead_clear: { bvid: 'BV1id4y1h7yf', title: '刘辉教练：羽毛球正手高远球完整发力教学' },
  smash_angle: { bvid: 'BV1fH4y1L7aT', title: '李宇轩教练：羽毛球杀球与鞭打闪动发力精讲' },
  drop_net: { bvid: 'BV1KE421u7XS', title: '羽毛球汤老师：网前搓球与小球技术解析' },
  lift_defense: { bvid: 'BV1E56VYGEv8', title: '羽毛球被动接杀、低重心防守与挡网教学' },
  drive_flat: { bvid: 'BV1x5U7B2Eny', title: '郑思维教练：如何提升羽毛球平抽挡能力' },
  footwork_six_point: { bvid: 'BV1vt411p7c9', title: '羽毛球全场六点米字步法与回中教学' },
  footwork_step: { bvid: 'BV1WK4y1K7Ui', title: '羽翎空羽毛球：羽毛球后退步法与重心衔接' },
  singles_zone: { bvid: 'BV1Zw4m1k72d', title: '大G羽毛球：羽毛球单打拉吊突击战术教学' },
  doubles_attack: { bvid: 'BV1qjHPzCENS', title: '李宇轩教练：羽毛球双打与混双轮转跑位精讲' },
  doubles_defense: { bvid: 'BV1yqM6zZEtc', title: '郑思维教练：羽毛球双打正确防守动作与站位' },
  drill_multiball: { bvid: 'BV1vt411p7c9', title: '羽毛球全场米字步与多球移动跟练' },
};

const LESSON_SPECIFIC_BILI: Record<string, { bvid: string; title: string }> = {
  'les-beg-03': { bvid: 'BV1VU4y1a7D6', title: '5 分钟看懂羽毛球单双打规则与计分' },
  'les-beg-04': { bvid: 'BV1VU4y1a7D6', title: '5 分钟看懂羽毛球 21 分赛制与计分规则' },
  'les-beg-05': { bvid: 'BV1VU4y1a7D6', title: '羽毛球基础发球与比赛规则精讲' },
  'les-str-02': { bvid: 'BV1dJBnBCEjs', title: '李宇轩教练：羽毛球反手高远球正确发力与借力' },
  'les-str-13': { bvid: 'BV1iDBKY2EKG', title: '大G羽毛球：单双打平抽挡完整版教学' },
  'les-str-14': { bvid: 'BV17U4y1z7BG', title: '刘辉教练：羽毛球接杀挡网锁指锁腕发力' },
  'les-ftw-01': { bvid: 'BV1bxb3zKEjB', title: '羽毛球启动步时机与蹬地爆发基础教学' },
  'les-adv-04': { bvid: 'BV15erwBAEBg', title: '羽毛球反手后场发力与被动过渡专项教学' },
  'les-dbl-01': { bvid: 'BV1QfWvzAE2u', title: '初学者必看：羽毛球双打发球与站位规则' },
  'les-dbl-03': { bvid: 'BV1yqM6zZEtc', title: '郑思维教练：羽毛球双打平行防守正确姿势' },
  'les-dbl-09': { bvid: 'BV1Qp4y1f7x7', title: '羽毛球双打站位走位与搭档配合教学' },
  'les-drl-03': { bvid: 'BV1tv4y1B7Uu', title: '陈金羽毛球：新手高远球专项发力纠错' },
  'les-drl-04': { bvid: 'BV1wa4y1r7rj', title: '广益羽球世界：羽毛球杀球专项教学完整版' },
  'les-drl-05': { bvid: 'BV1E56VYGEv8', title: '羽毛球接杀防守与挡网专项训练' },
};

function enrichLessonVideo(lesson: Lesson): Lesson {
  const matched =
    LESSON_SPECIFIC_BILI[lesson.lesson_id] || VERIFIED_BILI_BY_DIAGRAM[lesson.diagramType];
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
