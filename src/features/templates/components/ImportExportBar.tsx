import { useImperativeHandle, useState, type Ref } from "react";
import { FiDownload, FiUpload } from "react-icons/fi";
import { Button } from "@/shared/components/ui";
import { cn } from "@/shared/lib/cn";
import { useTemplateStore } from "../store/useTemplateStore";
import type { Template } from "../types";
import { ExportTemplatesDialog } from "./ExportTemplatesDialog";
import { ImportTemplatesDialog } from "./ImportTemplatesDialog";

export interface ImportExportBarProps {
    className?: string;
    ref?: Ref<ImportExportBarHandle>;
}

export interface ImportExportBarHandle {
    openImport: () => void;
}

export function ImportExportBar({ className, ref }: ImportExportBarProps) {
    const templates = useTemplateStore((state) => state.templates);
    const [importOpen, setImportOpen] = useState(false);
    const [exportOpen, setExportOpen] = useState(false);
    const [exportTemplates, setExportTemplates] = useState<Template[]>([]);
    const hasTemplates = templates.length > 0;

    useImperativeHandle(ref, () => ({ openImport: () => setImportOpen(true) }), []);

    return (
        <>
            <div
                className={cn(
                    "flex w-full flex-col gap-gutter-sm sm:w-auto sm:flex-row",
                    className,
                )}
            >
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => setImportOpen(true)}
                    className="w-full sm:w-auto"
                >
                    <FiUpload aria-hidden="true" />
                    Import template
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    disabled={!hasTemplates}
                    title={!hasTemplates ? "Chưa có template để export" : undefined}
                    aria-describedby={
                        !hasTemplates ? "export-template-description" : undefined
                    }
                    onClick={() => {
                        setExportTemplates(templates);
                        setExportOpen(true);
                    }}
                    className="w-full sm:w-auto"
                >
                    <FiDownload aria-hidden="true" />
                    Export template
                </Button>
                {!hasTemplates && (
                    <span id="export-template-description" className="sr-only">
                        Chưa có template để export
                    </span>
                )}
            </div>
            {importOpen && (
                <ImportTemplatesDialog open onClose={() => setImportOpen(false)} />
            )}
            {exportOpen && (
                <ExportTemplatesDialog
                    open
                    templates={exportTemplates}
                    onClose={() => setExportOpen(false)}
                />
            )}
        </>
    );
}
