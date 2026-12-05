import { fireEvent, render, screen } from "@testing-library/react";
import { Pagination } from "./index";

describe("Pagination", () => {
    it("marks the current page and disables previous/next at the boundaries", () => {
        const onPageChange = jest.fn();
        render(<Pagination page={1} pageCount={3} onPageChange={onPageChange} />);

        expect(screen.getByRole("button", { name: "Trang 1" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(screen.getByRole("button", { name: "Trang trước" })).toBeDisabled();
        fireEvent.click(screen.getByRole("button", { name: "Trang tiếp theo" }));
        expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it("shortens long page ranges with accessible current-page buttons", () => {
        render(<Pagination page={6} pageCount={20} onPageChange={jest.fn()} />);

        expect(
            screen.getByRole("navigation", { name: "Phân trang" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Trang 6" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(screen.getAllByText("…")).toHaveLength(2);
        expect(
            screen.queryByRole("button", { name: "Trang 10" }),
        ).not.toBeInTheDocument();
    });

    it("renders nothing when there are no pages", () => {
        const { container } = render(
            <Pagination page={1} pageCount={0} onPageChange={jest.fn()} />,
        );

        expect(container).toBeEmptyDOMElement();
    });
});
