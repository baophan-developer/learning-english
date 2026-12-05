import { downloadJson, FileReadError, readFileAsText } from "./file";

describe("file helpers", () => {
    it("đọc nội dung tệp bất đồng bộ", async () => {
        const file = new File(["nội dung"], "bai-hoc.json");
        Object.defineProperty(file, "text", {
            configurable: true,
            value: jest.fn().mockResolvedValue("nội dung"),
        });

        await expect(readFileAsText(file)).resolves.toBe("nội dung");
    });

    it("trả lỗi có kiểu rõ ràng khi không đọc được tệp", async () => {
        const file = new File(["nội dung"], "bai-hoc.json");
        Object.defineProperty(file, "text", {
            configurable: true,
            value: jest.fn().mockRejectedValue(new Error("read failed")),
        });

        await expect(readFileAsText(file)).rejects.toBeInstanceOf(FileReadError);
    });

    it("tạo liên kết tải JSON rồi dọn tài nguyên", () => {
        const createObjectURL = jest.fn().mockReturnValue("blob:test");
        const revokeObjectURL = jest.fn();
        Object.defineProperty(URL, "createObjectURL", {
            configurable: true,
            value: createObjectURL,
        });
        Object.defineProperty(URL, "revokeObjectURL", {
            configurable: true,
            value: revokeObjectURL,
        });
        const click = jest
            .spyOn(HTMLAnchorElement.prototype, "click")
            .mockImplementation();

        downloadJson("template.json", { title: "Bài học" });

        expect(createObjectURL).toHaveBeenCalledTimes(1);
        expect(click).toHaveBeenCalledTimes(1);
        expect(revokeObjectURL).toHaveBeenCalledWith("blob:test");
        click.mockRestore();
    });
});
