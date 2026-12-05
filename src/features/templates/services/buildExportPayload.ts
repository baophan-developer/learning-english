import { EXPORT_FORMAT, EXPORT_SCHEMA_VERSION } from "../constants";
import type { Template } from "../types";

export interface ExportPayload {
    format: typeof EXPORT_FORMAT;
    schemaVersion: number;
    exportedAt: string;
    templates: Template[];
}

export function buildExportPayload(
    templates: readonly Template[],
    now: Date | string = new Date(),
): ExportPayload {
    return {
        format: EXPORT_FORMAT,
        schemaVersion: EXPORT_SCHEMA_VERSION,
        exportedAt: typeof now === "string" ? now : now.toISOString(),
        templates: templates.map((template) => ({
            id: template.id,
            title: template.title,
            description: template.description,
            level: template.level,
            status: template.status,
            knowledge: template.knowledge,
            questions: template.questions,
            createdAt: template.createdAt,
            updatedAt: template.updatedAt,
        })),
    };
}
