import { fireEvent, render, screen } from "@testing-library/react";
import { Autocomplete } from "./index";

describe("Autocomplete", () => {
    it("associates a native suggestion list with its combobox", () => {
        render(<Autocomplete label="Từ vựng" options={["apple", "apricot"]} />);

        const input = screen.getByRole("combobox", { name: "Từ vựng" });
        const listId = input.getAttribute("list");

        expect(listId).toBeTruthy();
        expect(document.getElementById(listId!)?.querySelector("option")?.value).toBe(
            "apple",
        );
        expect(input).toHaveAttribute("aria-autocomplete", "list");
    });

    it("forwards typed values and describes validation errors", () => {
        const onChange = jest.fn();
        render(
            <Autocomplete
                label="Từ vựng"
                options={[]}
                onChange={onChange}
                error="Hãy nhập một từ."
            />,
        );

        const input = screen.getByRole("combobox", { name: "Từ vựng" });
        fireEvent.change(input, { target: { value: "apple" } });

        expect(onChange).toHaveBeenCalled();
        expect(input).toHaveAttribute("aria-invalid", "true");
        expect(input).toHaveAccessibleDescription("Hãy nhập một từ.");
    });

    it("respects disabled state", () => {
        render(<Autocomplete label="Từ vựng" options={[]} disabled />);

        expect(screen.getByRole("combobox", { name: "Từ vựng" })).toBeDisabled();
    });
});
