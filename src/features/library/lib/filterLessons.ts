import type { TemplateLevel } from "@/features/templates";
import type { LessonSummary } from "../types";
import { normalizeForSearch } from "./normalizeForSearch";

export function filterLessons(
    lessons: LessonSummary[],
    query: string,
    level: TemplateLevel | "all",
): LessonSummary[] {
    const normalizedQuery = normalizeForSearch(query);
    return lessons
        .filter((lesson) => level === "all" || lesson.level === level)
        .filter((lesson) => {
            if (!normalizedQuery) return true;
            return normalizeForSearch(`${lesson.title} ${lesson.description}`).includes(
                normalizedQuery,
            );
        })
        .sort((left, right) => {
            const timeDifference =
                Date.parse(right.updatedAt) - Date.parse(left.updatedAt);
            if (!Number.isNaN(timeDifference) && timeDifference !== 0) {
                return timeDifference;
            }
            return left.title.localeCompare(right.title, "vi");
        });
}
