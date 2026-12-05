export class FileReadError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "FileReadError";
    }
}

export function downloadJson(filename: string, data: unknown): void {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    try {
        document.body.appendChild(link);
        link.click();
    } finally {
        link.remove();
        URL.revokeObjectURL(url);
    }
}

export async function readFileAsText(file: File): Promise<string> {
    try {
        if (typeof file.text === "function") return await file.text();
        return await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result ?? ""));
            reader.onerror = () => reject(new FileReadError("Không thể đọc tệp."));
            reader.readAsText(file);
        });
    } catch (error) {
        if (error instanceof FileReadError) throw error;
        throw new FileReadError("Không thể đọc tệp.");
    }
}
