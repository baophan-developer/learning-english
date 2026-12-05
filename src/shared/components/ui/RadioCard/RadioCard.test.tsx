import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FiBookOpen, FiUser } from "react-icons/fi";
import { RadioCard } from "./index";

const options = [
    {
        value: "teacher",
        label: "Giáo viên",
        description: "Soạn giáo án.",
        icon: FiUser,
    },
    {
        value: "student",
        label: "Học viên",
        description: "Làm bài tập.",
        icon: FiBookOpen,
    },
];

function RadioCardHarness({ onChange }: { onChange: (value: string) => void }) {
    const [value, setValue] = useState("teacher");

    return (
        <RadioCard
            name="role"
            label="Chọn chức vụ"
            options={options}
            value={value}
            onChange={(nextValue) => {
                onChange(nextValue);
                setValue(nextValue);
            }}
        />
    );
}

describe("RadioCard", () => {
    it("hiển thị nhóm và lựa chọn hiện tại", () => {
        render(
            <RadioCard
                name="role"
                label="Chọn chức vụ"
                options={options}
                value="teacher"
                onChange={jest.fn()}
            />,
        );

        expect(
            screen.getByRole("radiogroup", { name: "Chọn chức vụ" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("radio", { name: /Giáo viên/ })).toBeChecked();
        expect(screen.getByRole("radio", { name: /Học viên/ })).not.toBeChecked();
    });

    it("chọn bằng chuột và điều hướng bằng phím mũi tên", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        render(<RadioCardHarness onChange={onChange} />);

        const teacher = screen.getByRole("radio", { name: /Giáo viên/ });
        const student = screen.getByRole("radio", { name: /Học viên/ });
        await user.click(screen.getByText("Học viên"));
        expect(onChange).toHaveBeenCalledWith("student");

        teacher.focus();
        await user.keyboard("{ArrowDown}");
        expect(student).toBeChecked();
        expect(onChange).toHaveBeenLastCalledWith("student");
    });
});
