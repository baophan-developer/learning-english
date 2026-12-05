import {
    useCallback,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
} from "react";
import {
    FiAlertCircle,
    FiCloud,
    FiFileText,
    FiFolder,
    FiTrash2,
    FiUpload,
} from "react-icons/fi";
import { Alert, Button, Checkbox, Modal, useToastStore } from "@/shared/components/ui";
import { formatFileSize } from "@/shared/lib/formatFileSize";
import { useTemplateStore } from "../store/useTemplateStore";
import { findTitleConflicts } from "../services/findTitleConflicts";
import { planImport } from "../services/planImport";
import { useImportTemplatesFlow } from "../hooks/useImportTemplatesFlow";
import type { InvalidImportTemplate } from "../services/parseImportText";
import type { Template } from "../types";

const EMPTY_TEMPLATES: Template[] = [];

export interface ImportTemplatesDialogProps {
    open: boolean;
    onClose: () => void;
}

export function ImportTemplatesDialog({ onClose, open }: ImportTemplatesDialogProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const dropzoneRef = useRef<HTMLDivElement>(null);
    const shouldFocusDropzone = useRef(false);
    const [dragging, setDragging] = useState(false);
    const [overwrite, setOverwrite] = useState(true);
    const [submitError, setSubmitError] = useState<string>();
    const flow = useImportTemplatesFlow();
    const storedTemplates = useTemplateStore((state) => state.templates);
    const isBusy = flow.status === "importing";
    const validTemplates = flow.result?.valid ?? EMPTY_TEMPLATES;
    const conflicts = useMemo(
        () => (flow.result ? findTitleConflicts(storedTemplates, validTemplates) : []),
        [flow.result, storedTemplates, validTemplates],
    );
    const conflictCount = conflicts.filter((conflict) => conflict.existingId).length;
    const newCount = validTemplates.length - conflictCount;
    const importable = flow.status === "ready" && validTemplates.length > 0;
    const resultCount =
        (flow.result?.valid.length ?? 0) + (flow.result?.invalid.length ?? 0);

    const setDropzoneRef = useCallback((node: HTMLDivElement | null) => {
        dropzoneRef.current = node;
        if (node && shouldFocusDropzone.current) {
            node.focus();
            shouldFocusDropzone.current = false;
        }
    }, []);

    const handleClose = () => {
        if (isBusy) return;
        flow.reset();
        setOverwrite(true);
        setSubmitError(undefined);
        onClose();
    };

    const handleFiles = (files: readonly File[]) => {
        if (isBusy) return;
        setSubmitError(undefined);
        flow.selectFiles(files);
    };

    const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
        handleFiles(Array.from(event.currentTarget.files ?? []));
        event.currentTarget.value = "";
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setDragging(false);
        if (event.dataTransfer.files.length > 0) {
            handleFiles(Array.from(event.dataTransfer.files));
        }
    };

    const handleImport = async () => {
        if (!importable) return;
        flow.startImport();
        setSubmitError(undefined);
        await Promise.resolve();

        try {
            const latestTemplates = useTemplateStore.getState().templates;
            const plan = planImport(latestTemplates, validTemplates, { overwrite });
            const result = useTemplateStore.getState().importTemplates(plan);
            if (!result.ok) {
                flow.returnToReady();
                setSubmitError(
                    result.reason === "storage-full"
                        ? "Không đủ dung lượng lưu trữ của trình duyệt. Hãy export các template cần giữ, giải phóng dung lượng rồi thử lại."
                        : "Không thể import. Vui lòng thử lại.",
                );
                return;
            }

            flow.finish();
            const importedCount = plan.created + plan.overwritten + plan.copied;
            const details = [
                plan.overwritten > 0 ? `${plan.overwritten} ghi đè` : "",
                plan.copied > 0 ? `${plan.copied} bản sao` : "",
            ].filter(Boolean);
            useToastStore.getState().showToast({
                variant: "success",
                message: `Đã import ${importedCount} template${details.length ? ` (${details.join(", ")})` : ""}`,
            });
            onClose();
        } catch {
            flow.returnToReady();
            setSubmitError("Không thể import. Vui lòng thử lại.");
        }
    };

    const duplicateAlert =
        conflictCount > 0 ? (
            <Alert variant={overwrite ? "warning" : "info"}>
                {overwrite ? (
                    <>
                        <p>
                            {conflictCount} template trùng tên sẽ bị ghi đè bằng nội dung
                            trong tệp. Thao tác này không thể hoàn tác.
                        </p>
                        <p className="mt-gutter-xs">
                            {conflictNames(validTemplates, conflicts)}
                        </p>
                    </>
                ) : (
                    <p>
                        {conflictCount} template trùng tên sẽ được thêm dưới dạng bản sao.
                    </p>
                )}
            </Alert>
        ) : null;

    return (
        <Modal
            open={open}
            onClose={handleClose}
            title="Import template bài học"
            description="Tải lên tệp JSON chứa cấu trúc kiến thức và bộ câu hỏi để thêm vào Kho template."
            closeLabel="Đóng"
            closeDisabled={isBusy}
            closeOnBackdrop={!isBusy}
            size="medium"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => event.preventDefault()}
            footer={
                <div className="flex w-full flex-col-reverse gap-gutter-sm sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isBusy}
                        onClick={handleClose}
                        className="w-full sm:w-auto"
                    >
                        Hủy
                    </Button>
                    <Button
                        type="button"
                        disabled={!importable}
                        loading={isBusy}
                        aria-busy={isBusy}
                        onClick={() => void handleImport()}
                        className="w-full sm:w-auto"
                    >
                        {isBusy ? (
                            "Đang import…"
                        ) : (
                            <>
                                <FiUpload aria-hidden="true" />
                                Xác nhận import
                            </>
                        )}
                    </Button>
                </div>
            }
        >
            <div className="grid gap-gutter-md">
                {!flow.file ? (
                    <div
                        ref={setDropzoneRef}
                        tabIndex={-1}
                        onClick={(event) => {
                            if (event.target !== fileInputRef.current) {
                                fileInputRef.current?.click();
                            }
                        }}
                        onDragEnter={() => setDragging(true)}
                        onDragLeave={(event) => {
                            const nextTarget = event.relatedTarget;
                            if (
                                !(nextTarget instanceof Node) ||
                                !event.currentTarget.contains(nextTarget)
                            ) {
                                setDragging(false);
                            }
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={handleDrop}
                        className={`grid min-h-56 justify-items-center gap-gutter-sm rounded-lg border border-dashed p-gutter-lg text-center transition-colors duration-state-change ease-state-change ${
                            dragging
                                ? "border-primary bg-primary-container/20"
                                : "border-outline-variant bg-surface-container-low hover:border-primary"
                        }`}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".json,application/json"
                            multiple
                            aria-label="Chọn tệp JSON để import"
                            tabIndex={-1}
                            onChange={handleFileInput}
                            className="sr-only"
                        />
                        <span className="inline-flex size-14 items-center justify-center rounded-full bg-secondary-container text-primary">
                            <FiCloud aria-hidden="true" className="size-7" />
                        </span>
                        <div className="grid gap-gutter-xs">
                            <p className="text-title-md">
                                Kéo thả tệp vào đây hoặc nhấn để chọn tệp
                            </p>
                            <p className="text-body-sm text-on-surface-variant">
                                Hỗ trợ định dạng <code className="font-mono">.json</code>{" "}
                                · Dung lượng tối đa 5 MB
                            </p>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={(event) => {
                                event.stopPropagation();
                                fileInputRef.current?.click();
                            }}
                        >
                            <FiFolder aria-hidden="true" />
                            Chọn tệp từ máy
                        </Button>
                    </div>
                ) : (
                    <div
                        className="flex min-w-0 items-center gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md"
                        aria-live="polite"
                    >
                        <FiFileText
                            aria-hidden="true"
                            className="size-6 shrink-0 text-primary"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-label-lg" title={flow.file.name}>
                                {flow.file.name}
                            </p>
                            <p className="text-body-sm text-on-surface-variant">
                                {formatFileSize(flow.file.size)} ·{" "}
                                {flow.status === "reading"
                                    ? "Đang đọc…"
                                    : flow.status === "ready"
                                      ? "Sẵn sàng import"
                                      : flow.status === "importing"
                                        ? "Đang import…"
                                        : "Tệp không hợp lệ"}
                            </p>
                        </div>
                        <button
                            type="button"
                            aria-label="Bỏ tệp đã chọn"
                            disabled={isBusy}
                            onClick={() => {
                                flow.clearFile();
                                setSubmitError(undefined);
                                setOverwrite(true);
                                shouldFocusDropzone.current = true;
                            }}
                            className="inline-flex size-10 shrink-0 items-center justify-center rounded-default text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <FiTrash2 aria-hidden="true" className="size-5" />
                        </button>
                    </div>
                )}

                {flow.notice && (
                    <p role="status" className="text-body-sm text-on-surface-variant">
                        {flow.notice}
                    </p>
                )}

                {flow.error && (
                    <Alert variant="error">
                        <p>{flow.error}</p>
                    </Alert>
                )}

                {flow.status === "ready" && (
                    <section aria-live="polite" className="grid gap-gutter-sm">
                        <p className="text-body-sm">
                            Tìm thấy {resultCount} template
                            {newCount > 0 ? `: ${newCount} mới` : ""}
                            {conflictCount > 0 ? `, ${conflictCount} trùng tên` : ""}
                            {(flow.result?.invalid.length ?? 0) > 0
                                ? `, ${flow.result?.invalid.length} không hợp lệ`
                                : ""}
                        </p>
                        {duplicateAlert}
                        {validTemplates.length === 0 && (
                            <Alert variant="error">
                                <p>Không có template hợp lệ để import.</p>
                            </Alert>
                        )}
                        {(flow.result?.invalid.length ?? 0) > 0 && (
                            <InvalidTemplateList templates={flow.result?.invalid ?? []} />
                        )}
                    </section>
                )}

                <Checkbox
                    label="Ghi đè nếu trùng tên template đã có trong kho"
                    checked={overwrite}
                    onChange={(event) => setOverwrite(event.currentTarget.checked)}
                />

                {submitError && (
                    <Alert variant="error">
                        <p>{submitError}</p>
                    </Alert>
                )}
            </div>
        </Modal>
    );
}

function conflictNames(
    templates: readonly Template[],
    conflicts: ReturnType<typeof findTitleConflicts>,
): string {
    const names = templates
        .filter((_, index) => conflicts[index]?.existingId)
        .map((template) => template.title);
    const shown = names.slice(0, 5);
    const rest = names.length - shown.length;
    return `${shown.join(", ")}${rest > 0 ? ` và ${rest} template khác` : ""}`;
}

interface InvalidTemplateListProps {
    templates: InvalidImportTemplate[];
}

function InvalidTemplateList({ templates }: InvalidTemplateListProps) {
    return (
        <details className="rounded-default border border-outline-variant p-gutter-md">
            <summary className="cursor-pointer text-label-lg">
                Xem {templates.length} mục không hợp lệ
            </summary>
            <ul className="mt-gutter-sm grid gap-gutter-sm">
                {templates.map((item) => (
                    <li key={item.index} className="text-body-sm">
                        <p className="font-semibold">
                            {item.title || `Mục #${item.index + 1}`}
                        </p>
                        <ul className="list-inside list-disc text-on-surface-variant">
                            {item.errors.map((error) => (
                                <li key={error}>
                                    <FiAlertCircle
                                        aria-hidden="true"
                                        className="mr-gutter-xs inline size-3.5"
                                    />
                                    {error}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </details>
    );
}
