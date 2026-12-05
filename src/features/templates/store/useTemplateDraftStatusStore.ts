import { create } from "zustand";
import type { TemplateDraftKey } from "../types";

interface TemplateDraftStatusStore {
    errors: Partial<Record<TemplateDraftKey, string>>;
    setError: (key: TemplateDraftKey, message: string) => void;
    clearError: (key: TemplateDraftKey) => void;
}

export const useTemplateDraftStatusStore = create<TemplateDraftStatusStore>((set) => ({
    errors: {},
    setError: (key, message) =>
        set((state) => ({
            errors: { ...state.errors, [key]: message },
        })),
    clearError: (key) =>
        set((state) => {
            const errors = { ...state.errors };
            delete errors[key];
            return { errors };
        }),
}));
