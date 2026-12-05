import { sumPointsTenths } from "@/features/exercises";
import type { Template } from "@/features/templates";
import type { LessonSummary } from "../types";

export function toLessonSummary(template: Template): LessonSummary {
    return {
        id: template.id,
        title: template.title,
        description: template.description ?? "",
        level: template.level,
        status: template.status,
        questionCount: template.questions.length,
        totalPoints: sumPointsTenths(template.questions),
        updatedAt: template.updatedAt,
    };
}
