import type { Template } from "../types";
import { buildExportFilename } from "./buildExportFilename";

const template: Template = {
    id: "id",
    title: "Đề ôn tập",
    description: "",
    status: "draft",
    knowledge: "",
    questions: [],
    createdAt: "",
    updatedAt: "",
};

describe("buildExportFilename", () => {
    it("dùng slug tiêu đề khi xuất một template", () => {
        expect(buildExportFilename([template])).toBe("de-on-tap.json");
    });

    it("dùng ngày địa phương khi xuất nhiều template", () => {
        expect(buildExportFilename([template, template], new Date(2026, 11, 5))).toBe(
            "hoc-lieu-templates-20261205.json",
        );
    });
});
