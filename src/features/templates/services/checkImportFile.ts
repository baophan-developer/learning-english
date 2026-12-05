import { MAX_IMPORT_BYTES } from "../constants";

export type ImportFileCheck = { ok: true } | { ok: false; message: string };

export function checkImportFile(file: { name: string; size: number }): ImportFileCheck {
    if (!file.name.toLowerCase().endsWith(".json")) {
        return { ok: false, message: "Chỉ hỗ trợ tệp .json." };
    }
    if (file.size === 0) {
        return { ok: false, message: "Tệp trống." };
    }
    if (file.size > MAX_IMPORT_BYTES) {
        return { ok: false, message: "Tệp vượt quá 5 MB." };
    }
    return { ok: true };
}
