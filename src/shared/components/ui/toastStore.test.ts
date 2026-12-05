import { useToastStore } from "./toastStore";

describe("useToastStore", () => {
    beforeEach(() => {
        useToastStore.getState().clearToasts();
    });

    it("adds notifications and returns unique identifiers", () => {
        const firstId = useToastStore.getState().showToast({ message: "Đã lưu." });
        const secondId = useToastStore.getState().showToast({ message: "Đã nhập." });

        expect(firstId).not.toBe(secondId);
        expect(useToastStore.getState().toasts).toHaveLength(2);
    });

    it("dismisses one notification or clears the entire queue", () => {
        const id = useToastStore.getState().showToast({ message: "Thông báo." });
        useToastStore.getState().dismissToast(id);
        expect(useToastStore.getState().toasts).toHaveLength(0);

        useToastStore.getState().showToast({ message: "Một." });
        useToastStore.getState().showToast({ message: "Hai." });
        useToastStore.getState().clearToasts();
        expect(useToastStore.getState().toasts).toHaveLength(0);
    });
});
