import { useEffect, useRef } from "react";
import { useProfileStore } from "../store/useProfileStore";
import { useProfile } from "../hooks/useProfile";
import { useToastStore } from "@/shared/components/ui";
import { ProfileDialog } from "./ProfileDialog";

export function ProfileGate() {
    const { isReady, profile } = useProfile();
    const setHasHydrated = useProfileStore((state) => state.setHasHydrated);
    const showToast = useToastStore((state) => state.showToast);
    const focusMainAfterClose = useRef(false);

    useEffect(() => {
        let mounted = true;
        void useProfileStore.persist.rehydrate().catch(() => {
            if (!mounted) return;
            setHasHydrated();
            showToast({
                message: "Không thể tải hồ sơ đã lưu.",
                variant: "error",
            });
        });

        return () => {
            mounted = false;
        };
    }, [setHasHydrated, showToast]);

    useEffect(() => {
        if (!focusMainAfterClose.current || !isReady || !profile) return;

        const frame = window.requestAnimationFrame(() => {
            document.getElementById("main-content")?.focus();
            focusMainAfterClose.current = false;
        });
        return () => window.cancelAnimationFrame(frame);
    }, [isReady, profile]);

    return (
        <ProfileDialog
            mode="onboarding"
            open={isReady && profile === null}
            onClose={() => undefined}
            onSaved={() => {
                focusMainAfterClose.current = true;
            }}
        />
    );
}
