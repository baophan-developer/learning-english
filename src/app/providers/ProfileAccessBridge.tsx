import { useEffect } from "react";
import { useProfileStore } from "@/features/profile";
import { useAccessStore } from "@/shared/access/useAccessStore";

export function ProfileAccessBridge() {
    const profile = useProfileStore((state) => state.profile);

    useEffect(() => {
        useAccessStore.getState().setCurrentUser(
            profile
                ? {
                      id: profile.id,
                      name: profile.name,
                      roles: [profile.role],
                      permissions: [],
                  }
                : null,
        );

        return () => {
            useAccessStore.getState().setCurrentUser(null);
        };
    }, [profile]);

    return null;
}
