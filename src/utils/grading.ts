import {
  CaseStep,
  ExamAttempt,
  MockExam,
  ModuleBreakdownEntry,
  ModuleId,
} from '../types';

const MODULE_IDS: ModuleId[] = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];

export function parseNumericAnswer(raw: number | string | undefined): number | null {
  if (raw === undefined || raw === null) return null;
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : null;
  }
  const cleaned = raw.trim().replace(/,/g, '');
  if (!cleaned) return null;
  const match = cleaned.match(/^[-+]?\d*\.?\d+/);
  if (!match) return null;
  const parsed = Number.parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
}

export function isCaseStepCorrect(
  step: CaseStep,
  answer: number | string | undefined
): boolean {
  if (step.kind === 'choice') {
    return answer === step.correctIndex;
  }
  const parsed = parseNumericAnswer(answer);
  if (parsed === null) return false;
  return Math.abs(parsed - step.expectedNumber) <= step.tolerance;
}

export function gradeExam(
  exam: MockExam,
  mcqAnswers: Record<string, number>,
  caseAnswers: Record<string, number | string>,
  scratchpads: Record<string, string>,
  elapsedSeconds: number
): ExamAttempt {
  const moduleBreakdown: Record<ModuleId, ModuleBreakdownEntry> = {
    M1: { earned: 0, possible: 0 },
    M2: { earned: 0, possible: 0 },
    M3: { earned: 0, possible: 0 },
    M4: { earned: 0, possible: 0 },
    M5: { earned: 0, possible: 0 },
    M6: { earned: 0, possible: 0 },
  };

  let mcqScore = 0;
  for (const q of exam.mcqs) {
    moduleBreakdown[q.moduleId].possible += q.points;
    if (mcqAnswers[q.id] === q.correctIndex) {
      mcqScore += q.points;
      moduleBreakdown[q.moduleId].earned += q.points;
    }
  }

  let caseScore = 0;
  for (const c of exam.cases) {
    moduleBreakdown[c.moduleId].possible += c.points;
    for (const step of c.steps) {
      if (isCaseStepCorrect(step, caseAnswers[step.id])) {
        caseScore += step.points;
        moduleBreakdown[c.moduleId].earned += step.points;
      }
    }
  }

  return {
    examId: exam.id,
    submittedAt: new Date().toISOString(),
    totalScore: mcqScore + caseScore,
    mcqScore,
    caseScore,
    moduleBreakdown,
    mcqAnswers: { ...mcqAnswers },
    caseAnswers: { ...caseAnswers },
    scratchpads: { ...scratchpads },
    elapsedSeconds,
  };
}

export function countDraftAnsweredItems(
  exam: MockExam,
  mcqAnswers: Record<string, number>,
  caseAnswers: Record<string, number | string>
): { answered: number; total: number } {
  const mcqAnswered = exam.mcqs.filter((q) => mcqAnswers[q.id] !== undefined).length;
  const casesAnswered = exam.cases.filter((c) =>
    c.steps.every((s) => {
      const val = caseAnswers[s.id];
      if (s.kind === 'choice') return val !== undefined;
      return parseNumericAnswer(val) !== null;
    })
  ).length;
  return {
    answered: mcqAnswered + casesAnswered,
    total: exam.mcqs.length + exam.cases.length,
  };
}

export function countCaseStepsAnswered(
  exam: MockExam,
  mcqAnswers: Record<string, number>,
  caseAnswers: Record<string, number | string>
): { answered: number; total: number } {
  const mcqCount = exam.mcqs.filter((q) => mcqAnswers[q.id] !== undefined).length;
  let stepCount = 0;
  let totalSteps = 0;
  for (const c of exam.cases) {
    for (const s of c.steps) {
      totalSteps += 1;
      const val = caseAnswers[s.id];
      if (s.kind === 'choice') {
        if (val !== undefined) stepCount += 1;
      } else if (parseNumericAnswer(val) !== null) {
        stepCount += 1;
      }
    }
  }
  return {
    answered: mcqCount + stepCount,
    total: exam.mcqs.length + totalSteps,
  };
}

export function getScoreVerdict(score: number): {
  grade: string;
  label: string;
  tone: 'emerald' | 'amber' | 'rose';
} {
  if (score >= 90) {
    return { grade: 'A', label: 'Finals Ready', tone: 'emerald' };
  }
  if (score >= 80) {
    return { grade: 'B+', label: 'Strong Mastery', tone: 'emerald' };
  }
  if (score >= 75) {
    return { grade: 'B', label: 'Passing Standard', tone: 'amber' };
  }
  if (score >= 60) {
    return { grade: 'C', label: 'Needs Review', tone: 'amber' };
  }
  return { grade: 'INC', label: 'Review Foundations', tone: 'rose' };
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export { MODULE_IDS };
