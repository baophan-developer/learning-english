import { normalizeText } from "../../lib/normalizeText";
import type { FillBlankQuestion, QuestionAnswer, QuestionGrade } from "../../types";

export function gradeFillBlank(
    question: FillBlankQuestion,
    answer: QuestionAnswer,
): QuestionGrade {
    const submitted =
        answer && typeof answer === "object" && !Array.isArray(answer) ? answer : {};
    const correctCount = question.blanks.filter((blank, index) =>
        blank.answers.some(
            (accepted) =>
                normalizeText(accepted) ===
                normalizeText(
                    submitted[blank.id] ??
                        (Array.isArray(answer) ? answer[index] : "") ??
                        "",
                ),
        ),
    ).length;
    const proportion = question.blanks.length ? correctCount / question.blanks.length : 0;
    const score = Math.round(question.points * proportion * 10) / 10;

    return {
        status: proportion === 1 ? "correct" : score > 0 ? "partial" : "incorrect",
        score,
        maxScore: question.points,
        correctAnswer: question.blanks.map((blank) => blank.answers[0] ?? ""),
    };
}
