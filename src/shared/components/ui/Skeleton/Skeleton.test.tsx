import { render } from "@testing-library/react";
import { Skeleton } from "./index";

describe("Skeleton", () => {
    it("hides loading placeholders from assistive technology and supports multiple text lines", () => {
        const { container } = render(<Skeleton variant="text" lines={3} />);

        expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
        expect(container.querySelectorAll("span")).toHaveLength(3);
    });

    it("renders a single circular placeholder regardless of text line count", () => {
        const { container } = render(<Skeleton variant="circular" lines={4} />);

        expect(container.querySelectorAll("span")).toHaveLength(1);
    });
});
