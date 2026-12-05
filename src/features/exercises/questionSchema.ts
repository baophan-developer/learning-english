import * as yup from "yup";
import { multipleChoiceSchema } from "./question-types/multiple-choice/schema";
import { singleChoiceSchema } from "./question-types/single-choice/schema";
import { matchingSchema } from "./question-types/matching/schema";
import { fillBlankSchema } from "./question-types/fill-blank/schema";
import { wordOrderSchema } from "./question-types/word-order/schema";
import { essaySchema } from "./question-types/essay/schema";
import { translationSchema } from "./question-types/translation/schema";
import { QUESTION_TYPES } from "./constants";
import type { Question, QuestionType } from "./types";

const questionSchemas: Record<QuestionType, yup.Schema<Question>> = {
    "multiple-choice": multipleChoiceSchema,
    "single-choice": singleChoiceSchema,
    matching: matchingSchema,
    "fill-blank": fillBlankSchema,
    "word-order": wordOrderSchema,
    essay: essaySchema,
    translation: translationSchema,
};

function schemaForQuestion(value: unknown): yup.Schema<Question> {
    if (
        typeof value === "object" &&
        value !== null &&
        "type" in value &&
        typeof value.type === "string" &&
        QUESTION_TYPES.includes(value.type as QuestionType)
    ) {
        return questionSchemas[value.type as QuestionType];
    }

    return yup
        .mixed<Question>()
        .test(
            "implemented-question-type",
            "Dạng câu hỏi này chưa được hỗ trợ",
            () => false,
        )
        .required();
}

export const questionSchema: yup.Lazy<Question> = yup.lazy(schemaForQuestion);
