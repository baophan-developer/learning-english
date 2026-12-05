import { useRef, useState } from "react";
import { FileReadError, readFileAsText } from "@/shared/lib/file";
import { checkImportFile } from "../services/checkImportFile";
import {
    ImportFileError,
    parseImportText,
    type ParseImportResult,
} from "../services/parseImportText";

export type ImportFlowStatus =
    | "idle"
    | "checking"
    | "reading"
    | "ready"
    | "error"
    | "importing"
    | "done";

export interface ImportFlowState {
    status: ImportFlowStatus;
    file?: File;
    result?: ParseImportResult;
    error?: string;
    notice?: string;
}

export interface UseImportTemplatesFlowResult extends ImportFlowState {
    selectFiles: (files: readonly File[]) => void;
    clearFile: () => void;
    reset: () => void;
    startImport: () => void;
    returnToReady: () => void;
    finish: () => void;
}

const initialState: ImportFlowState = { status: "idle" };

export function useImportTemplatesFlow(): UseImportTemplatesFlowResult {
    const [state, setState] = useState<ImportFlowState>(initialState);
    const requestId = useRef(0);

    const reset = () => {
        requestId.current += 1;
        setState(initialState);
    };

    const selectFiles = (files: readonly File[]) => {
        if (files.length === 0) return;
        const file = files[0];
        const currentRequest = ++requestId.current;
        const notice =
            files.length > 1
                ? "Mỗi lần chỉ import một tệp. Đã chọn tệp đầu tiên."
                : undefined;
        setState({ status: "checking", file, notice });

        const check = checkImportFile(file);
        if (!check.ok) {
            setState({ status: "error", file, error: check.message, notice });
            return;
        }

        setState({ status: "reading", file, notice });
        void readFileAsText(file).then(
            (text) => {
                if (requestId.current !== currentRequest) return;
                try {
                    setState({
                        status: "ready",
                        file,
                        result: parseImportText(text),
                        notice,
                    });
                } catch (error) {
                    setState({
                        status: "error",
                        file,
                        error: errorMessage(error),
                        notice,
                    });
                }
            },
            (error: unknown) => {
                if (requestId.current !== currentRequest) return;
                setState({
                    status: "error",
                    file,
                    error: errorMessage(error),
                    notice,
                });
            },
        );
    };

    return {
        ...state,
        selectFiles,
        clearFile: reset,
        reset,
        startImport: () => setState((current) => ({ ...current, status: "importing" })),
        returnToReady: () => setState((current) => ({ ...current, status: "ready" })),
        finish: () => setState((current) => ({ ...current, status: "done" })),
    };
}

function errorMessage(error: unknown): string {
    if (error instanceof ImportFileError || error instanceof FileReadError) {
        return error.message;
    }
    return "Không thể đọc hoặc phân tích tệp. Vui lòng thử lại.";
}
