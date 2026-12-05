import { storage } from "@/shared/lib/storage";
import type { Template } from "../types";
import { useTemplateStore } from "./useTemplateStore";
import { planImport } from "../services/planImport";

const template: Template = {
    id: "template-1",
    title: "Bài học",
    description: "",
    status: "published",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
};

describe("useTemplateStore", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-templates");
        useTemplateStore.setState({ templates: [] });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-templates");
        useTemplateStore.setState({ templates: [] });
    });

    it("thêm, cập nhật, xóa và lưu template qua lớp storage", () => {
        useTemplateStore.getState().addTemplate(template);
        expect(useTemplateStore.getState().getTemplate(template.id)).toEqual(template);
        expect(storage.getItem("english-lesson-templates")).toContain(template.id);

        const updatedTemplate = { ...template, title: "Bài học đã sửa" };
        useTemplateStore.getState().updateTemplate(template.id, updatedTemplate);
        expect(useTemplateStore.getState().getTemplate(template.id)?.title).toBe(
            "Bài học đã sửa",
        );

        useTemplateStore.getState().deleteTemplate(template.id);
        expect(useTemplateStore.getState().templates).toEqual([]);
    });

    it("báo lỗi khi cập nhật hoặc xóa template không tồn tại", () => {
        expect(() =>
            useTemplateStore.getState().updateTemplate("missing", template),
        ).toThrow('Không tìm thấy template "missing".');
        expect(() => useTemplateStore.getState().deleteTemplate("missing")).toThrow(
            'Không tìm thấy template "missing".',
        );
    });

    it("đọc lại template đã persist", async () => {
        storage.setItem(
            "english-lesson-templates",
            JSON.stringify({ state: { templates: [template] }, version: 1 }),
        );

        await useTemplateStore.persist.rehydrate();

        expect(useTemplateStore.getState().templates).toEqual([template]);
    });

    it("ghi toàn bộ kế hoạch import đúng một lần và persist dữ liệu mới", () => {
        const imported = { ...template, id: "imported", title: "Đã nhập" };
        const plan = planImport(
            [],
            [imported],
            { overwrite: true },
            {
                now: "2026-05-01T00:00:00.000Z",
                createId: () => "imported-id",
            },
        );
        const write = jest.spyOn(storage, "setItem");

        expect(useTemplateStore.getState().importTemplates(plan)).toEqual({ ok: true });
        expect(write).toHaveBeenCalledTimes(1);
        expect(useTemplateStore.getState().templates).toEqual(plan.templates);
        expect(storage.getItem("english-lesson-templates")).toContain("imported-id");
        write.mockRestore();
    });

    it("khôi phục nguyên trạng thái và báo dung lượng khi ghi storage thất bại", () => {
        useTemplateStore.setState({ templates: [template] });
        const previous = useTemplateStore.getState().templates;
        const imported = { ...template, id: "incoming", title: "Mới" };
        const plan = planImport(
            previous,
            [imported],
            { overwrite: true },
            {
                now: "2026-05-01T00:00:00.000Z",
                createId: () => "new-id",
            },
        );
        const write = jest.spyOn(storage, "setItem").mockImplementation(() => {
            throw new DOMException("Storage full", "QuotaExceededError");
        });

        expect(useTemplateStore.getState().importTemplates(plan)).toEqual({
            ok: false,
            reason: "storage-full",
        });
        expect(useTemplateStore.getState().templates).toBe(previous);
        write.mockRestore();
    });

    it("báo lỗi storage không xác định mà không đổi kho", () => {
        const previous = [template];
        useTemplateStore.setState({ templates: previous });
        const plan = planImport(
            previous,
            [{ ...template, id: "incoming" }],
            {
                overwrite: false,
            },
            { createId: () => "new-id" },
        );
        const write = jest.spyOn(storage, "setItem").mockImplementation(() => {
            throw new Error("storage failure");
        });

        expect(useTemplateStore.getState().importTemplates(plan)).toEqual({
            ok: false,
            reason: "unknown",
        });
        expect(useTemplateStore.getState().templates).toBe(previous);
        write.mockRestore();
    });
});
