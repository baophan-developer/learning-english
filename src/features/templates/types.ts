import type { Question } from "@/features/exercises";

export interface TemplateFormValues {
    title: string;
    description: string;
    level?: TemplateLevel;
    status: TemplateStatus;
    knowledge: string;
    questions: Question[];
}

export type TemplateLevel = "basic" | "intermediate" | "advanced";
export type TemplateStatus = "draft" | "published";

export interface Template extends TemplateFormValues {
    id: string;
    createdAt: string;
    updatedAt: string;
}

export interface TemplateDraft extends TemplateFormValues {
    savedAt: string;
}

export type TemplateDraftKey = "new" | string;
