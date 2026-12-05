import type { Template } from "../types";
import { findTitleConflicts } from "./findTitleConflicts";

function template(id: string, title: string, updatedAt: string): Template {
    return {
        id,
        title,
        description: "",
        status: "draft",
        knowledge: "",
        questions: [],
        createdAt: updatedAt,
        updatedAt,
    };
}

describe("findTitleConflicts", () => {
    it("so sánh tên chuẩn hóa và chọn template trùng được cập nhật gần nhất", () => {
        const result = findTitleConflicts(
            [
                template("old", "  Bài   học mẫu ", "2026-01-01T00:00:00Z"),
                template("new", "BÀI HỌC MẪU", "2026-02-01T00:00:00Z"),
            ],
            [template("incoming", "Bài học mẫu", "2026-03-01T00:00:00Z")],
        );

        expect(result).toEqual([{ incomingId: "incoming", existingId: "new" }]);
    });

    it("chuẩn hóa NFC nhưng giữ phân biệt dấu tiếng Việt", () => {
        const result = findTitleConflicts(
            [template("a", "Café", "2026-01-01T00:00:00Z")],
            [
                template("same", "Cafe\u0301", "2026-01-02T00:00:00Z"),
                template("different", "Cafe", "2026-01-02T00:00:00Z"),
            ],
        );
        expect(result.map((conflict) => conflict.existingId)).toEqual(["a", undefined]);
    });
});
