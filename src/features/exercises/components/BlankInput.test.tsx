import { fireEvent, render, screen } from "@testing-library/react";
import { BlankInput } from "./BlankInput";

describe("BlankInput", () => {
    it("renders a text answer field and forwards edits", () => {
        const onChange = jest.fn();
        render(
            <BlankInput
                aria-label="Câu trả lời"
                onChange={onChange}
                placeholder="Điền từ"
            />,
        );

        const input = screen.getByRole("textbox", { name: "Câu trả lời" });
        fireEvent.change(input, { target: { value: "journey" } });

        expect(input).toHaveValue("journey");
        expect(onChange).toHaveBeenCalled();
    });

    it("announces a correct answer and supports custom feedback", () => {
        render(
            <BlankInput aria-label="Câu trả lời" status="correct" feedback="Rất tốt!" />,
        );

        expect(screen.getByRole("status")).toHaveTextContent("Rất tốt!");
        expect(screen.getByRole("textbox", { name: "Câu trả lời" })).not.toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("announces an incorrect answer with an accessible invalid state", () => {
        render(<BlankInput aria-label="Câu trả lời" status="incorrect" />);

        const input = screen.getByRole("textbox", { name: "Câu trả lời" });
        expect(input).toHaveAttribute("aria-invalid", "true");
        expect(input).toHaveAccessibleDescription("Đáp án chưa chính xác.");
        expect(screen.getByRole("status")).toHaveTextContent("Đáp án chưa chính xác.");
    });

    it("respects disabled state", () => {
        render(<BlankInput aria-label="Câu trả lời" disabled />);

        expect(screen.getByRole("textbox", { name: "Câu trả lời" })).toBeDisabled();
    });
});
