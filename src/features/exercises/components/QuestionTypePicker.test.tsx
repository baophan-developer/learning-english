import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { questionTypeList } from "../registry";
import { QuestionTypePicker } from "./QuestionTypePicker";

describe("QuestionTypePicker", () => {
    it("hiển thị các dạng đang đăng ký và chọn bằng phím mũi tên", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        render(<QuestionTypePicker value="multiple-choice" onChange={onChange} />);

        const choices = screen.getAllByRole("radio");
        expect(choices).toHaveLength(questionTypeList.length);
        expect(choices).toHaveLength(7);
        expect(choices[0]).toHaveAttribute("aria-checked", "true");
        expect(
            screen.getByRole("radio", { name: "Dịch Anh - Việt" }),
        ).toBeInTheDocument();

        choices[0].focus();
        fireEvent.keyDown(screen.getByRole("radiogroup"), {
            key: "ArrowRight",
        });
        expect(onChange).toHaveBeenCalledWith("single-choice");
        expect(choices[1]).toHaveFocus();

        await user.click(choices[1]);
        expect(onChange).toHaveBeenLastCalledWith("single-choice");
    });
});
