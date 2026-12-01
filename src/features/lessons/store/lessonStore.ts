import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Lesson, SentencePair } from "../types";

interface LessonStore {
	lessons: Lesson[];
	addLesson: (title: string) => string;
	updateLessonTitle: (lessonId: string, title: string) => void;
	deleteLesson: (lessonId: string) => void;
	addPair: (
		lessonId: string,
		pair: Omit<SentencePair, "id">,
	) => void;
	updatePair: (
		lessonId: string,
		pairId: string,
		pair: Omit<SentencePair, "id">,
	) => void;
	deletePair: (lessonId: string, pairId: string) => void;
}

/**
 * Store toàn cục lưu các bài học và cặp câu bằng Zustand persist.
 * Dùng useLessonStore hoặc các selector xuất từ feature lessons.
 */
export const useLessonStore = create<LessonStore>()(
	persist(
		(set) => ({
			lessons: [],
			addLesson: (title) => {
				const trimmedTitle = title.trim();
				if (!trimmedTitle) {
					return "";
				}

				const id = crypto.randomUUID();
				const lesson: Lesson = {
					id,
					title: trimmedTitle,
					createdAt: Date.now(),
					pairs: [],
				};

				set((state) => ({ lessons: [...state.lessons, lesson] }));
				return id;
			},
			updateLessonTitle: (lessonId, title) => {
				const trimmedTitle = title.trim();
				if (!trimmedTitle) {
					return;
				}

				set((state) => ({
					lessons: state.lessons.map((lesson) =>
						lesson.id === lessonId
							? { ...lesson, title: trimmedTitle }
							: lesson,
					),
				}));
			},
			deleteLesson: (lessonId) => {
				set((state) => ({
					lessons: state.lessons.filter((lesson) => lesson.id !== lessonId),
				}));
			},
			addPair: (lessonId, pair) => {
				const vietnamese = pair.vietnamese.trim();
				const english = pair.english.trim();
				if (!vietnamese || !english) {
					return;
				}

				set((state) => ({
					lessons: state.lessons.map((lesson) =>
						lesson.id === lessonId
							? {
									...lesson,
									pairs: [
										...lesson.pairs,
										{ id: crypto.randomUUID(), vietnamese, english },
									],
								}
							: lesson,
					),
				}));
			},
			updatePair: (lessonId, pairId, pair) => {
				const vietnamese = pair.vietnamese.trim();
				const english = pair.english.trim();
				if (!vietnamese || !english) {
					return;
				}

				set((state) => ({
					lessons: state.lessons.map((lesson) =>
						lesson.id === lessonId
							? {
									...lesson,
									pairs: lesson.pairs.map((existingPair) =>
										existingPair.id === pairId
											? { ...existingPair, vietnamese, english }
											: existingPair,
									),
								}
							: lesson,
					),
				}));
			},
			deletePair: (lessonId, pairId) => {
				set((state) => ({
					lessons: state.lessons.map((lesson) =>
						lesson.id === lessonId
							? {
									...lesson,
									pairs: lesson.pairs.filter(
										(existingPair) => existingPair.id !== pairId,
									),
								}
							: lesson,
					),
				}));
			},
		}),
		{
			name: "english-learning-lessons",
			partialize: (state) => ({ lessons: state.lessons }),
		},
	),
);
