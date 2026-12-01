import { act, renderHook } from "@testing-library/react";
import type { Lesson } from "../../lessons";
import { usePracticeSession } from "./usePracticeSession";

const lesson: Lesson = {
	id: "lesson-1",
	title: "Greetings",
	createdAt: 1,
	pairs: [
		{ id: "pair-1", vietnamese: "Xin chào", english: "Hello" },
	],
};

describe("usePracticeSession", () => {
	it("giữ snapshot câu hỏi kể cả khi bài học gốc thay đổi", () => {
		const { result, rerender } = renderHook(
			({ currentLesson }: { currentLesson: Lesson }) =>
				usePracticeSession(currentLesson, false),
			{ initialProps: { currentLesson: lesson } },
		);

		act(() => result.current.startSession());

		rerender({
			currentLesson: {
				...lesson,
				pairs: [
					{ id: "pair-edited", vietnamese: "Xin chào", english: "Hi" },
				],
			},
		});

		expect(result.current.session?.questions[0].english).toBe("Hello");
		expect(result.current.session?.phase).toBe("answering");
	});

	it("không khởi tạo session khi bài học không có câu hỏi", () => {
		const emptyLesson: Lesson = { ...lesson, pairs: [] };
		const { result } = renderHook(() => usePracticeSession(emptyLesson, false));

		act(() => result.current.startSession());

		expect(result.current.session).toBeNull();
	});
});
