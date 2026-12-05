import { fireEvent, render, screen } from "@testing-library/react";
import { Alert } from "./index";

describe("Alert", () => {
    it("announces informational and success messages politely", () => {
        render(
            <>
                <Alert variant="info">Chưa có thay đổi mới.</Alert>
                <Alert variant="success" title="Đã lưu">
                    Template đã được lưu.
                </Alert>
            </>,
        );

        expect(screen.getAllByRole("status")).toHaveLength(2);
        expect(screen.getByText("Template đã được lưu.")).toBeInTheDocument();
    });

    it("announces errors urgently and supports dismissal", () => {
        const onDismiss = jest.fn();
        render(
            <Alert variant="error" title="Không thể lưu" onDismiss={onDismiss}>
                Kiểm tra kết nối rồi thử lại.
            </Alert>,
        );

        expect(screen.getByRole("alert")).toHaveAttribute("aria-live", "assertive");
        fireEvent.click(screen.getByRole("button", { name: "Đóng thông báo" }));
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });
});
