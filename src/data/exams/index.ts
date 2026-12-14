import { MockExam } from '../../types';
import { EXAM_1 } from './exam1';
import { EXAM_2 } from './exam2';
import { EXAM_3 } from './exam3';
import { EXAM_4 } from './exam4';
import { EXAM_5 } from './exam5';

export const ALL_EXAMS: MockExam[] = [EXAM_1, EXAM_2, EXAM_3, EXAM_4, EXAM_5];

export function getExamById(id: string): MockExam | undefined {
  return ALL_EXAMS.find((exam) => exam.id === id);
}
