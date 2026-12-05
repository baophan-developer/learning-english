import { act, render, screen } from "@testing-library/react";
import { PageLoader } from "./index";

describe("PageLoader", () => {
    afterEach(() => {
        jest.useRealTimers();
    });

    it("chờ trước khi hiện trạng thái tải", () => {
        jest.useFakeTimers();
        render(<PageLoader delayMs={150} />);

        expect(screen.queryByRole("status")).not.toBeInTheDocument();

        act(() => {
            jest.advanceTimersByTime(149);
        });
        expect(screen.queryByRole("status")).not.toBeInTheDocument();

        act(() => {
            jest.advanceTimersByTime(1);
        });
        expect(screen.getByRole("status")).toHaveTextContent("Đang tải…");
    });

    it("hủy bộ hẹn giờ khi bị tháo gỡ", () => {
        jest.useFakeTimers();
        const { unmount } = render(<PageLoader delayMs={150} />);

        unmount();
        act(() => {
            jest.advanceTimersByTime(150);
        });

        expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
});
