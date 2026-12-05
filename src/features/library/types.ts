import type { TemplateLevel, TemplateStatus } from "@/features/templates";

export interface LessonSummary {
    id: string;
    title: string;
    description: string;
    level?: TemplateLevel;
    status: TemplateStatus;
    questionCount: number;
    totalPoints: number;
    updatedAt: string;
}
