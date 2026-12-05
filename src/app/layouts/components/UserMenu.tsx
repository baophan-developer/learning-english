import { useState } from "react";
import { Avatar } from "@/shared/components/ui";
import { ProfileDialog, useProfile } from "@/features/profile";

export function UserMenu() {
    const { profile, initials, roleLabel } = useProfile();
    const [open, setOpen] = useState(false);
    const name = profile?.name ?? "Người dùng mới";
    const role = roleLabel ?? "Chưa chọn chức vụ";

    return (
        <>
            <button
                type="button"
                aria-label={`Chỉnh sửa hồ sơ: ${name}, ${role}`}
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="flex min-h-10 min-w-10 items-center gap-gutter-sm rounded-default p-gutter-xs text-left hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <Avatar initials={profile ? initials : "?"} />
                <span className="hidden min-w-0 lg:grid">
                    <span className="max-w-48 truncate text-label-lg text-on-surface">
                        {name}
                    </span>
                    <span className="truncate text-body-sm text-on-surface-variant">
                        {role}
                    </span>
                </span>
            </button>
            <ProfileDialog mode="edit" open={open} onClose={() => setOpen(false)} />
        </>
    );
}
