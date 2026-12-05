import { act, fireEvent, render, screen } from "@testing-library/react";
import { Toast, ToastViewport } from "./index";
import { useToastStore } from "../toastStore";

describe("Toast", () => {
    beforeEach(() => {
        jest.useFakeTimers();
        useToastStore.getState().clearToasts();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it("announces success notifications politely and can be dismissed", () => {
        const onDismiss = jest.fn();
        render(
            <Toast
                id="toast-test"
                variant="success"
                title="Đã lưu"
                message="Bài học đã được cập nhật."
                onDismiss={onDismiss}
                duration={0}
            />,
        );

        expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
        fireEvent.click(screen.getByRole("button", { name: "Đóng thông báo" }));
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("auto dismisses after its duration and pauses while hovered", () => {
        const onDismiss = jest.fn();
        render(
            <Toast
                id="toast-timer"
                variant="info"
                message="Đang tải dữ liệu."
                onDismiss={onDismiss}
                duration={1000}
            />,
        );

        const toast = screen.getByRole("status");
        fireEvent.mouseEnter(toast);
        act(() => jest.advanceTimersByTime(1500));
        expect(onDismiss).not.toHaveBeenCalled();

        fireEvent.mouseLeave(toast);
        act(() => jest.advanceTimersByTime(999));
        expect(onDismiss).not.toHaveBeenCalled();
        act(() => jest.advanceTimersByTime(1));
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("pauses the timeout while hovered or focused", () => {
        const onDismiss = jest.fn();
        render(
            <Toast
                id="toast-focus"
                variant="info"
                message="Có cập nhật mới."
                onDismiss={onDismiss}
                duration={1000}
            />,
        );

        const dismissButton = screen.getByRole("button", { name: "Đóng thông báo" });
        const toast = screen.getByRole("status");
        fireEvent.mouseEnter(toast);
        fireEvent.focus(dismissButton);
        act(() => jest.advanceTimersByTime(1500));
        expect(onDismiss).not.toHaveBeenCalled();

        fireEvent.blur(dismissButton, { relatedTarget: document.body });
        act(() => jest.advanceTimersByTime(1000));
        expect(onDismiss).not.toHaveBeenCalled();

        fireEvent.mouseLeave(toast);
        act(() => jest.advanceTimersByTime(1000));
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it("renders messages from the shared Zustand store", () => {
        render(<ToastViewport />);

        act(() => {
            useToastStore.getState().showToast({
                message: "Đã nhập template.",
                variant: "success",
            });
        });

        expect(screen.getByRole("status")).toHaveTextContent("Đã nhập template.");
    });
});
