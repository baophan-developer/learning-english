import { fireEvent, render, screen } from "@testing-library/react";
import { Accordion } from "./index";

describe("Accordion", () => {
    it("expands and collapses a labeled section", () => {
        render(
            <Accordion
                items={[
                    {
                        value: "knowledge",
                        title: "Kiến thức",
                        content: <p>Nội dung bài học.</p>,
                    },
                ]}
            />,
        );

        const trigger = screen.getByRole("button", { name: "Kiến thức" });
        expect(trigger).toHaveAttribute("aria-expanded", "false");
        fireEvent.click(trigger);

        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("region", { name: "Kiến thức" })).toHaveTextContent(
            "Nội dung bài học.",
        );
        fireEvent.click(trigger);
        expect(trigger).toHaveAttribute("aria-expanded", "false");
    });

    it("supports multiple expanded items and disabled items", () => {
        render(
            <Accordion
                multiple
                items={[
                    { value: "one", title: "Phần một", content: "Một." },
                    { value: "two", title: "Phần hai", content: "Hai." },
                    {
                        value: "disabled",
                        title: "Phần khóa",
                        content: "Khóa.",
                        disabled: true,
                    },
                ]}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Phần một" }));
        fireEvent.click(screen.getByRole("button", { name: "Phần hai" }));
        expect(screen.getByRole("button", { name: "Phần một" })).toHaveAttribute(
            "aria-expanded",
            "true",
        );
        expect(screen.getByRole("button", { name: "Phần hai" })).toHaveAttribute(
            "aria-expanded",
            "true",
        );
        expect(screen.getByRole("button", { name: "Phần khóa" })).toBeDisabled();
    });
});
