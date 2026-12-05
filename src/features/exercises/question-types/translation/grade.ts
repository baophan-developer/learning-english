import type { QuestionGrade, TranslationQuestion } from "../../types";

export function gradeTranslation(question: TranslationQuestion): QuestionGrade {
    return {
        status: "self-check",
        score: 0,
        maxScore: question.points,
        correctAnswer: question.references,
    };
}
