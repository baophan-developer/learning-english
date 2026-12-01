import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AnswerForm } from "./AnswerForm";

describe("AnswerForm", () => {
	it("hiển thị validation khi câu trả lời rỗng", async () => {
		const user = userEvent.setup();
		const onSubmit = jest.fn();
		render(<AnswerForm onSubmit={onSubmit} />);

		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));

		expect(
			screen.getByText("Vui lòng nhập câu trả lời"),
		).toBeInTheDocument();
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("gửi nguyên văn câu trả lời hợp lệ", async () => {
		const user = userEvent.setup();
		const onSubmit = jest.fn();
		render(<AnswerForm onSubmit={onSubmit} />);

		await user.type(
			screen.getByRole("textbox", { name: "Bản dịch tiếng Anh" }),
			"  Hello, world!  ",
		);
		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));

		expect(onSubmit).toHaveBeenCalledWith("  Hello, world!  ");
	});
});
