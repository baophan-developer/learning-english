import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./index";

describe("Modal", () => {
	it("không render khi đóng và render dialog khi mở", () => {
		const { rerender } = render(
			<Modal open={false} onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);

		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

		rerender(
			<Modal open onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);

		expect(screen.getByRole("dialog")).toBeInTheDocument();
	});

	it("đóng bằng Esc theo cấu hình closeOnEsc", async () => {
		const user = userEvent.setup();
		const onClose = jest.fn();
		const { rerender } = render(
			<Modal open onClose={onClose}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);

		await user.keyboard("{Escape}");
		expect(onClose).toHaveBeenCalledTimes(1);

		rerender(
			<Modal open onClose={onClose} closeOnEsc={false}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);
		await user.keyboard("{Escape}");
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("xử lý click overlay theo cấu hình", async () => {
		const user = userEvent.setup();
		const onClose = jest.fn();
		const { rerender } = render(
			<Modal open onClose={onClose}>
				<Modal.Header>Tiêu đề</Modal.Header>
				<Modal.Body>Nội dung</Modal.Body>
			</Modal>,
		);

		await user.click(screen.getByText("Nội dung"));
		expect(onClose).not.toHaveBeenCalled();

		await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
		expect(onClose).toHaveBeenCalledTimes(1);

		rerender(
			<Modal open onClose={onClose} closeOnOverlayClick={false}>
				<Modal.Header>Tiêu đề</Modal.Header>
				<Modal.Body>Nội dung</Modal.Body>
			</Modal>,
		);
		await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("nút X gọi onClose và dialog liên kết đúng tiêu đề", async () => {
		const user = userEvent.setup();
		const onClose = jest.fn();
		render(
			<Modal open onClose={onClose}>
				<Modal.Header>Tiêu đề modal</Modal.Header>
				<Modal.Body>Nội dung</Modal.Body>
			</Modal>,
		);

		const dialog = screen.getByRole("dialog");
		expect(dialog).toHaveAttribute("aria-labelledby");
		expect(dialog.getAttribute("aria-labelledby")).toBe(
			screen.getByRole("heading", { name: "Tiêu đề modal" }).id,
		);

		await user.click(screen.getByRole("button", { name: "Đóng" }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("chuyển focus vào dialog và trả focus về nút kích hoạt", () => {
		const trigger = document.createElement("button");
		trigger.textContent = "Mở";
		document.body.appendChild(trigger);
		trigger.focus();

		const { rerender } = render(
			<Modal open onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);

		expect(screen.getByRole("dialog")).toHaveFocus();

		rerender(
			<Modal open={false} onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);
		expect(trigger).toHaveFocus();
		trigger.remove();
	});

	it("khóa và khôi phục body scroll", () => {
		document.body.style.overflow = "";
		const { rerender } = render(
			<Modal open onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);
		expect(document.body.style.overflow).toBe("hidden");

		rerender(
			<Modal open={false} onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
			</Modal>,
		);
		expect(document.body.style.overflow).toBe("");
	});

	it("tập trung Tab trong dialog", async () => {
		const user = userEvent.setup();
		render(
			<Modal open onClose={jest.fn()}>
				<Modal.Header>Tiêu đề</Modal.Header>
				<Modal.Body>
					<button type="button">Nút trong modal</button>
				</Modal.Body>
			</Modal>,
		);

		const dialog = screen.getByRole("dialog");
		const closeButton = screen.getByRole("button", { name: "Đóng" });
		const actionButton = screen.getByRole("button", { name: "Nút trong modal" });

		actionButton.focus();
		await user.tab();
		expect(closeButton).toHaveFocus();

		await user.tab({ shift: true });
		expect(actionButton).toHaveFocus();
		expect(dialog).toBeInTheDocument();
	});
});
