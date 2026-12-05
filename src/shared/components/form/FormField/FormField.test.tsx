import { render, screen } from "@testing-library/react";
import { FormField } from "./index";

describe("FormField", () => {
    it("connects the label with its control and renders field guidance", () => {
        render(
            <FormField
                label="Tên bài học"
                htmlFor="title"
                required
                description="Tên dễ nhớ."
            >
                <input id="title" />
            </FormField>,
        );

        expect(screen.getByLabelText("Tên bài học *")).toBeInTheDocument();
        expect(screen.getByText("Tên dễ nhớ.")).toBeInTheDocument();
    });

    it("announces an error and supports a custom wrapper class", () => {
        render(
            <FormField
                label="Tên bài học"
                htmlFor="title"
                error="Tên không hợp lệ."
                className="custom"
            >
                <input id="title" />
            </FormField>,
        );

        expect(screen.getByRole("alert")).toHaveTextContent("Tên không hợp lệ.");
        expect(screen.getByLabelText("Tên bài học")).toBeInTheDocument();
    });

    it("renders arbitrary field content", () => {
        render(
            <FormField label="Mô tả">
                <textarea aria-label="Nội dung" />
            </FormField>,
        );

        expect(screen.getByRole("textbox", { name: "Nội dung" })).toBeInTheDocument();
    });
});
