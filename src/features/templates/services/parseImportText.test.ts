import { parseImportText, ImportFileError } from "./parseImportText";
import { buildExportPayload } from "./buildExportPayload";
import { planImport } from "./planImport";

function payload(templates: unknown[], schemaVersion = 2): string {
    return JSON.stringify({
        format: "hoc-lieu-templates",
        schemaVersion,
        templates,
    });
}

function validTemplate(title = "Bài học") {
    return {
        id: "untrusted",
        title,
        status: "draft",
        description: "",
        knowledge: "",
        questions: [],
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-02T00:00:00.000Z",
    };
}

describe("parseImportText", () => {
    it("bỏ BOM và loại các trường lạ, đồng thời bỏ qua id từ tệp", () => {
        const result = parseImportText(
            `\uFEFF${payload([{ ...validTemplate(), unexpected: true }])}`,
        );
        expect(result.valid).toHaveLength(1);
        expect(result.valid[0]).toMatchObject({ id: "", title: "Bài học" });
        expect(result.valid[0]).not.toHaveProperty("unexpected");
    });

    it("phân biệt lỗi cấp tệp và giới hạn phiên bản", () => {
        expect(() => parseImportText("{")).toThrow("Tệp không phải JSON hợp lệ.");
        expect(() => parseImportText(JSON.stringify({ format: "wrong" }))).toThrow(
            "Tệp không phải tệp export của Học Liệu Studio.",
        );
        expect(() =>
            parseImportText(
                JSON.stringify({
                    format: "hoc-lieu-templates",
                    schemaVersion: 2,
                    templates: null,
                }),
            ),
        ).toThrow("Tệp thiếu danh sách template hợp lệ.");
        expect(() => parseImportText(payload([], 3))).toThrow(
            "Tệp được tạo bởi phiên bản mới hơn của ứng dụng. Hãy cập nhật ứng dụng.",
        );
        expect(() =>
            parseImportText(payload(Array.from({ length: 201 }, () => validTemplate()))),
        ).toThrow("Tệp chứa quá nhiều template (tối đa 200).");
    });

    it("migrate v1 và giữ các mục hợp lệ khi mục khác lỗi", () => {
        const validLegacyTemplate = {
            ...validTemplate("Bài v1"),
            questions: [
                {
                    id: "question-1",
                    type: "single-choice",
                    prompt: "Chọn đáp án",
                    points: 2,
                    hints: [],
                    options: [
                        { id: "one", text: "Một" },
                        { id: "two", text: "Hai" },
                    ],
                    correctOptionId: "one",
                },
            ],
        };
        const result = parseImportText(
            payload(
                [validLegacyTemplate, null, 5, [], { title: "", status: "invalid" }],
                1,
            ),
        );
        expect(result.valid[0]).toMatchObject({
            description: "",
            status: "published",
            level: undefined,
        });
        expect(result.invalid).toHaveLength(4);
        expect(result.invalid[3].errors.length).toBeLessThanOrEqual(3);
    });

    it("đánh dấu tên trùng trong tệp không phân biệt hoa thường và khoảng trắng", () => {
        const result = parseImportText(
            payload([validTemplate(" Bài học "), validTemplate("bài   HỌC")]),
        );
        expect(result.valid).toHaveLength(1);
        expect(result.invalid[0].errors).toContain(
            "Trùng tên với một template khác trong cùng tệp",
        );
    });

    it("không nhập mục sau nếu tên đã xuất hiện ở một mục lỗi", () => {
        const result = parseImportText(
            payload([
                { ...validTemplate("Lặp tên"), status: "không hợp lệ" },
                validTemplate("Lặp tên"),
            ]),
        );

        expect(result.valid).toHaveLength(0);
        expect(result.invalid[1].errors).toContain(
            "Trùng tên với một template khác trong cùng tệp",
        );
    });

    it("không làm nhiễm prototype từ khóa nguy hiểm", () => {
        parseImportText(
            '{"format":"hoc-lieu-templates","schemaVersion":2,"templates":[{"title":"Bài học","status":"draft","knowledge":"","questions":[],"__proto__":{"polluted":true}}]}',
        );
        expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    });

    it("trả lỗi Yup bằng tiếng Việt", () => {
        const result = parseImportText(payload([{ ...validTemplate(), title: "" }]));
        expect(result.invalid[0].errors[0]).toBe("Vui lòng nhập tên bài học");
    });

    it("ném ImportFileError cho lỗi cấp tệp", () => {
        expect(() => parseImportText("{")).toThrow(ImportFileError);
    });

    it("hỗ trợ vòng lặp export, parse và import không phụ thuộc id trong tệp", () => {
        const source = {
            id: "stored-id",
            title: "Bài học vòng lặp",
            description: "Mô tả",
            status: "draft" as const,
            knowledge: "<p>Nội dung</p>",
            questions: [],
            createdAt: "2026-01-01T00:00:00.000Z",
            updatedAt: "2026-02-01T00:00:00.000Z",
        };
        const exported = buildExportPayload([source], "2026-03-01T00:00:00.000Z");
        const parsed = parseImportText(JSON.stringify(exported));
        const imported = planImport(
            [],
            parsed.valid,
            { overwrite: true },
            {
                now: "2026-04-01T00:00:00.000Z",
                createId: () => "fresh-id",
            },
        );

        expect(imported.templates[0]).toMatchObject({
            ...source,
            id: "fresh-id",
            updatedAt: "2026-04-01T00:00:00.000Z",
        });
    });
});
