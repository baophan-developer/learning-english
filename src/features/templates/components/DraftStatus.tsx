import type { DraftStatus as DraftState } from "../hooks/useTemplateDraft";

interface DraftStatusProps {
    status: DraftState;
}

function formatTime(value: string) {
    return new Intl.DateTimeFormat("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(new Date(value));
}

export function DraftStatus({ status }: DraftStatusProps) {
    if (status.state === "saving") {
        return (
            <p aria-live="polite" className="text-body-sm text-on-surface-variant">
                Đang lưu nháp…
            </p>
        );
    }

    if (status.state === "saved") {
        return (
            <p aria-live="polite" className="text-body-sm text-on-surface-variant">
                Đã lưu nháp · {formatTime(status.savedAt)}
            </p>
        );
    }

    if (status.state === "error") {
        return (
            <p
                aria-live="polite"
                className="text-body-sm text-error"
                title="Hãy lưu template để tránh mất dữ liệu."
            >
                Không thể lưu nháp. Hãy lưu template để tránh mất dữ liệu.
            </p>
        );
    }

    return (
        <p aria-live="polite" className="text-body-sm text-on-surface-variant">
            Chưa có thay đổi
        </p>
    );
}
