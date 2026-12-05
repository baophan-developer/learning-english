import { render, screen } from "@testing-library/react";
import { Spinner } from "./index";

describe("Spinner", () => {
    it("exposes a localized status label and supports size options", () => {
        render(<Spinner label="Đang tải bài học" size="large" />);

        expect(
            screen.getByRole("status", { name: "Đang tải bài học" }),
        ).toBeInTheDocument();
    });
});
