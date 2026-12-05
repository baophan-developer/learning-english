import { useEffect } from "react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { useTemplateDraftStore } from "../store/useTemplateDraftStore";
import { useTemplateDraftStatusStore } from "../store/useTemplateDraftStatusStore";
import type { TemplateDraft, TemplateDraftKey, TemplateFormValues } from "../types";

export type DraftStatus =
    | { state: "unchanged" }
    | { state: "saving" }
    | { state: "saved"; savedAt: string }
    | { state: "error" };

interface UseTemplateDraftOptions {
    key: TemplateDraftKey;
    values: TemplateFormValues;
    baseline: TemplateFormValues;
    enabled?: boolean;
}

export function useTemplateDraft({
    baseline,
    enabled = true,
    key,
    values,
}: UseTemplateDraftOptions): DraftStatus {
    const debouncedValues = useDebounce(values, 1000);
    const saveDraft = useTemplateDraftStore((state) => state.saveDraft);
    const savedDraft = useTemplateDraftStore((state) => state.drafts[key]);
    const saveError = useTemplateDraftStatusStore((state) => state.errors[key]);
    const setError = useTemplateDraftStatusStore((state) => state.setError);
    const clearError = useTemplateDraftStatusStore((state) => state.clearError);
    const debouncedSnapshot = JSON.stringify(debouncedValues);
    const currentSnapshot = JSON.stringify(values);
    const baselineSnapshot = JSON.stringify(baseline);

    useEffect(() => {
        if (!enabled || debouncedSnapshot !== currentSnapshot) return;

        if (debouncedSnapshot === baselineSnapshot) return;

        const draft: TemplateDraft = {
            ...debouncedValues,
            savedAt: new Date().toISOString(),
        };

        try {
            saveDraft(key, draft);
            clearError(key);
        } catch (error) {
            setError(
                key,
                error instanceof Error ? error.message : "Không thể lưu bản nháp.",
            );
        }
    }, [
        baselineSnapshot,
        debouncedSnapshot,
        debouncedValues,
        currentSnapshot,
        enabled,
        key,
        saveDraft,
        clearError,
        setError,
    ]);

    if (!enabled || currentSnapshot === baselineSnapshot) {
        return { state: "unchanged" };
    }
    if (debouncedSnapshot !== currentSnapshot) return { state: "saving" };
    if (saveError) return { state: "error" };

    if (savedDraft) {
        const { savedAt, ...savedValues } = savedDraft;
        if (JSON.stringify(savedValues) === currentSnapshot) {
            return { state: "saved", savedAt };
        }
    }
    return { state: "saving" };
}
