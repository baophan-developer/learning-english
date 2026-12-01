import "@testing-library/jest-dom";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { useLessonStore } from "../../lessons";
import { PracticePage } from "./PracticePage";

const lesson = {
	id: "lesson-1",
	title: "Greetings",
	createdAt: 1,
	pairs: [
		{ id: "pair-1", vietnamese: "Xin chào", english: "Hello there" },
		{ id: "pair-2", vietnamese: "Tạm biệt", english: "Goodbye" },
	],
};

function renderPracticePage() {
	return render(
		<MemoryRouter>
			<PracticePage />
		</MemoryRouter>,
	);
}

describe("PracticePage", () => {
	beforeEach(() => {
		localStorage.clear();
		act(() => useLessonStore.setState({ lessons: [lesson] }));
	});

	afterEach(() => {
		act(() => useLessonStore.setState({ lessons: [] }));
		localStorage.clear();
	});

	it("luyện tập từng câu, kiểm tra câu trả lời và tổng kết đúng", async () => {
		const user = userEvent.setup();
		renderPracticePage();

		const shuffleCheckbox = screen.getByRole("checkbox", {
			name: "Xáo trộn thứ tự câu",
		});
		expect(shuffleCheckbox).toHaveAttribute("aria-checked", "false");
		await user.click(shuffleCheckbox);
		expect(shuffleCheckbox).toHaveAttribute("aria-checked", "true");
		await user.click(shuffleCheckbox);

		await user.click(screen.getByRole("button", { name: "Greetings 2 câu" }));
		await user.click(screen.getByRole("button", { name: "Bắt đầu kiểm tra" }));
		expect(screen.getByText("Câu 1/2")).toBeInTheDocument();
		expect(screen.getByText("Xin chào")).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
		expect(screen.getByText("Vui lòng nhập câu trả lời")).toBeInTheDocument();

		await user.type(
			screen.getByRole("textbox", { name: "Bản dịch tiếng Anh" }),
			"Hello there",
		);
		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
		const statusLabels = document.querySelectorAll(".sr-only");
		expect(statusLabels).toHaveLength(2);
		expect(statusLabels[0]).toHaveTextContent("đúng");

		await user.click(screen.getByRole("button", { name: "Câu tiếp theo" }));
		expect(screen.getByText("Tạm biệt")).toBeInTheDocument();
		await user.type(
			screen.getByRole("textbox", { name: "Bản dịch tiếng Anh" }),
			"Bye",
		);
		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
		expect(screen.getByText("Đáp án đúng:")).toBeInTheDocument();
		expect(screen.getAllByText("Goodbye")).toHaveLength(2);

		await user.click(screen.getByRole("button", { name: "Xem kết quả" }));
		expect(
			screen.getByRole("region", { name: "Kết quả luyện tập" }),
		).toHaveTextContent("1/2 câu đúng hoàn toàn");
	});

	it("vô hiệu hóa bài trống và tổng kết câu đã làm khi kết thúc sớm", async () => {
		const user = userEvent.setup();
		act(() =>
			useLessonStore.setState({
				lessons: [
					{
						id: "empty",
						title: "Bài trống",
						createdAt: 1,
						pairs: [],
					},
					lesson,
				],
			}),
		);
		renderPracticePage();

		expect(
			screen.getByRole("button", { name: "Bài trống Chưa có câu hỏi" }),
		).toBeDisabled();
		await user.click(screen.getByRole("button", { name: "Greetings 2 câu" }));
		await user.click(screen.getByRole("button", { name: "Bắt đầu kiểm tra" }));
		await user.type(
			screen.getByRole("textbox", { name: "Bản dịch tiếng Anh" }),
			"Hello there",
		);
		await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
		await user.click(screen.getByRole("button", { name: "Kết thúc sớm" }));
		expect(
			screen.getByText(
				"Bạn có chắc muốn kết thúc? Các câu chưa làm sẽ không được tính.",
			),
		).toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: "Tiếp tục làm bài" }));
		expect(screen.getByText("Xin chào")).toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: "Kết thúc sớm" }));
		await user.click(screen.getByRole("button", { name: "Kết thúc" }));
		const summary = screen.getByRole("region", {
			name: "Kết quả luyện tập",
		});
		expect(summary).toHaveTextContent("1/1 câu đúng hoàn toàn");
		expect(screen.getByText("Đã làm 1/2 câu.")).toBeInTheDocument();
	});
});
