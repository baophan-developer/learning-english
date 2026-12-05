import { act, renderHook } from "@testing-library/react";
import { storage } from "@/shared/lib/storage";
import { useTemplateDraftStore } from "../store/useTemplateDraftStore";
import { useTemplateDraftStatusStore } from "../store/useTemplateDraftStatusStore";
import type { TemplateFormValues } from "../types";
import { useTemplateDraft } from "./useTemplateDraft";

const initialValues: TemplateFormValues = {
    title: "",
    description: "",
    status: "published",
    knowledge: "",
    questions: [],
};
const saveDraft = useTemplateDraftStore.getState().saveDraft;

describe("useTemplateDraft", () => {
    beforeEach(() => {
        jest.useFakeTimers();
        storage.removeItem("english-lesson-template-drafts");
        useTemplateDraftStore.setState({ drafts: {}, saveDraft });
        useTemplateDraftStatusStore.setState({ errors: {} });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-template-drafts");
        useTemplateDraftStore.setState({ drafts: {}, saveDraft });
        useTemplateDraftStatusStore.setState({ errors: {} });
        jest.useRealTimers();
    });

    it("không lưu trạng thái ban đầu và lưu sau khi dữ liệu ổn định đủ một giây", () => {
        const { result, rerender } = renderHook(
            ({ values }: { values: TemplateFormValues }) =>
                useTemplateDraft({
                    key: "new",
                    values,
                    baseline: initialValues,
                }),
            { initialProps: { values: initialValues } },
        );

        expect(result.current.state).toBe("unchanged");
        expect(useTemplateDraftStore.getState().drafts.new).toBeUndefined();

        const changedValues = { ...initialValues, title: "Bài học" };
        rerender({ values: changedValues });
        expect(result.current.state).toBe("saving");

        act(() => jest.advanceTimersByTime(999));
        expect(useTemplateDraftStore.getState().drafts.new).toBeUndefined();
        act(() => jest.advanceTimersByTime(1));

        expect(result.current.state).toBe("saved");
        expect(useTemplateDraftStore.getState().drafts.new?.title).toBe("Bài học");
    });

    it("gộp các thay đổi liên tiếp và chuyển lỗi persist thành trạng thái lỗi", () => {
        const { result, rerender } = renderHook(
            ({ values }: { values: TemplateFormValues }) =>
                useTemplateDraft({
                    key: "new",
                    values,
                    baseline: initialValues,
                }),
            { initialProps: { values: initialValues } },
        );

        rerender({ values: { ...initialValues, title: "Bài" } });
        act(() => jest.advanceTimersByTime(500));
        rerender({ values: { ...initialValues, title: "Bài học" } });
        act(() => jest.advanceTimersByTime(999));
        expect(useTemplateDraftStore.getState().drafts.new).toBeUndefined();
        act(() => jest.advanceTimersByTime(1));
        expect(useTemplateDraftStore.getState().drafts.new?.title).toBe("Bài học");

        useTemplateDraftStore.setState({
            saveDraft: () => {
                throw new Error("storage đầy");
            },
        });
        rerender({ values: { ...initialValues, title: "Thay đổi khác" } });
        act(() => jest.advanceTimersByTime(1000));

        expect(result.current.state).toBe("error");
    });
});
