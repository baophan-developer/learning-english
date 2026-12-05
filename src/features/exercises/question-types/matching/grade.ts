import type { MatchingQuestion, QuestionAnswer, QuestionGrade } from "../../types";

export function gradeMatching(
    question: MatchingQuestion,
    answer: QuestionAnswer,
): QuestionGrade {
    const selected =
        answer && typeof answer === "object" && !Array.isArray(answer) ? answer : {};
    const correctCount = question.pairs.filter(
        (pair) => selected[pair.id] === pair.id,
    ).length;
    const proportion = question.pairs.length ? correctCount / question.pairs.length : 0;
    const score = Math.round(question.points * proportion * 10) / 10;

    return {
        status: proportion === 1 ? "correct" : score > 0 ? "partial" : "incorrect",
        score,
        maxScore: question.points,
        correctAnswer: Object.fromEntries(
            question.pairs.map((pair) => [pair.id, pair.id]),
        ),
    };
}
