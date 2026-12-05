import type { TemplateLevel } from "./types";

export const TEMPLATE_LEVEL_LABELS: Record<TemplateLevel, string> = {
    basic: "Cơ bản (A1-A2)",
    intermediate: "Trung bình (B1-B2)",
    advanced: "Nâng cao (C1)",
};

export const EXPORT_FORMAT = "hoc-lieu-templates";
export const EXPORT_SCHEMA_VERSION = 2;
export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
export const MAX_IMPORT_TEMPLATES = 200;
