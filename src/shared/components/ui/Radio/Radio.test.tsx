import { fireEvent, render, screen } from "@testing-library/react";
import { Radio } from "./index";

const options = [
    {
        value: "single",
        label: "Trắc nghiệm một đáp án",
        description: "Chọn một phương án.",
    },
    { value: "multiple", label: "Trắc nghiệm nhiều đáp án" },
];

describe("Radio", () => {
    it("renders an accessible group and checks the default option", () => {
        render(
            <Radio
                name="question-type"
                label="Dạng câu hỏi"
                options={options}
                defaultValue="single"
            />,
        );

        expect(screen.getByRole("group", { name: "Dạng câu hỏi" })).toBeInTheDocument();
        expect(
            screen.getByRole("radio", { name: /Trắc nghiệm một đáp án/ }),
        ).toBeChecked();
    });

    it("supports card variant selection and validation feedback", () => {
        const onChange = jest.fn();
        render(
            <Radio
                name="question-type"
                label="Dạng câu hỏi"
                options={options}
                variant="card"
                onChange={onChange}
                error="Hãy chọn một dạng."
            />,
        );

        const radio = screen.getByRole("radio", { name: /Trắc nghiệm nhiều đáp án/ });
        fireEvent.click(radio);

        expect(radio).toBeChecked();
        expect(onChange).toHaveBeenCalled();
        expect(screen.getByRole("group", { name: /Dạng câu hỏi/ })).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("respects disabled state at both group and option level", () => {
        render(
            <Radio
                name="question-type"
                label="Dạng câu hỏi"
                options={[
                    ...options,
                    { value: "essay", label: "Tự luận", disabled: true },
                ]}
                disabled
            />,
        );

        screen.getAllByRole("radio").forEach((radio) => expect(radio).toBeDisabled());
    });
});
