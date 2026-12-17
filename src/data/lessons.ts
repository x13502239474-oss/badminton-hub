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

/** 经过实测验证的真实公开 Bilibili 教学视频 BV 号（支持站内 iframe 直连播放） */
const VERIFIED_BILI_BY_DIAGRAM: Record<DiagramType, { bvid: string; title: string }> = {
  grip_forehand: { bvid: 'BV16E411w7B3', title: '正确握拍与手指发力细节示范（站内播放）' },
  grip_backhand: { bvid: 'BV16E411w7B3', title: '正反手握拍与手指捻动转换示范（站内播放）' },
  serve_trajectory: { bvid: 'BV1pj411s7GR', title: '陈金教练：反手发小球与发球规则精讲' },
  overhead_clear: { bvid: 'BV1id4y1h7yf', title: '刘辉教练：正手高远球完整发力动作教学' },
  smash_angle: { bvid: 'BV1fH4y1L7aT', title: '李宇轩教练：暴力杀球与鞭打闪动发力精讲' },
  drop_net: { bvid: 'BV1KE421u7XS', title: '汤老师：网前搓放与吊球细腻手感解析' },
  lift_defense: { bvid: 'BV1E56VYGEv8', title: '羽毛球被动接杀、挡网与挑球防守教学' },
  drive_flat: { bvid: 'BV17U4y1z7BG', title: '刘辉教练：中前场平抽挡与手指锁定发力' },
  footwork_six_point: { bvid: 'BV1vt411p7c9', title: '全场六点米字步法与启动步核心教学' },
  footwork_step: { bvid: 'BV1WK4y1K7Ui', title: '羽毛球步法启动、后退与弓箭步衔接示范' },
  singles_zone: { bvid: 'BV1Zw4m1k72d', title: '羽毛球单打拉吊突击与四方球战术教学' },
  doubles_attack: { bvid: 'BV1qjHPzCENS', title: '李宇轩教练：双打与混双进攻轮转跑位精讲' },
  doubles_defense: { bvid: 'BV1fC4y1177J', title: '双打发接发、防守站位与搭档手势配合' },
  drill_multiball: { bvid: 'BV1vt411p7c9', title: '米字步与多球步法连续移动跟练' },
  ready_stance: { bvid: 'BV1tv4y1B7Uu', title: '陈金教练：新手准备姿势与基础发力入门' },
  court_overview: { bvid: 'BV1tv4y1B7Uu', title: '陈金教练：羽毛球新手系统入门指南' },
};

const LESSON_SPECIFIC_BILI: Record<string, { bvid: string; title: string }> = {
  'les-str-02': { bvid: 'BV1dJBnBCEjs', title: '李宇轩教练：反手高远球正确发力与借力教学' },
  'les-adv-04': { bvid: 'BV15erwBAEBg', title: '反手后场发力与被动过渡专项教学' },
  'les-drl-04': { bvid: 'BV1wa4y1r7rj', title: '杀球专项训练完整版示范' },
  'les-drl-05': { bvid: 'BV1E56VYGEv8', title: '接杀防守与挡网专项训练示范' },
  'les-dbl-01': { bvid: 'BV1fC4y1177J', title: '双打基础规则、发接发与手势配合' },
};

function enrichLessonVideo(lesson: Lesson): Lesson {
  const matched =
    LESSON_SPECIFIC_BILI[lesson.lesson_id] || VERIFIED_BILI_BY_DIAGRAM[lesson.diagramType];
  return {
    ...lesson,
    embedBilibiliBvid: matched.bvid,
    videoTitle: matched.title,
    officialVideoUrl: `https://www.bilibili.com/video/${matched.bvid}`,
    officialVideoSource: 'Bilibili 站内播放 / 原站查看',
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
