import type { MultipleChoiceQuestion } from "@/features/exercises";

export interface TenseQuestionSpec {
    prompt: string;
    options: string[];
    correct: number;
    explanation: string;
}

export function makeTenseQuestions(
    prefix: string,
    specs: readonly TenseQuestionSpec[],
): MultipleChoiceQuestion[] {
    return specs.map((spec, index) => ({
        id: `${prefix}-q${String(index + 1).padStart(2, "0")}`,
        type: "multiple-choice",
        prompt: spec.prompt,
        points: 1,
        hints: [{
            id: `${prefix}-h${String(index + 1).padStart(2, "0")}`,
            kind: "grammar",
            content: "Xác định công thức, dấu hiệu thời gian và chủ ngữ trước khi chọn đáp án.",
        }],
        explanation: spec.explanation,
        options: spec.options.map((text, optionIndex) => ({
            id: `${prefix}-q${String(index + 1).padStart(2, "0")}-o${optionIndex + 1}`,
            text,
            correct: optionIndex === spec.correct,
        })),
    }));
}
