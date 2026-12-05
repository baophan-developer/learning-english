import { storage } from "@/shared/lib/storage";
import type { TemplateDraft } from "../types";
import { useTemplateDraftStore } from "./useTemplateDraftStore";

const draft: TemplateDraft = {
    title: "Bản nháp",
    description: "",
    status: "draft",
    knowledge: "<p>Nội dung</p>",
    questions: [],
    savedAt: "2026-01-01T10:00:00.000Z",
};

describe("useTemplateDraftStore", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-template-drafts");
        useTemplateDraftStore.setState({ drafts: {} });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-template-drafts");
        useTemplateDraftStore.setState({ drafts: {} });
    });

    it("lưu bản nháp theo khóa và xóa đúng bản nháp", () => {
        useTemplateDraftStore.getState().saveDraft("new", draft);
        useTemplateDraftStore.getState().saveDraft("template-1", draft);

        expect(useTemplateDraftStore.getState().drafts.new).toEqual(draft);
        expect(useTemplateDraftStore.getState().drafts["template-1"]).toEqual(draft);
        expect(storage.getItem("english-lesson-template-drafts")).toContain("template-1");

        useTemplateDraftStore.getState().removeDraft("new");
        expect(useTemplateDraftStore.getState().drafts.new).toBeUndefined();
        expect(useTemplateDraftStore.getState().drafts["template-1"]).toEqual(draft);
    });
});
