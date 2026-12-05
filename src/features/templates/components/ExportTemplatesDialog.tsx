import { useEffect, useRef, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { formatPointsTenths, sumPointsTenths } from "@/features/exercises";
import { downloadJson } from "@/shared/lib/file";
import { Alert, Badge, Button, Modal, useToastStore } from "@/shared/components/ui";
import { buildExportFilename } from "../services/buildExportFilename";
import { buildExportPayload } from "../services/buildExportPayload";
import { useExportSelection } from "../hooks/useExportSelection";
import type { Template } from "../types";

export interface ExportTemplatesDialogProps {
    open: boolean;
    templates: readonly Template[];
    onClose: () => void;
}

export function ExportTemplatesDialog({
    onClose,
    open,
    templates,
}: ExportTemplatesDialogProps) {
    const selection = useExportSelection(templates);
    const selectAllRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string>();
    const selectedTemplates = selection.selectTemplates(templates);

    useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate = selection.partiallySelected;
        }
    }, [selection.partiallySelected]);

    const handleExport = () => {
        if (selectedTemplates.length === 0) return;
        try {
            const payload = buildExportPayload(selectedTemplates);
            const filename = buildExportFilename(selectedTemplates);
            downloadJson(filename, payload);
            useToastStore.getState().showToast({
                variant: "success",
                message: `Đã export ${selectedTemplates.length} template`,
            });
            onClose();
        } catch {
            setError("Không thể tạo hoặc tải tệp export. Vui lòng thử lại.");
        }
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Export template"
            description="Chọn các template cần xuất ra tệp JSON. Bản nháp tự động chưa lưu sẽ không được xuất."
            closeLabel="Đóng"
            size="medium"
            footer={
                <div className="flex w-full flex-col-reverse gap-gutter-sm sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="w-full sm:w-auto"
                    >
                        Hủy
                    </Button>
                    <Button
                        type="button"
                        disabled={selection.selectedCount === 0}
                        onClick={handleExport}
                        className="w-full sm:w-auto"
                    >
                        <FiDownload aria-hidden="true" />
                        Export {selection.selectedCount} template
                    </Button>
                </div>
            }
        >
            <div className="grid gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <label
                        htmlFor="export-select-all"
                        className="flex min-h-12 cursor-pointer items-center gap-gutter-sm text-label-lg"
                    >
                        <input
                            ref={selectAllRef}
                            id="export-select-all"
                            type="checkbox"
                            checked={selection.allSelected}
                            aria-checked={
                                selection.partiallySelected
                                    ? "mixed"
                                    : selection.allSelected
                            }
                            onChange={selection.toggleAll}
                            className="size-5 rounded-sm border-outline accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        />
                        Chọn tất cả
                    </label>
                    <p
                        aria-live="polite"
                        className="text-body-sm text-on-surface-variant"
                    >
                        Đã chọn {selection.selectedCount}/{templates.length}
                    </p>
                </div>

                {templates.length === 0 ? (
                    <p className="rounded-default border border-outline-variant p-gutter-md text-body-sm text-on-surface-variant">
                        Chưa có template để export.
                    </p>
                ) : (
                    <ul
                        aria-label="Danh sách template cần export"
                        className="grid max-h-screen gap-gutter-sm overflow-y-auto"
                    >
                        {templates.map((template) => (
                            <li key={template.id}>
                                <label
                                    htmlFor={`export-template-${template.id}`}
                                    className="flex min-h-16 cursor-pointer items-start gap-gutter-md rounded-md border border-outline-variant p-gutter-md hover:bg-surface-container-low"
                                >
                                    <input
                                        id={`export-template-${template.id}`}
                                        type="checkbox"
                                        checked={selection.selectedIds.includes(
                                            template.id,
                                        )}
                                        onChange={() => selection.toggle(template.id)}
                                        className="mt-1 size-5 shrink-0 rounded-sm border-outline accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                    />
                                    <span className="grid min-w-0 flex-1 gap-gutter-xs">
                                        <span className="flex flex-wrap items-center gap-gutter-sm">
                                            <span className="truncate font-semibold">
                                                {template.title}
                                            </span>
                                            <Badge
                                                variant={
                                                    template.status === "published"
                                                        ? "success"
                                                        : "neutral"
                                                }
                                            >
                                                {template.status === "published"
                                                    ? "Đã xuất bản"
                                                    : "Bản nháp"}
                                            </Badge>
                                        </span>
                                        <span className="text-body-sm text-on-surface-variant">
                                            {template.questions.length} câu hỏi ·{" "}
                                            {formatPointsTenths(
                                                sumPointsTenths(template.questions),
                                            )}{" "}
                                            điểm
                                        </span>
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                )}

                {error && (
                    <Alert variant="error">
                        <p>{error}</p>
                    </Alert>
                )}
            </div>
        </Modal>
    );
}
