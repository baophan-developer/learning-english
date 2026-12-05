import { act, renderHook, waitFor } from "@testing-library/react";
import { useImportTemplatesFlow } from "./useImportTemplatesFlow";

function jsonFile(title: string): File {
    return new File(
        [
            JSON.stringify({
                format: "hoc-lieu-templates",
                schemaVersion: 2,
                templates: [
                    {
                        title,
                        description: "",
                        status: "draft",
                        knowledge: "",
                        questions: [],
                    },
                ],
            }),
        ],
        `${title}.json`,
        { type: "application/json" },
    );
}

describe("useImportTemplatesFlow", () => {
    it("đọc và phân tích tệp hợp lệ", async () => {
        const { result } = renderHook(() => useImportTemplatesFlow());

        act(() => result.current.selectFiles([jsonFile("Bài học")]));
        expect(result.current.status).toBe("reading");
        await waitFor(() => expect(result.current.status).toBe("ready"));
        expect(result.current.result?.valid[0].title).toBe("Bài học");
    });

    it("báo lỗi kiểm tra và thông báo khi có nhiều tệp", async () => {
        const { result } = renderHook(() => useImportTemplatesFlow());

        act(() =>
            result.current.selectFiles([new File([""], "rong.json"), jsonFile("Bo qua")]),
        );
        expect(result.current.status).toBe("error");
        expect(result.current.error).toBe("Tệp trống.");
        expect(result.current.notice).toBe(
            "Mỗi lần chỉ import một tệp. Đã chọn tệp đầu tiên.",
        );
    });

    it("bỏ qua kết quả đọc cũ khi người dùng xóa tệp", async () => {
        let resolveRead: ((text: string) => void) | undefined;
        const file = jsonFile("Chậm");
        Object.defineProperty(file, "text", {
            configurable: true,
            value: () =>
                new Promise<string>((resolve) => {
                    resolveRead = resolve;
                }),
        });
        const { result } = renderHook(() => useImportTemplatesFlow());

        act(() => result.current.selectFiles([file]));
        act(() => result.current.clearFile());
        await act(async () => {
            resolveRead?.(
                JSON.stringify({
                    format: "hoc-lieu-templates",
                    schemaVersion: 2,
                    templates: [],
                }),
            );
            await Promise.resolve();
        });

        expect(result.current.status).toBe("idle");
        expect(result.current.file).toBeUndefined();
    });
});
