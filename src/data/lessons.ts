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

export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.lesson_id === id);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.lesson_id === currentId);
  if (idx === -1 || idx >= ALL_LESSONS.length - 1) return undefined;
  return ALL_LESSONS[idx + 1];
}
