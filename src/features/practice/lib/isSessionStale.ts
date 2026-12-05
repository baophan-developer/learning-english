import type { Template } from "@/features/templates";
import type { PracticeSession } from "../types";

export function isSessionStale(session: PracticeSession, template: Template): boolean {
    return (
        session.templateId !== template.id ||
        session.templateUpdatedAt !== template.updatedAt
    );
}
