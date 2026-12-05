import type { QuestionAnswer, QuestionGrade, SingleChoiceQuestion } from "../../types";

export function gradeSingleChoice(
    question: SingleChoiceQuestion,
    answer: QuestionAnswer,
): QuestionGrade {
    const correct = typeof answer === "string" && answer === question.correctOptionId;
    const correctOption = question.options.find(
        (option) => option.id === question.correctOptionId,
    );

    return {
        status: correct ? "correct" : "incorrect",
        score: correct ? question.points : 0,
        maxScore: question.points,
        correctAnswer: correctOption?.text ?? "",
    };
}
