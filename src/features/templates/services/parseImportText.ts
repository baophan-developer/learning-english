import * as yup from "yup";
import { EXPORT_FORMAT, EXPORT_SCHEMA_VERSION, MAX_IMPORT_TEMPLATES } from "../constants";
import { templateSchema } from "../schema";
import type { Template } from "../types";
import { normalizeTemplateTitle } from "./normalizeTemplateTitle";

export interface InvalidImportTemplate {
    index: number;
    title?: string;
    errors: string[];
}

export interface ParseImportResult {
    valid: Template[];
    invalid: InvalidImportTemplate[];
}

export class ImportFileError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ImportFileError";
    }
}

interface TemplateInput {
    title?: unknown;
    description?: unknown;
    level?: unknown;
    status?: unknown;
    knowledge?: unknown;
    questions?: unknown;
}

export function parseImportText(text: string): ParseImportResult {
    let parsed: unknown;
    try {
        parsed = JSON.parse(text.replace(/^\uFEFF/, ""));
    } catch {
        throw new ImportFileError("Tệp không phải JSON hợp lệ.");
    }

    if (!isRecord(parsed) || parsed.format !== EXPORT_FORMAT) {
        throw new ImportFileError("Tệp không phải tệp export của Học Liệu Studio.");
    }
    if (!Array.isArray(parsed.templates)) {
        throw new ImportFileError("Tệp thiếu danh sách template hợp lệ.");
    }
    if (
        typeof parsed.schemaVersion !== "number" ||
        !Number.isInteger(parsed.schemaVersion) ||
        parsed.schemaVersion < 1
    ) {
        throw new ImportFileError("Tệp thiếu phiên bản dữ liệu hợp lệ.");
    }
    const schemaVersion = parsed.schemaVersion;
    if (schemaVersion > EXPORT_SCHEMA_VERSION) {
        throw new ImportFileError(
            "Tệp được tạo bởi phiên bản mới hơn của ứng dụng. Hãy cập nhật ứng dụng.",
        );
    }
    if (parsed.templates.length > MAX_IMPORT_TEMPLATES) {
        throw new ImportFileError("Tệp chứa quá nhiều template (tối đa 200).");
    }

    const seenTitles = new Set<string>();
    const valid: Template[] = [];
    const invalid: InvalidImportTemplate[] = [];

    parsed.templates.forEach((item: unknown, index: number) => {
        const source = isRecord(item)
            ? (item as TemplateInput & Record<string, unknown>)
            : undefined;
        if (!source) {
            invalid.push({
                index,
                errors: ["Mục không phải template hợp lệ."],
            });
            return;
        }

        const title = typeof source.title === "string" ? source.title : undefined;
        const normalizedTitle = title ? normalizeTemplateTitle(title) : "";
        if (normalizedTitle && seenTitles.has(normalizedTitle)) {
            invalid.push({
                index,
                title,
                errors: ["Trùng tên với một template khác trong cùng tệp"],
            });
            return;
        }
        if (normalizedTitle) seenTitles.add(normalizedTitle);

        const validationInput = migrateTemplate(source, schemaVersion);
        try {
            const result = templateSchema.validateSync(validationInput, {
                abortEarly: false,
                stripUnknown: true,
            });
            valid.push({
                title: result.title,
                description: result.description,
                level: result.level,
                status: result.status,
                knowledge: result.knowledge,
                questions: result.questions,
                id: "",
                createdAt: validDate(source.createdAt),
                updatedAt: "",
            });
        } catch (error) {
            invalid.push({
                index,
                title,
                errors: yupErrorMessages(error),
            });
        }
    });

    return { valid, invalid };
}

function migrateTemplate(source: TemplateInput, schemaVersion: number): TemplateInput {
    const migrated: TemplateInput = {
        title: source.title,
        description: source.description,
        level: source.level,
        status: source.status,
        knowledge: source.knowledge,
        questions: source.questions,
    };
    if (schemaVersion < 2) {
        migrated.description = "";
        migrated.status = "published";
        migrated.level = undefined;
    }
    return migrated;
}

function yupErrorMessages(error: unknown): string[] {
    if (error instanceof yup.ValidationError) {
        const messages = error.inner.length
            ? error.inner.map((entry) => entry.message)
            : [error.message];
        return [...new Set(messages.filter(Boolean))].slice(0, 3);
    }
    return ["Template không hợp lệ."];
}

function validDate(value: unknown): string {
    return typeof value === "string" && Number.isFinite(Date.parse(value)) ? value : "";
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
