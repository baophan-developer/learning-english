import type { MultipleChoiceQuestion, QuestionAnswer, QuestionGrade } from "../../types";

export function gradeMultipleChoice(
    question: MultipleChoiceQuestion,
    answer: QuestionAnswer,
): QuestionGrade {
    const selected = new Set(Array.isArray(answer) ? answer : []);
    const correctOptions = question.options.filter((option) => option.correct);
    const correctIds = new Set(correctOptions.map((option) => option.id));
    const correctSelected = [...selected].filter((id) => correctIds.has(id)).length;
    const incorrectSelected = [...selected].filter((id) => !correctIds.has(id)).length;
    const proportion =
        correctOptions.length === 0
            ? 0
            : Math.max(0, (correctSelected - incorrectSelected) / correctOptions.length);
    const score = Math.round(question.points * proportion * 10) / 10;

    return {
        status: proportion >= 1 ? "correct" : score > 0 ? "partial" : "incorrect",
        score,
        maxScore: question.points,
        correctAnswer: correctOptions.map((option) => option.text),
    };
}
