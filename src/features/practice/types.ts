import type { AnswerValue, Question, QuestionType } from "@/features/exercises";

export type PracticeStatus = "in-progress" | "submitted";
export type SelfAssessment = "pass" | "fail";

export interface PracticeSession {
    templateId: string;
    templateUpdatedAt: string;
    startedAt: string;
    status: PracticeStatus;
    submittedAt?: string;
    shuffleSeed: number;
    answers: Record<string, AnswerValue>;
    checkedIds: string[];
    selfAssessments: Record<string, SelfAssessment>;
}

export type QuestionOutcomeState =
    | "unanswered"
    | "correct"
    | "partial"
    | "incorrect"
    | "self-pass"
    | "self-fail"
    | "self-pending";

export interface QuestionOutcome {
    questionId: string;
    state: QuestionOutcomeState;
    score: number;
    maxScore: number;
}

export interface PracticeSummary {
    score: number;
    maxScore: number;
    percentage: number;
    correct: number;
    partial: number;
    incorrect: number;
    unanswered: number;
    selfPass: number;
    selfFail: number;
    selfPending: number;
}

export interface WordToken {
    id: string;
    text: string;
}

export interface UnsupportedQuestion {
    id: string;
    type: string;
    prompt?: string;
}

export function isUnsupportedQuestion(
    question: Question | UnsupportedQuestion,
): question is UnsupportedQuestion {
    return typeof question.type === "string" && !isQuestionType(question.type);
}

function isQuestionType(value: string): value is QuestionType {
    return (
        value === "multiple-choice" ||
        value === "single-choice" ||
        value === "matching" ||
        value === "fill-blank" ||
        value === "word-order" ||
        value === "essay" ||
        value === "translation"
    );
}
