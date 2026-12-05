import type { MultipleChoiceQuestion } from "@/features/exercises";
import type { PracticeSession, QuestionOutcome } from "../types";
import { computeOutcomes, computeSummary } from "./computeOutcomes";

const question: MultipleChoiceQuestion = {
    id: "question-1",
    type: "multiple-choice",
    prompt: "Choose",
    points: 0.5,
    hints: [],
    options: [
        { id: "right", text: "Right", correct: true },
        { id: "wrong", text: "Wrong", correct: false },
    ],
};

const session: PracticeSession = {
    templateId: "template-1",
    templateUpdatedAt: "2026-01-01",
    startedAt: "2026-01-01",
    status: "submitted",
    submittedAt: "2026-01-01",
    shuffleSeed: 1,
    answers: { "question-1": ["right"] },
    checkedIds: ["question-1"],
    selfAssessments: {},
};

describe("computeOutcomes and computeSummary", () => {
    it("grades a submitted answer and sums fractional points without drift", () => {
        const outcomes = computeOutcomes([question], session);

        expect(outcomes[0]).toMatchObject({
            state: "correct",
            score: 0.5,
            maxScore: 0.5,
        });
        const extra: QuestionOutcome[] = [
            ...outcomes,
            {
                questionId: "two",
                state: "partial",
                score: 1.5,
                maxScore: 1.5,
            },
            {
                questionId: "three",
                state: "self-pending",
                score: 0,
                maxScore: 0.1,
            },
        ];
        expect(computeSummary(extra)).toMatchObject({
            score: 2,
            maxScore: 2.1,
            percentage: 95.2,
            correct: 1,
            partial: 1,
            selfPending: 1,
        });
    });

    it("counts an unanswered submission as zero", () => {
        expect(
            computeOutcomes([question], { ...session, answers: {}, checkedIds: [] })[0],
        ).toMatchObject({ state: "unanswered", score: 0 });
    });
});
