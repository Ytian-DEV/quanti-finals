export type ModuleId = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6';

export type ExamId = 'E1' | 'E2' | 'E3' | 'E4' | 'E5';

export type AppView = 'landing' | 'reviewer' | 'exams' | 'cheatsheet' | 'runner' | 'results';

export interface DataTable {
  headers: string[];
  rows: (string | number)[][];
}

export interface CodeBlock {
  title: string;
  code: string;
  output?: string;
}

export interface ReviewerCallout {
  kind: 'note' | 'tip' | 'warning';
  title: string;
  body: string;
}

export interface ReviewerSection {
  title: string;
  summary: string;
  bullets?: string[];
  formula?: {
    label: string;
    expression: string;
    legend?: string;
  };
  table?: DataTable;
  callout?: ReviewerCallout;
  codeBlock?: CodeBlock;
}

export interface WorkedExample {
  id: string;
  badge: string;
  title: string;
  scenario: string;
  dataTable?: DataTable;
  researchQuestion: string;
  hypotheses: {
    h0: string;
    h1: string;
  };
  pythonSteps: {
    label: string;
    code: string;
    output: string;
  }[];
  resultSummary: {
    alpha: string;
    statistic: string;
    pValue: string;
    decision: string;
    conclusion: string;
    postHoc?: string;
    predictionSteps?: string[];
  };
}

export interface ModuleContent {
  id: ModuleId;
  code: string;
  title: string;
  shortDesc: string;
  tags: string[];
  learningOutcomes: string[];
  sections: ReviewerSection[];
  workedExamples: WorkedExample[];
  examTips: string[];
}

export interface McqQuestion {
  id: string;
  number: number;
  moduleId: ModuleId;
  points: 2;
  stem: string;
  codeSnippet?: string;
  dataSnippet?: DataTable;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  slideRef: string;
}

export interface ChoiceCaseStep {
  kind: 'choice';
  id: string;
  stepNumber: number;
  label: string;
  prompt: string;
  points: 3;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface NumericCaseStep {
  kind: 'numeric';
  id: string;
  stepNumber: number;
  label: string;
  prompt: string;
  unit: string;
  points: 3;
  expectedNumber: number;
  tolerance: number;
  formulaExplanation: string;
}

export type CaseStep = ChoiceCaseStep | NumericCaseStep;

export interface HypothesisCase {
  id: string;
  caseNumber: number;
  moduleId: ModuleId;
  testCategory: string;
  title: string;
  points: 15;
  scenario: string;
  alpha: number;
  dataTable: DataTable;
  pythonOutput: CodeBlock;
  steps: CaseStep[];
  modelConclusion: string;
}

export interface MockExam {
  id: ExamId;
  code: string;
  title: string;
  subtitle: string;
  focusTags: string[];
  durationMinutes: number;
  mcqs: McqQuestion[];
  cases: HypothesisCase[];
}

export interface ExamDraft {
  examId: ExamId;
  mcqAnswers: Record<string, number>;
  caseAnswers: Record<string, number | string>;
  scratchpads: Record<string, string>;
  elapsedSeconds: number;
}

export interface ModuleBreakdownEntry {
  earned: number;
  possible: number;
}

export interface ExamAttempt {
  examId: ExamId;
  submittedAt: string;
  totalScore: number;
  mcqScore: number;
  caseScore: number;
  moduleBreakdown: Record<ModuleId, ModuleBreakdownEntry>;
  mcqAnswers: Record<string, number>;
  caseAnswers: Record<string, number | string>;
  scratchpads: Record<string, string>;
  elapsedSeconds: number;
}
