export { useLessonStore } from "./store/lessonStore";
export type { Lesson, SentencePair } from "./types";
import type { Lesson } from "./types";

export function selectLessonById(lessons: Lesson[], lessonId: string | null) {
	if (!lessonId) {
		return undefined;
	}

	return lessons.find((lesson) => lesson.id === lessonId);
}
