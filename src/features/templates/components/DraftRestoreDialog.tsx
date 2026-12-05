import { Button, Modal } from "@/shared/components/ui";

interface DraftRestoreDialogProps {
    open: boolean;
    savedAt: string;
    onRestore: () => void;
    onDiscard: () => void;
}

function formatTime(value: string) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "không rõ thời gian";
    return new Intl.DateTimeFormat("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(date);
}

export function DraftRestoreDialog({
    onDiscard,
    onRestore,
    open,
    savedAt,
}: DraftRestoreDialogProps) {
    return (
        <Modal
            open={open}
            onClose={onDiscard}
            title="Khôi phục bản nháp?"
            description={`Bạn có bản nháp chưa lưu lúc ${formatTime(savedAt)}.`}
            closeOnBackdrop={false}
            footer={
                <>
                    <Button variant="outline" onClick={onDiscard}>
                        Bỏ bản nháp
                    </Button>
                    <Button onClick={onRestore}>Khôi phục</Button>
                </>
            }
        >
            Nội dung bản nháp sẽ thay thế dữ liệu đang có trong biểu mẫu.
        </Modal>
    );
}
