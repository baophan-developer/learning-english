import {
    gradeQuestion,
    isAnswered,
    pointsToTenths,
    type Question,
} from "@/features/exercises";
import type {
    PracticeSession,
    PracticeSummary,
    QuestionOutcome,
    QuestionOutcomeState,
} from "../types";

export function computeOutcomes(
    questions: readonly Question[],
    session: PracticeSession,
): QuestionOutcome[] {
    const checked = new Set(session.checkedIds);
    return questions.map((question) => {
        const maxScore = question.points;
        if (!isAnswered(question, session.answers[question.id])) {
            return {
                questionId: question.id,
                state: "unanswered",
                score: 0,
                maxScore,
            };
        }
        if (session.status !== "submitted" && !checked.has(question.id)) {
            return {
                questionId: question.id,
                state: "unanswered",
                score: 0,
                maxScore,
            };
        }

        const grade = gradeQuestion(question, session.answers[question.id]);
        if (grade.status === "self-check") {
            const assessment = session.selfAssessments[question.id];
            const state: QuestionOutcomeState =
                assessment === "pass"
                    ? "self-pass"
                    : assessment === "fail"
                      ? "self-fail"
                      : "self-pending";
            return {
                questionId: question.id,
                state,
                score: assessment === "pass" ? maxScore : 0,
                maxScore,
            };
        }

        return {
            questionId: question.id,
            state: grade.status,
            score: Math.round(pointsToTenths(grade.score)) / 10,
            maxScore,
        };
    });
}

export function computeSummary(outcomes: readonly QuestionOutcome[]) {
    const scoreTenths = outcomes.reduce(
        (total, outcome) => total + pointsToTenths(outcome.score),
        0,
    );
    const maxScoreTenths = outcomes.reduce(
        (total, outcome) => total + pointsToTenths(outcome.maxScore),
        0,
    );
    const count = (state: QuestionOutcomeState) =>
        outcomes.filter((outcome) => outcome.state === state).length;

    return {
        score: scoreTenths / 10,
        maxScore: maxScoreTenths / 10,
        percentage:
            maxScoreTenths === 0
                ? 0
                : Math.round((scoreTenths / maxScoreTenths) * 1000) / 10,
        correct: count("correct"),
        partial: count("partial"),
        incorrect: count("incorrect"),
        unanswered: count("unanswered"),
        selfPass: count("self-pass"),
        selfFail: count("self-fail"),
        selfPending: count("self-pending"),
    } satisfies PracticeSummary;
}
