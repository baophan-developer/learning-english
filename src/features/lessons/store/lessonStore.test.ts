import { useLessonStore } from "./lessonStore";

describe("lessonStore", () => {
	beforeEach(() => {
		localStorage.clear();
		useLessonStore.setState({ lessons: [] });
	});

	it("thêm, sửa và xoá bài học", () => {
		const lessonId = useLessonStore.getState().addLesson("  Gia đình  ");
		expect(useLessonStore.getState().lessons[0].title).toBe("Gia đình");

		useLessonStore.getState().updateLessonTitle(lessonId, "  Trường học ");
		expect(useLessonStore.getState().lessons[0].title).toBe("Trường học");

		useLessonStore.getState().deleteLesson(lessonId);
		expect(useLessonStore.getState().lessons).toHaveLength(0);
	});

	it("thêm, sửa và xoá cặp câu", () => {
		const lessonId = useLessonStore.getState().addLesson("Động vật");
		useLessonStore.getState().addPair(lessonId, {
			vietnamese: "  Con mèo ",
			english: " Cat ",
		});

		const pair = useLessonStore.getState().lessons[0].pairs[0];
		expect(pair).toMatchObject({
			vietnamese: "Con mèo",
			english: "Cat",
		});

		useLessonStore.getState().updatePair(lessonId, pair.id, {
			vietnamese: " Con chó ",
			english: " Dog ",
		});
		expect(useLessonStore.getState().lessons[0].pairs[0]).toMatchObject({
			vietnamese: "Con chó",
			english: "Dog",
		});

		useLessonStore.getState().deletePair(lessonId, pair.id);
		expect(useLessonStore.getState().lessons[0].pairs).toHaveLength(0);
	});

	it("bỏ qua tên bài học, câu và đáp án rỗng", () => {
		expect(useLessonStore.getState().addLesson("   ")).toBe("");

		const lessonId = useLessonStore.getState().addLesson("Biển");
		useLessonStore.getState().addPair(lessonId, {
			vietnamese: " ",
			english: "sea",
		});
		useLessonStore.getState().addPair(lessonId, {
			vietnamese: "Biển",
			english: " ",
		});

		expect(useLessonStore.getState().lessons[0].pairs).toHaveLength(0);
	});

	it("xoá bài học sẽ xoá toàn bộ cặp câu của bài đó", () => {
		const firstId = useLessonStore.getState().addLesson("Bài một");
		const secondId = useLessonStore.getState().addLesson("Bài hai");
		useLessonStore.getState().addPair(firstId, {
			vietnamese: "Xin chào",
			english: "Hello",
		});
		useLessonStore.getState().addPair(secondId, {
			vietnamese: "Tạm biệt",
			english: "Goodbye",
		});

		useLessonStore.getState().deleteLesson(firstId);

		expect(useLessonStore.getState().lessons).toHaveLength(1);
		expect(useLessonStore.getState().lessons[0].pairs).toHaveLength(1);
		expect(useLessonStore.getState().lessons[0].pairs[0].english).toBe(
			"Goodbye",
		);
	});

	it("các thao tác không làm ảnh hưởng bài học khác", () => {
		const firstId = useLessonStore.getState().addLesson("Bài một");
		const secondId = useLessonStore.getState().addLesson("Bài hai");
		useLessonStore.getState().addPair(firstId, {
			vietnamese: "Một",
			english: "One",
		});
		useLessonStore.getState().addPair(secondId, {
			vietnamese: "Hai",
			english: "Two",
		});

		useLessonStore.getState().updateLessonTitle(firstId, "Đã đổi");
		useLessonStore.getState().deletePair(firstId, useLessonStore.getState().lessons[0].pairs[0].id);

		const lessons = useLessonStore.getState().lessons;
		expect(lessons[0].title).toBe("Đã đổi");
		expect(lessons[0].pairs).toHaveLength(0);
		expect(lessons[1].pairs[0].english).toBe("Two");
	});
});
