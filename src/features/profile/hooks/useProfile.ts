import { useMemo } from "react";
import { ROLE_OPTIONS } from "../constants";
import { useProfileStore } from "../store/useProfileStore";
import type { ProfileFormValues, UserProfile } from "../types";
import { getInitials } from "@/shared/lib/getInitials";

export interface UseProfileResult {
    profile: UserProfile | null;
    isReady: boolean;
    initials: string;
    roleLabel: string | undefined;
    saveProfile: (input: ProfileFormValues) => { ok: true } | { ok: false };
}

export function useProfile(): UseProfileResult {
    const profile = useProfileStore((state) => state.profile);
    const hasHydrated = useProfileStore((state) => state.hasHydrated);
    const saveProfile = useProfileStore((state) => state.saveProfile);
    const initials = useMemo(() => getInitials(profile?.name ?? ""), [profile?.name]);
    const roleLabel = profile
        ? ROLE_OPTIONS.find((option) => option.value === profile.role)?.label
        : undefined;

    return {
        profile,
        isReady: hasHydrated,
        initials,
        roleLabel,
        saveProfile,
    };
}
