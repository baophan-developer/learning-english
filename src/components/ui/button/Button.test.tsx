import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
	it("hiển thị primary action và xử lý loading, error", async () => {
		const user = userEvent.setup();
		const onClick = jest.fn();

		const { rerender } = render(
			<Button variant="primary" onClick={onClick}>
				Lưu
			</Button>,
		);

		await user.click(screen.getByRole("button", { name: "Lưu" }));
		expect(onClick).toHaveBeenCalledTimes(1);

		rerender(
			<Button
				variant="error"
				loading
				loadingText="Đang lưu..."
				errorMessage="Không thể lưu"
			>
				Lưu
			</Button>,
		);

		expect(
			screen.getByRole("button", { name: "Đang lưu..." }),
		).toBeDisabled();
		expect(screen.getByRole("alert")).toHaveTextContent("Không thể lưu");
	});
});
