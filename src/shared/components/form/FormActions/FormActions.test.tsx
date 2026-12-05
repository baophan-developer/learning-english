import { fireEvent, render, screen } from "@testing-library/react";
import { FormActions } from "./index";
import type { FormEvent } from "react";

describe("FormActions", () => {
    it("submits a form and calls the cancel handler", () => {
        const onSubmit = jest.fn((event: FormEvent) => event.preventDefault());
        const onCancel = jest.fn();
        render(
            <form onSubmit={onSubmit}>
                <FormActions onCancel={onCancel} />
            </form>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Lưu template" }));
        fireEvent.click(screen.getByRole("button", { name: "Hủy" }));

        expect(onSubmit).toHaveBeenCalled();
        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("shows submitting text and disables actions", () => {
        render(<FormActions isSubmitting onCancel={jest.fn()} />);

        expect(screen.getByRole("button", { name: "Đang lưu…" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Hủy" })).toBeDisabled();
    });

    it("supports custom labels and static positioning", () => {
        render(
            <FormActions
                position="static"
                submitLabel="Tạo bài tập"
                cancelLabel="Quay lại"
            />,
        );

        expect(screen.getByRole("button", { name: "Tạo bài tập" })).toBeInTheDocument();
        expect(
            screen.queryByRole("button", { name: "Quay lại" }),
        ).not.toBeInTheDocument();
    });
});
