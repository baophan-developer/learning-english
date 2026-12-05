import { createElement, type ReactNode } from "react";
import { createId } from "@/shared/lib/id";
import { QUESTION_TYPE_METADATA } from "./constants";
import {
    MultipleChoiceEditor,
    MultipleChoicePlayer,
    multipleChoiceSchema,
} from "./question-types/multiple-choice";
import {
    SingleChoiceEditor,
    SingleChoicePlayer,
    singleChoiceSchema,
} from "./question-types/single-choice";
import {
    MatchingEditor,
    MatchingPlayer,
    matchingSchema,
} from "./question-types/matching";
import {
    FillBlankEditor,
    FillBlankPlayer,
    fillBlankSchema,
} from "./question-types/fill-blank";
import {
    WordOrderEditor,
    WordOrderPlayer,
    wordOrderSchema,
} from "./question-types/word-order";
import { EssayEditor, EssayPlayer, essaySchema } from "./question-types/essay";
import {
    TranslationEditor,
    TranslationPlayer,
    translationSchema,
} from "./question-types/translation";
import { gradeMultipleChoice } from "./question-types/multiple-choice/grade";
import { summarizeMultipleChoice } from "./question-types/multiple-choice/summarize";
import { gradeSingleChoice } from "./question-types/single-choice/grade";
import { summarizeSingleChoice } from "./question-types/single-choice/summarize";
import { gradeMatching } from "./question-types/matching/grade";
import { summarizeMatching } from "./question-types/matching/summarize";
import { gradeFillBlank } from "./question-types/fill-blank/grade";
import { summarizeFillBlank } from "./question-types/fill-blank/summarize";
import { gradeWordOrder } from "./question-types/word-order/grade";
import { summarizeWordOrder } from "./question-types/word-order/summarize";
import { gradeEssay } from "./question-types/essay/grade";
import { summarizeEssay } from "./question-types/essay/summarize";
import { gradeTranslation } from "./question-types/translation/grade";
import { summarizeTranslation } from "./question-types/translation/summarize";
import type {
    ActiveQuestionType,
    EssayQuestion,
    FillBlankQuestion,
    MatchingQuestion,
    MultipleChoiceQuestion,
    Question,
    QuestionAnswer,
    QuestionGrade,
    QuestionPlayerProps,
    MatchingOption,
    WordOption,
    QuestionForType,
    QuestionType,
    QuestionTypeDefinition,
    SingleChoiceQuestion,
    TranslationQuestion,
    WordOrderQuestion,
} from "./types";
import { DEFAULT_POINTS } from "./constants";

type QuestionRegistry = {
    [T in QuestionType]: QuestionTypeDefinition<T>;
};

const questionTypeRegistry: QuestionRegistry = {
    "multiple-choice": {
        ...QUESTION_TYPE_METADATA["multiple-choice"],
        type: "multiple-choice",
        createEmpty: (points: number): MultipleChoiceQuestion => ({
            id: createId(),
            type: "multiple-choice",
            prompt: "",
            points,
            hints: [],
            options: [
                { id: createId(), text: "", correct: true },
                { id: createId(), text: "", correct: false },
            ],
        }),
        schema: multipleChoiceSchema,
        Editor: MultipleChoiceEditor,
        Player: MultipleChoicePlayer,
        grade: gradeMultipleChoice,
        summarize: summarizeMultipleChoice,
        describeCorrectAnswer: (question) =>
            question.options
                .filter((option) => option.correct)
                .map((option) => option.text),
    } satisfies QuestionTypeDefinition<"multiple-choice">,
    "single-choice": {
        ...QUESTION_TYPE_METADATA["single-choice"],
        type: "single-choice",
        createEmpty: (points: number): SingleChoiceQuestion => {
            const firstOptionId = createId();
            return {
                id: createId(),
                type: "single-choice",
                prompt: "",
                points,
                hints: [],
                options: [
                    { id: firstOptionId, text: "" },
                    { id: createId(), text: "" },
                ],
                correctOptionId: firstOptionId,
            };
        },
        schema: singleChoiceSchema,
        Editor: SingleChoiceEditor,
        Player: SingleChoicePlayer,
        grade: gradeSingleChoice,
        summarize: summarizeSingleChoice,
        describeCorrectAnswer: (question) => [
            question.options.find((option) => option.id === question.correctOptionId)
                ?.text ?? "",
        ],
    } satisfies QuestionTypeDefinition<"single-choice">,
    matching: {
        ...QUESTION_TYPE_METADATA.matching,
        type: "matching",
        createEmpty: (points: number): MatchingQuestion => ({
            id: createId(),
            type: "matching",
            prompt: "",
            points,
            hints: [],
            pairs: [
                { id: createId(), left: "", right: "" },
                { id: createId(), left: "", right: "" },
            ],
        }),
        schema: matchingSchema,
        Editor: MatchingEditor,
        Player: MatchingPlayer,
        grade: gradeMatching,
        summarize: summarizeMatching,
        describeCorrectAnswer: (question) =>
            question.pairs.map((pair) => `${pair.left} → ${pair.right}`),
    } satisfies QuestionTypeDefinition<"matching">,
    "fill-blank": {
        ...QUESTION_TYPE_METADATA["fill-blank"],
        type: "fill-blank",
        createEmpty: (points: number): FillBlankQuestion => ({
            id: createId(),
            type: "fill-blank",
            prompt: "",
            points,
            hints: [],
            blanks: [],
        }),
        schema: fillBlankSchema,
        Editor: FillBlankEditor,
        Player: FillBlankPlayer,
        grade: gradeFillBlank,
        summarize: summarizeFillBlank,
        describeCorrectAnswer: (question) =>
            question.blanks.map(
                (blank, index) => `${index + 1}. ${blank.answers.join(" / ")}`,
            ),
    } satisfies QuestionTypeDefinition<"fill-blank">,
    "word-order": {
        ...QUESTION_TYPE_METADATA["word-order"],
        type: "word-order",
        createEmpty: (points: number): WordOrderQuestion => ({
            id: createId(),
            type: "word-order",
            prompt: "",
            points,
            hints: [],
            sentence: "",
            distractors: [],
        }),
        schema: wordOrderSchema,
        Editor: WordOrderEditor,
        Player: WordOrderPlayer,
        grade: gradeWordOrder,
        summarize: summarizeWordOrder,
        describeCorrectAnswer: (question) => [question.sentence],
    } satisfies QuestionTypeDefinition<"word-order">,
    essay: {
        ...QUESTION_TYPE_METADATA.essay,
        type: "essay",
        createEmpty: (points: number): EssayQuestion => ({
            id: createId(),
            type: "essay",
            prompt: "",
            points,
            hints: [],
            sampleAnswer: "",
        }),
        schema: essaySchema,
        Editor: EssayEditor,
        Player: EssayPlayer,
        grade: gradeEssay,
        summarize: summarizeEssay,
        describeCorrectAnswer: (question) => [question.sampleAnswer],
    } satisfies QuestionTypeDefinition<"essay">,
    translation: {
        ...QUESTION_TYPE_METADATA.translation,
        type: "translation",
        createEmpty: (points: number): TranslationQuestion => ({
            id: createId(),
            type: "translation",
            prompt: "",
            points,
            hints: [],
            direction: "en-vi",
            references: [""],
        }),
        schema: translationSchema,
        Editor: TranslationEditor,
        Player: TranslationPlayer,
        grade: gradeTranslation,
        summarize: summarizeTranslation,
        describeCorrectAnswer: (question) => question.references,
    } satisfies QuestionTypeDefinition<"translation">,
};

export const questionTypeList = [
    questionTypeRegistry["multiple-choice"],
    questionTypeRegistry["single-choice"],
    questionTypeRegistry.matching,
    questionTypeRegistry["fill-blank"],
    questionTypeRegistry["word-order"],
    questionTypeRegistry.essay,
    questionTypeRegistry.translation,
] as const;

export type ActiveQuestionDefinition = (typeof questionTypeList)[number];

export interface QuestionPlayerOptions {
    wordOptions?: WordOption[];
    matchingOptions?: MatchingOption[];
}

export type SeededShuffle = <T>(items: readonly T[], seed: number) => T[];

export function isActiveQuestionType(value: string): value is ActiveQuestionType {
    return value in questionTypeRegistry;
}

export function isQuestionSupported(value: unknown): value is Question {
    if (
        typeof value !== "object" ||
        value === null ||
        !("type" in value) ||
        typeof value.type !== "string" ||
        !isActiveQuestionType(value.type)
    ) {
        return false;
    }

    if (
        value.type === "fill-blank" &&
        "prompt" in value &&
        typeof value.prompt === "string" &&
        !value.prompt.includes("___") &&
        "blanks" in value &&
        Array.isArray(value.blanks)
    ) {
        return true;
    }

    return questionTypeRegistry[value.type].schema.isValidSync(value);
}

function getQuestionSeed(seed: number, questionId: string): number {
    let hash = seed >>> 0;
    for (const character of questionId) {
        hash = Math.imul(hash ^ character.charCodeAt(0), 16777619) >>> 0;
    }
    return hash;
}

export function getQuestionPlayerOptions(
    question: Question,
    seed: number,
    shuffle: SeededShuffle,
): QuestionPlayerOptions {
    const questionSeed = getQuestionSeed(seed, question.id);
    switch (question.type) {
        case "matching":
            return {
                matchingOptions: shuffle(
                    question.pairs.map((pair) => ({
                        id: pair.id,
                        text: pair.right,
                    })),
                    questionSeed,
                ),
            };
        case "word-order": {
            const correctTokens = question.sentence
                .normalize("NFC")
                .trim()
                .split(/\s+/u)
                .filter(Boolean)
                .map((text, index) => ({ id: `w${index}`, text }));
            const tokens = [
                ...correctTokens,
                ...question.distractors.map((text, index) => ({
                    id: `d${index}`,
                    text: text.normalize("NFC"),
                })),
            ];
            const wordOptions = shuffle(tokens, questionSeed);
            if (
                correctTokens.length > 1 &&
                wordOptions.every((token, index) => token.id === correctTokens[index]?.id)
            ) {
                const first = wordOptions.shift();
                if (first) wordOptions.push(first);
            }
            return { wordOptions };
        }
        default:
            return {};
    }
}

export function getDefinition<T extends QuestionType>(
    type: T,
): QuestionTypeDefinition<T> {
    return questionTypeRegistry[type];
}

export function createEmptyQuestion<T extends QuestionType>(
    type: T,
    points = DEFAULT_POINTS,
): QuestionForType<T> {
    return getDefinition(type).createEmpty(points);
}

export function summarizeQuestion(question: Question): string {
    switch (question.type) {
        case "multiple-choice":
            return questionTypeRegistry["multiple-choice"].summarize(question);
        case "single-choice":
            return questionTypeRegistry["single-choice"].summarize(question);
        case "matching":
            return questionTypeRegistry.matching.summarize(question);
        case "fill-blank":
            return questionTypeRegistry["fill-blank"].summarize(question);
        case "word-order":
            return questionTypeRegistry["word-order"].summarize(question);
        case "essay":
            return questionTypeRegistry.essay.summarize(question);
        case "translation":
            return questionTypeRegistry.translation.summarize(question);
    }
}

export function getQuestionTypeLabel(question: Question): string {
    if (question.type === "translation") {
        return question.direction === "en-vi" ? "Dịch Anh - Việt" : "Dịch Việt - Anh";
    }
    return QUESTION_TYPE_METADATA[question.type].label;
}

export function isAnswered(question: Question, value: QuestionAnswer): boolean {
    if (value === undefined || value === null) return false;
    switch (question.type) {
        case "multiple-choice":
        case "word-order":
            return Array.isArray(value) && value.length > 0;
        case "single-choice":
            return typeof value === "string" && value.trim().length > 0;
        case "matching":
        case "fill-blank":
            return (
                typeof value === "object" &&
                !Array.isArray(value) &&
                Object.values(value).some(
                    (item) => typeof item === "string" && item.trim().length > 0,
                )
            );
        case "essay":
        case "translation":
            return typeof value === "string" && value.trim().length > 0;
    }
}

export function usesDebouncedAnswer(question: Question): boolean {
    return (
        question.type === "fill-blank" ||
        question.type === "essay" ||
        question.type === "translation"
    );
}

export function gradeQuestion(question: Question, answer: QuestionAnswer): QuestionGrade {
    switch (question.type) {
        case "multiple-choice":
            return questionTypeRegistry["multiple-choice"].grade(question, answer);
        case "single-choice":
            return questionTypeRegistry["single-choice"].grade(question, answer);
        case "matching":
            return questionTypeRegistry.matching.grade(question, answer);
        case "fill-blank":
            return questionTypeRegistry["fill-blank"].grade(question, answer);
        case "word-order":
            return questionTypeRegistry["word-order"].grade(question, answer);
        case "essay":
            return questionTypeRegistry.essay.grade(question, answer);
        case "translation":
            return questionTypeRegistry.translation.grade(question, answer);
    }
}

export function describeCorrectAnswer(question: Question): string[] {
    switch (question.type) {
        case "multiple-choice":
            return questionTypeRegistry["multiple-choice"].describeCorrectAnswer(
                question,
            );
        case "single-choice":
            return questionTypeRegistry["single-choice"].describeCorrectAnswer(question);
        case "matching":
            return questionTypeRegistry.matching.describeCorrectAnswer(question);
        case "fill-blank":
            return questionTypeRegistry["fill-blank"].describeCorrectAnswer(question);
        case "word-order":
            return questionTypeRegistry["word-order"].describeCorrectAnswer(question);
        case "essay":
            return questionTypeRegistry.essay.describeCorrectAnswer(question);
        case "translation":
            return questionTypeRegistry.translation.describeCorrectAnswer(question);
    }
}

type SharedPlayerProps = Omit<QuestionPlayerProps<Question>, "question"> & {
    wordOptions?: WordOption[];
    matchingOptions?: MatchingOption[];
};

function renderTypedPlayer<T extends QuestionType>(
    question: QuestionForType<T>,
    definition: QuestionTypeDefinition<T>,
    props: SharedPlayerProps,
): ReactNode {
    return createElement(definition.Player, { ...props, question });
}

export function renderQuestionPlayer(
    question: Question,
    props: SharedPlayerProps,
): ReactNode {
    switch (question.type) {
        case "multiple-choice":
            return renderTypedPlayer(
                question,
                questionTypeRegistry["multiple-choice"],
                props,
            );
        case "single-choice":
            return renderTypedPlayer(
                question,
                questionTypeRegistry["single-choice"],
                props,
            );
        case "matching":
            return renderTypedPlayer(question, questionTypeRegistry.matching, props);
        case "fill-blank":
            return renderTypedPlayer(question, questionTypeRegistry["fill-blank"], props);
        case "word-order":
            return renderTypedPlayer(question, questionTypeRegistry["word-order"], props);
        case "essay":
            return renderTypedPlayer(question, questionTypeRegistry.essay, props);
        case "translation":
            return renderTypedPlayer(question, questionTypeRegistry.translation, props);
    }
}
