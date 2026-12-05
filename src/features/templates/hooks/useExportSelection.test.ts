import { act, renderHook } from "@testing-library/react";
import type { Template } from "../types";
import { useExportSelection } from "./useExportSelection";

const templates: Template[] = ["one", "two"].map((id) => ({
    id,
    title: id,
    description: "",
    status: "draft",
    knowledge: "",
    questions: [],
    createdAt: "",
    updatedAt: "",
}));

describe("useExportSelection", () => {
    it("chọn tất cả ban đầu và thể hiện trạng thái chọn một phần", () => {
        const { result } = renderHook(() => useExportSelection(templates));

        expect(result.current.allSelected).toBe(true);
        act(() => result.current.toggle("one"));
        expect(result.current.partiallySelected).toBe(true);
        expect(result.current.selectedCount).toBe(1);
    });

    it("bật tắt chọn tất cả và lọc đúng template được chọn", () => {
        const { result } = renderHook(() => useExportSelection(templates));

        act(() => result.current.toggleAll());
        expect(result.current.selectedCount).toBe(0);
        act(() => result.current.toggleAll());
        expect(result.current.selectTemplates(templates)).toEqual(templates);
    });
});
