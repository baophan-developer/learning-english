import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import { storage } from "@/shared/lib/storage";
import type { Template } from "../types";
import type { ImportPlan } from "../services/planImport";
import { partOfSpeechTemplate } from "./defaults/partOfSpeechTemplate";
import { nounsAndPronounsTemplate } from "./defaults/nounsAndPronounsTemplate";
import { verbsTemplate } from "./defaults/verbsTemplate";
import { presentSimpleTemplate } from "./defaults/presentSimpleTemplate";
import { presentContinuousTemplate } from "./defaults/presentContinuousTemplate";
import { presentPerfectTemplate } from "./defaults/presentPerfectTemplate";
import { presentPerfectContinuousTemplate } from "./defaults/presentPerfectContinuousTemplate";
import {
    pastContinuousTemplate,
    pastPerfectContinuousTemplate,
    pastPerfectTemplate,
    pastSimpleTemplate,
} from "./defaults/pastTenseTemplate";
import {
    futureContinuousTemplate,
    futurePerfectContinuousTemplate,
    futurePerfectTemplate,
    futureSimpleTemplate,
} from "./defaults/futureTenseTemplate";

const STORAGE_KEY = "english-lesson-templates";
const PERSIST_VERSION = 2;
let skipPersistWrite = false;

const templateStorage: StateStorage = {
    getItem: (name) => storage.getItem(name),
    setItem: (name, value) => {
        if (skipPersistWrite) {
            skipPersistWrite = false;
            return;
        }
        storage.setItem(name, value);
    },
    removeItem: (name) => storage.removeItem(name),
};

export type ImportTemplatesResult =
    | { ok: true }
    | { ok: false; reason: "storage-full" | "unknown" };

interface TemplateStoreState {
    templates: Template[];
}

interface TemplateStore extends TemplateStoreState {
    addTemplate: (template: Template) => void;
    updateTemplate: (id: string, values: Template) => void;
    deleteTemplate: (id: string) => void;
    getTemplate: (id: string) => Template | undefined;
    importTemplates: (plan: ImportPlan) => ImportTemplatesResult;
}

export function migrateTemplatePersistedState(
    persistedState: unknown,
): TemplateStoreState {
    if (!isPersistedTemplateState(persistedState)) {
        throw new Error("Không thể khôi phục dữ liệu template đã lưu.");
    }
    return {
        templates: persistedState.templates.map((template) => ({
            ...template,
            description:
                typeof template.description === "string" ? template.description : "",
            status:
                template.status === "draft" || template.status === "published"
                    ? template.status
                    : "published",
            level:
                template.level === "basic" ||
                template.level === "intermediate" ||
                template.level === "advanced"
                    ? template.level
                    : undefined,
        })),
    };
}

function isPersistedTemplateState(value: unknown): value is TemplateStoreState {
    return (
        typeof value === "object" &&
        value !== null &&
        "templates" in value &&
        Array.isArray(value.templates)
    );
}

export const useTemplateStore = create<TemplateStore>()(
    persist(
        (set, get) => ({
            templates: [
                partOfSpeechTemplate,
                nounsAndPronounsTemplate,
                verbsTemplate,
                presentSimpleTemplate,
                presentContinuousTemplate,
                presentPerfectTemplate,
                presentPerfectContinuousTemplate,
                pastSimpleTemplate,
                pastContinuousTemplate,
                pastPerfectTemplate,
                pastPerfectContinuousTemplate,
                futureSimpleTemplate,
                futureContinuousTemplate,
                futurePerfectTemplate,
                futurePerfectContinuousTemplate,
            ],
            addTemplate: (template) =>
                set((state) => {
                    if (state.templates.some((item) => item.id === template.id)) {
                        throw new Error(`Template "${template.id}" đã tồn tại.`);
                    }
                    return { templates: [...state.templates, template] };
                }),
            updateTemplate: (id, values) =>
                set((state) => {
                    if (!state.templates.some((item) => item.id === id)) {
                        throw new Error(`Không tìm thấy template "${id}".`);
                    }
                    return {
                        templates: state.templates.map((item) =>
                            item.id === id ? values : item,
                        ),
                    };
                }),
            deleteTemplate: (id) =>
                set((state) => {
                    if (!state.templates.some((item) => item.id === id)) {
                        throw new Error(`Không tìm thấy template "${id}".`);
                    }
                    return {
                        templates: state.templates.filter((item) => item.id !== id),
                    };
                }),
            getTemplate: (id) => get().templates.find((template) => template.id === id),
            importTemplates: (plan) => {
                const persistedValue = JSON.stringify({
                    state: { templates: plan.templates },
                    version: PERSIST_VERSION,
                });
                try {
                    storage.setItem(STORAGE_KEY, persistedValue);
                } catch (error) {
                    return {
                        ok: false,
                        reason: isStorageFullError(error) ? "storage-full" : "unknown",
                    };
                }
                skipPersistWrite = true;
                try {
                    set({ templates: plan.templates });
                } finally {
                    skipPersistWrite = false;
                }
                return { ok: true };
            },
        }),
        {
            name: STORAGE_KEY,
            version: PERSIST_VERSION,
            storage: createJSONStorage(() => templateStorage),
            partialize: (state) => ({ templates: state.templates }),
            migrate: migrateTemplatePersistedState,
        },
    ),
);

function isStorageFullError(error: unknown): boolean {
    return (
        error instanceof DOMException &&
        (error.name === "QuotaExceededError" || error.code === 22 || error.code === 1014)
    );
}
