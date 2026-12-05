import type { LessonSummary } from "../types";
import { LessonCard } from "./LessonCard";

interface LessonListProps {
    lessons: LessonSummary[];
}

export function LessonList({ lessons }: LessonListProps) {
    return (
        <ul aria-label="Danh sách bài học" className="grid gap-gutter-md">
            {lessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
            ))}
        </ul>
    );
}
