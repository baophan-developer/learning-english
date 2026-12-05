import { useRef } from "react";
import { FiUser, FiUserPlus } from "react-icons/fi";
import { Modal, useToastStore } from "@/shared/components/ui";
import { DEFAULT_ROLE } from "../constants";
import { useProfile } from "../hooks/useProfile";
import type { ProfileFormValues } from "../types";
import { ProfileForm } from "./ProfileForm";

export type ProfileDialogMode = "onboarding" | "edit";

export interface ProfileDialogProps {
    mode: ProfileDialogMode;
    open: boolean;
    onClose: () => void;
    onSaved?: () => void;
}

export function ProfileDialog({ mode, onClose, onSaved, open }: ProfileDialogProps) {
    const { profile, saveProfile } = useProfile();
    const showToast = useToastStore((state) => state.showToast);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const effectiveMode = profile ? mode : "onboarding";
    const isOnboarding = effectiveMode === "onboarding";
    const title = isOnboarding ? "Chào mừng đến với Học Liệu Studio" : "Hồ sơ của bạn";
    const description = isOnboarding
        ? "Nhập tên hiển thị và chọn chức vụ của bạn để cá nhân hóa không gian làm việc."
        : "Cập nhật tên hiển thị và chức vụ của bạn.";

    const handleSubmit = (values: ProfileFormValues) => {
        const result = saveProfile(values);
        if (result.ok) {
            showToast({
                message: isOnboarding ? `Xin chào, ${values.name}!` : "Đã cập nhật hồ sơ",
                variant: "success",
            });
        } else {
            showToast({
                message: "Không thể lưu hồ sơ. Bạn sẽ được hỏi lại ở lần mở sau.",
                variant: "error",
            });
        }
        onSaved?.();
        onClose();
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            description={description}
            icon={isOnboarding ? FiUserPlus : FiUser}
            initialFocusRef={nameInputRef}
            dismissible={!isOnboarding}
            closeLabel="Đóng"
            size="large"
        >
            {open && (
                <ProfileForm
                    key={isOnboarding ? "onboarding" : "edit"}
                    ref={nameInputRef}
                    defaultValues={
                        profile
                            ? { name: profile.name, role: profile.role }
                            : { name: "", role: DEFAULT_ROLE }
                    }
                    onSubmit={handleSubmit}
                    submitLabel={isOnboarding ? "Bắt đầu sử dụng" : "Lưu thay đổi"}
                    onCancel={isOnboarding ? undefined : onClose}
                />
            )}
        </Modal>
    );
}
