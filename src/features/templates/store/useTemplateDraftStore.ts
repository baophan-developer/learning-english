import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { storage } from "@/shared/lib/storage";
import type { TemplateDraft, TemplateDraftKey } from "../types";

interface TemplateDraftStoreState {
    drafts: Partial<Record<TemplateDraftKey, TemplateDraft>>;
    saveDraft: (key: TemplateDraftKey, draft: TemplateDraft) => void;
    removeDraft: (key: TemplateDraftKey) => void;
}

export const useTemplateDraftStore = create<TemplateDraftStoreState>()(
    persist(
        (set) => ({
            drafts: {},
            saveDraft: (key, draft) =>
                set((state) => ({
                    drafts: { ...state.drafts, [key]: draft },
                })),
            removeDraft: (key) =>
                set((state) => {
                    const drafts = { ...state.drafts };
                    delete drafts[key];
                    return { drafts };
                }),
        }),
        {
            name: "english-lesson-template-drafts",
            version: 1,
            storage: createJSONStorage(() => storage),
            partialize: (state) => ({ drafts: state.drafts }),
        },
    ),
);
