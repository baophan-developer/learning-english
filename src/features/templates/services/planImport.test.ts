import type { Template } from "../types";
import { planImport } from "./planImport";

function template(
    id: string,
    title: string,
    createdAt = "2026-01-01T00:00:00.000Z",
    updatedAt = createdAt,
): Template {
    return {
        id,
        title,
        description: "Nội dung",
        status: "draft",
        knowledge: "",
        questions: [],
        createdAt,
        updatedAt,
    };
}

describe("planImport", () => {
    it("tạo id mới cho template mới và không sửa mảng đầu vào", () => {
        const existing = [template("existing", "Đã có")];
        const incoming = [template("untrusted-id", "Bài mới")];
        const result = planImport(
            existing,
            incoming,
            { overwrite: true },
            {
                now: "2026-05-01T00:00:00.000Z",
                createId: () => "new-id",
            },
        );

        expect(result.templates[1]).toMatchObject({
            id: "new-id",
            createdAt: "2026-01-01T00:00:00.000Z",
            updatedAt: "2026-05-01T00:00:00.000Z",
        });
        expect(existing).toHaveLength(1);
        expect(incoming[0].id).toBe("untrusted-id");
    });

    it("ghi đè theo tên, giữ id và createdAt của bản lưu", () => {
        const result = planImport(
            [template("saved-id", "Bài học", "2025-01-01T00:00:00.000Z")],
            [template("incoming-id", " bài   HỌC ")],
            { overwrite: true },
            { now: "2026-05-01T00:00:00.000Z" },
        );

        expect(result).toMatchObject({ created: 0, overwritten: 1, copied: 0 });
        expect(result.templates[0]).toMatchObject({
            id: "saved-id",
            createdAt: "2025-01-01T00:00:00.000Z",
            updatedAt: "2026-05-01T00:00:00.000Z",
        });
    });

    it("ghi đè bản trùng mới nhất và thêm bản sao với id mới khi bỏ ghi đè", () => {
        const existing = [
            template(
                "old",
                "Bài học",
                "2025-01-01T00:00:00.000Z",
                "2025-02-01T00:00:00.000Z",
            ),
            template(
                "new",
                "Bài học",
                "2025-03-01T00:00:00.000Z",
                "2025-04-01T00:00:00.000Z",
            ),
        ];
        const incoming = [template("new", "Bài học")];
        const overwritten = planImport(
            existing,
            incoming,
            { overwrite: true },
            {
                now: "2026-05-01T00:00:00.000Z",
            },
        );
        const copied = planImport(
            existing,
            incoming,
            { overwrite: false },
            {
                now: "2026-05-01T00:00:00.000Z",
                createId: () => "copy-id",
            },
        );

        expect(overwritten.templates[1].id).toBe("new");
        expect(copied.templates[2]).toMatchObject({
            id: "copy-id",
            title: "Bài học (bản sao)",
            status: "draft",
        });
        expect(copied.copied).toBe(1);
    });
});
