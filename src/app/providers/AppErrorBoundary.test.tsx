import { render, screen } from "@testing-library/react";
import { AppErrorBoundary } from "./AppErrorBoundary";

function BrokenChild(): never {
    throw new Error("Lỗi hiển thị");
}

describe("AppErrorBoundary", () => {
    it("hiển thị giao diện dự phòng khi cây ứng dụng bị lỗi", () => {
        const consoleError = jest
            .spyOn(console, "error")
            .mockImplementation(() => undefined);

        render(
            <AppErrorBoundary>
                <BrokenChild />
            </AppErrorBoundary>,
        );

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Ứng dụng tạm thời không thể hiển thị",
        );
        expect(screen.getByRole("button", { name: "Tải lại trang" })).toBeInTheDocument();
        consoleError.mockRestore();
    });
});
