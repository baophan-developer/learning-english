import { fireEvent, render, screen } from "@testing-library/react";
import { TagInput } from "./index";

describe("TagInput", () => {
    it("adds tags with Enter and ignores duplicates", () => {
        const onChange = jest.fn();
        render(
            <TagInput label="Từ khóa" defaultValue={["Ngữ pháp"]} onChange={onChange} />,
        );
        const input = screen.getByLabelText("Từ khóa");

        fireEvent.change(input, { target: { value: "Từ vựng" } });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenLastCalledWith(["Ngữ pháp", "Từ vựng"]);
        expect(
            screen.getByRole("button", { name: "Xóa thẻ Từ vựng" }),
        ).toBeInTheDocument();

        fireEvent.change(input, { target: { value: "ngữ PHÁP" } });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenLastCalledWith(["Ngữ pháp", "Từ vựng"]);
    });

    it("removes tags and reports accessible errors", () => {
        render(
            <TagInput
                label="Từ khóa"
                defaultValue={["Từ vựng"]}
                error="Hãy thêm từ khóa."
            />,
        );

        const input = screen.getByLabelText("Từ khóa");
        expect(input).toHaveAttribute("aria-invalid", "true");
        fireEvent.click(screen.getByRole("button", { name: "Xóa thẻ Từ vựng" }));
        expect(
            screen.queryByRole("button", { name: "Xóa thẻ Từ vựng" }),
        ).not.toBeInTheDocument();
    });

    it("limits the number of tags and supports disabled state", () => {
        const { rerender } = render(
            <TagInput label="Từ khóa" defaultValue={["Một"]} maxTags={1} />,
        );
        expect(screen.getByLabelText("Từ khóa")).toBeDisabled();

        rerender(<TagInput label="Từ khóa" defaultValue={["Một"]} disabled />);
        expect(screen.getByLabelText("Từ khóa")).toBeDisabled();
    });
});
