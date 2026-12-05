import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createId } from "@/shared/lib/id";
import { storage } from "@/shared/lib/storage";
import { profileFormSchema, userProfileSchema } from "../schema";
import type { ProfileFormValues, UserProfile } from "../types";

const PROFILE_STORAGE_KEY = "english-lesson-profile";

interface ProfileState {
    profile: UserProfile | null;
    hasHydrated: boolean;
}

interface ProfileStore extends ProfileState {
    saveProfile: (input: ProfileFormValues) => { ok: true } | { ok: false };
    setHasHydrated: () => void;
}

export const useProfileStore = create<ProfileStore>()(
    persist(
        (set, get) => ({
            profile: null,
            hasHydrated: false,
            setHasHydrated: () => set({ hasHydrated: true }),
            saveProfile: (input) => {
                const values = profileFormSchema.validateSync(input, {
                    abortEarly: false,
                });
                const existing = get().profile;
                const now = new Date().toISOString();
                const profile: UserProfile = {
                    id: existing?.id ?? createId(),
                    name: values.name,
                    role: values.role,
                    createdAt: existing?.createdAt ?? now,
                    updatedAt: now,
                };

                try {
                    set({ profile });
                    return { ok: true };
                } catch {
                    return { ok: false };
                }
            },
        }),
        {
            name: PROFILE_STORAGE_KEY,
            version: 1,
            storage: createJSONStorage(() => storage),
            skipHydration: true,
            partialize: (state) => ({ profile: state.profile }),
            migrate: (persistedState) => persistedState as Partial<ProfileState>,
            merge: (persistedState, currentState) => ({
                ...currentState,
                profile: getValidStoredProfile(persistedState),
            }),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated();
            },
        },
    ),
);

function getValidStoredProfile(value: unknown): UserProfile | null {
    if (
        typeof value !== "object" ||
        value === null ||
        !("profile" in value) ||
        value.profile === null
    ) {
        return null;
    }

    try {
        return userProfileSchema.validateSync(value.profile, {
            abortEarly: false,
            stripUnknown: true,
        });
    } catch {
        return null;
    }
}
