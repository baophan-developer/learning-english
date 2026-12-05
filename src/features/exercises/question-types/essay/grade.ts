import type { EssayQuestion, QuestionGrade } from "../../types";

export function gradeEssay(question: EssayQuestion): QuestionGrade {
    return {
        status: "self-check",
        score: 0,
        maxScore: question.points,
        correctAnswer: question.sampleAnswer,
    };
}
