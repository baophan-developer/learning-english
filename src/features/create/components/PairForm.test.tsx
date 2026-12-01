import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PairForm } from "./PairForm";

describe("PairForm", () => {
	it("hiển thị lỗi dưới từng ô khi submit form rỗng", async () => {
		const user = userEvent.setup();
		const onAdd = jest.fn();
		render(<PairForm onAdd={onAdd} />);

		await user.click(screen.getByRole("button", { name: "Thêm câu" }));

		expect(
			screen.getByText("Vui lòng nhập câu tiếng Việt"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Vui lòng nhập câu tiếng Anh"),
		).toBeInTheDocument();
		expect(onAdd).not.toHaveBeenCalled();
	});

	it("gửi giá trị đã trim và reset form sau khi thêm câu", async () => {
		const user = userEvent.setup();
		const onAdd = jest.fn();
		render(<PairForm onAdd={onAdd} />);
		const vietnameseInput = screen.getByRole("textbox", {
			name: "Câu tiếng Việt",
		});
		const englishInput = screen.getByRole("textbox", {
			name: "Câu tiếng Anh (đáp án)",
		});

		await user.type(vietnameseInput, "  Xin chào  ");
		await user.type(englishInput, "  Hello  ");
		await user.click(screen.getByRole("button", { name: "Thêm câu" }));

		expect(onAdd).toHaveBeenCalledWith("Xin chào", "Hello");
		expect(vietnameseInput).toHaveValue("");
		expect(englishInput).toHaveValue("");
	});
});
