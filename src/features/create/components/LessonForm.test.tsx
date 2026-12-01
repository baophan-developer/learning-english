import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LessonForm } from "./LessonForm";

describe("LessonForm", () => {
	it("hiển thị lỗi và không tạo bài học khi tên rỗng", async () => {
		const user = userEvent.setup();
		const onAdd = jest.fn(() => "lesson-id");
		render(<LessonForm lessons={[]} onAdd={onAdd} />);

		await user.click(screen.getByRole("button", { name: "Tạo bài học" }));

		expect(screen.getByText("Vui lòng nhập tên bài học")).toBeInTheDocument();
		expect(onAdd).not.toHaveBeenCalled();
	});

	it("gọi callback với tên đã trim và reset ô nhập sau khi tạo", async () => {
		const user = userEvent.setup();
		const onAdd = jest.fn(() => "lesson-id");
		render(<LessonForm lessons={[]} onAdd={onAdd} />);
		const titleInput = screen.getByRole("textbox", { name: "Tên bài học" });

		await user.type(titleInput, "  Gia đình  ");
		await user.click(screen.getByRole("button", { name: "Tạo bài học" }));

		expect(onAdd).toHaveBeenCalledWith("Gia đình");
		expect(titleInput).toHaveValue("");
	});
});
