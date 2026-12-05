import { fireEvent, render, screen } from "@testing-library/react";
import { Chip } from "./index";

describe("Chip", () => {
    it("renders a labeled chip and supports removal", () => {
        const onRemove = jest.fn();
        render(
            <Chip variant="primary" onRemove={onRemove} removeLabel="Gỡ từ vựng">
                Từ vựng
            </Chip>,
        );

        expect(screen.getByText("Từ vựng")).toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", { name: "Gỡ từ vựng" }));
        expect(onRemove).toHaveBeenCalledTimes(1);
    });

    it("renders without a removal action when it is not removable", () => {
        render(<Chip variant="warning">Cần ôn tập</Chip>);

        expect(screen.getByText("Cần ôn tập")).toBeInTheDocument();
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});
