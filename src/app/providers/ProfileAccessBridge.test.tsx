import { render, waitFor } from "@testing-library/react";
import { useProfileStore } from "@/features/profile";
import { useAccessStore } from "@/shared/access/useAccessStore";
import { ProfileAccessBridge } from "./ProfileAccessBridge";

const profile = {
    id: "profile-access-test",
    name: "Thảo My",
    role: "student" as const,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("ProfileAccessBridge", () => {
    beforeEach(() => {
        useProfileStore.setState({ profile: null, hasHydrated: true });
        useAccessStore.getState().setCurrentUser(null);
    });

    it("syncs the current profile with access and clears it on unmount", async () => {
        useProfileStore.setState({ profile, hasHydrated: true });
        const { unmount } = render(<ProfileAccessBridge />);

        await waitFor(() =>
            expect(useAccessStore.getState().currentUser).toEqual({
                id: profile.id,
                name: profile.name,
                roles: ["student"],
                permissions: [],
            }),
        );

        unmount();
        expect(useAccessStore.getState().currentUser).toBeNull();
    });

    it("clears access when no profile exists", async () => {
        useAccessStore.getState().setCurrentUser({
            id: "stale",
            name: "Cũ",
            roles: ["teacher"],
            permissions: [],
        });
        render(<ProfileAccessBridge />);

        await waitFor(() => expect(useAccessStore.getState().currentUser).toBeNull());
    });
});
