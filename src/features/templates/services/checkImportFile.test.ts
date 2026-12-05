import { MAX_IMPORT_BYTES } from "../constants";
import { checkImportFile } from "./checkImportFile";

describe("checkImportFile", () => {
    it("chấp nhận đuôi JSON không phân biệt hoa thường đến đúng giới hạn", () => {
        expect(checkImportFile({ name: "Bai-hoc.JSON", size: MAX_IMPORT_BYTES })).toEqual(
            {
                ok: true,
            },
        );
    });

    it.each([
        [{ name: "bai-hoc.txt", size: 10 }, "Chỉ hỗ trợ tệp .json."],
        [{ name: "bai-hoc", size: 10 }, "Chỉ hỗ trợ tệp .json."],
        [{ name: "bai-hoc.json", size: 0 }, "Tệp trống."],
        [{ name: "bai-hoc.json", size: MAX_IMPORT_BYTES + 1 }, "Tệp vượt quá 5 MB."],
    ])("từ chối tệp không hợp lệ", (file, message) => {
        expect(checkImportFile(file)).toEqual({ ok: false, message });
    });
});
