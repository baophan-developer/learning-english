import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Lesson } from "../../lessons";
import { LessonList } from "./LessonList";

const lessons: Lesson[] = [
	{
		id: "lesson-1",
		title: "Gia đình",
		createdAt: 1,
		pairs: [],
	},
];

describe("LessonList", () => {
	it("chỉ xoá bài học sau khi xác nhận trong Modal", async () => {
		const user = userEvent.setup();
		const onDelete = jest.fn();
		render(
			<LessonList
				lessons={lessons}
				selectedLessonId={null}
				onSelect={jest.fn()}
				onRename={jest.fn()}
				onDelete={onDelete}
			/>,
		);

		await user.click(screen.getByRole("button", { name: "Xoá" }));
		expect(
			screen.getByRole("dialog", { name: "Xác nhận xoá bài học" }),
		).toBeInTheDocument();
		expect(onDelete).not.toHaveBeenCalled();

		await user.click(screen.getByRole("button", { name: "Huỷ" }));
		expect(onDelete).not.toHaveBeenCalled();

		await user.click(screen.getByRole("button", { name: "Xoá" }));
		await user.click(screen.getByRole("button", { name: "Xoá bài học" }));

		expect(onDelete).toHaveBeenCalledWith("lesson-1");
	});
});
