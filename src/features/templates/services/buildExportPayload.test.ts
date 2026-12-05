import type { Template } from "../types";
import { buildExportPayload } from "./buildExportPayload";

const template: Template = {
    id: "saved",
    title: "Bài học",
    description: "",
    status: "draft",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
};

describe("buildExportPayload", () => {
    it("tạo payload có phiên bản và giữ template đã lưu", () => {
        expect(buildExportPayload([template], "2026-03-01T00:00:00.000Z")).toEqual({
            format: "hoc-lieu-templates",
            schemaVersion: 2,
            exportedAt: "2026-03-01T00:00:00.000Z",
            templates: [template],
        });
    });
});
