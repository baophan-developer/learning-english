import type { ComponentType } from "react";
import type { IconType } from "react-icons";

export type QuestionType =
    | "multiple-choice"
    | "single-choice"
    | "matching"
    | "fill-blank"
    | "word-order"
    | "essay"
    | "translation";

export type ActiveQuestionType = QuestionType;

export interface Hint {
    id: string;
    kind: "vocabulary" | "grammar";
    content: string;
}

export interface QuestionBase<TType extends QuestionType = QuestionType> {
    id: string;
    type: TType;
    prompt: string;
    points: number;
    hints: Hint[];
    explanation?: string;
}

export interface MultipleChoiceOption {
    id: string;
    text: string;
    correct: boolean;
}

export interface SingleChoiceOption {
    id: string;
    text: string;
}

export interface MatchingPair {
    id: string;
    left: string;
    right: string;
}

export interface BlankAnswer {
    id: string;
    answers: string[];
    placeholder?: string;
}

export interface MultipleChoiceQuestion extends QuestionBase<"multiple-choice"> {
    options: MultipleChoiceOption[];
}

export interface SingleChoiceQuestion extends QuestionBase<"single-choice"> {
    options: SingleChoiceOption[];
    correctOptionId: string;
}

export interface MatchingQuestion extends QuestionBase<"matching"> {
    pairs: MatchingPair[];
}

export interface FillBlankQuestion extends QuestionBase<"fill-blank"> {
    blanks: BlankAnswer[];
}

export interface WordOrderQuestion extends QuestionBase<"word-order"> {
    sentence: string;
    distractors: string[];
}

export interface EssayQuestion extends QuestionBase<"essay"> {
    sampleAnswer: string;
}

export interface TranslationQuestion extends QuestionBase<"translation"> {
    direction: "vi-en" | "en-vi";
    references: string[];
}

export type Question =
    | MultipleChoiceQuestion
    | SingleChoiceQuestion
    | MatchingQuestion
    | FillBlankQuestion
    | WordOrderQuestion
    | EssayQuestion
    | TranslationQuestion;

export type QuestionForType<T extends QuestionType> = Extract<Question, { type: T }>;

export type AnswerValue = string[] | string | null | Record<string, string>;
export type QuestionAnswer = AnswerValue | undefined;

export interface WordOption {
    id: string;
    text: string;
}

export interface MatchingOption {
    id: string;
    text: string;
}

export type QuestionResultStatus = "correct" | "incorrect" | "partial" | "self-check";

export interface QuestionGrade {
    status: QuestionResultStatus;
    score: number;
    maxScore: number;
    correctAnswer: string | string[] | Record<string, string>;
}

export interface QuestionPlayerProps<T extends Question> {
    question: T;
    value: QuestionAnswer;
    onChange: (answer: QuestionAnswer) => void;
    disabled?: boolean;
    result?: QuestionGrade;
    wordOptions?: WordOption[];
    matchingOptions?: MatchingOption[];
    onBlur?: () => void;
}

export interface QuestionTypeMetadata {
    type: QuestionType;
    label: string;
    icon: IconType;
    builderHint: string;
    promptLabel: string;
}

export interface QuestionTypeDefinition<T extends QuestionType> {
    type: T;
    label: string;
    icon: IconType;
    builderHint: string;
    promptLabel: string;
    createEmpty: (points: number) => QuestionForType<T>;
    schema: import("yup").ObjectSchema<QuestionForType<T>>;
    Editor: ComponentType;
    Player: ComponentType<QuestionPlayerProps<QuestionForType<T>>>;
    grade: (question: QuestionForType<T>, answer: QuestionAnswer) => QuestionGrade;
    summarize: (question: QuestionForType<T>) => string;
    describeCorrectAnswer: (question: QuestionForType<T>) => string[];
}
