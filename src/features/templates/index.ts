import type { ComponentType } from "react";
import { useTemplateStore } from "./store/useTemplateStore";

export async function loadTemplateListPage(): Promise<ComponentType> {
    const { TemplatesPage } = await import("./pages/TemplatesPage");
    return TemplatesPage;
}

export async function loadTemplateCreatePage(): Promise<ComponentType> {
    const { TemplateNewPage } = await import("./pages/TemplateNewPage");
    return TemplateNewPage;
}

export async function loadTemplateEditPage(): Promise<ComponentType> {
    const { TemplateEditPage } = await import("./pages/TemplateEditPage");
    return TemplateEditPage;
}

export function getTemplateById(id: string) {
    return useTemplateStore.getState().getTemplate(id);
}

export { templateSchema } from "./schema";
export {
    EXPORT_FORMAT,
    EXPORT_SCHEMA_VERSION,
    MAX_IMPORT_BYTES,
    MAX_IMPORT_TEMPLATES,
    TEMPLATE_LEVEL_LABELS,
} from "./constants";
export { useTemplateDraftStore } from "./store/useTemplateDraftStore";
export { useTemplateStore };
export type { ImportTemplatesResult } from "./store/useTemplateStore";
export { ImportFileError, parseImportText } from "./services/parseImportText";
export { checkImportFile } from "./services/checkImportFile";
export { planImport } from "./services/planImport";
export { findTitleConflicts } from "./services/findTitleConflicts";
export { buildExportPayload } from "./services/buildExportPayload";
export { buildExportFilename } from "./services/buildExportFilename";
export { ImportExportBar } from "./components/ImportExportBar";
export type {
    ImportExportBarHandle,
    ImportExportBarProps,
} from "./components/ImportExportBar";
export { ImportTemplatesDialog } from "./components/ImportTemplatesDialog";
export { ExportTemplatesDialog } from "./components/ExportTemplatesDialog";
export type {
    Template,
    TemplateDraft,
    TemplateDraftKey,
    TemplateFormValues,
    TemplateLevel,
    TemplateStatus,
} from "./types";
