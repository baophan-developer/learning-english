import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import { MultipleChoiceEditor } from "./multiple-choice/Editor";
import { SingleChoiceEditor } from "./single-choice/Editor";
import type { MultipleChoiceQuestion, SingleChoiceQuestion } from "../types";

const multipleChoiceValues: MultipleChoiceQuestion = {
    id: "multiple-question",
    type: "multiple-choice",
    prompt: "Chọn đáp án đúng",
    points: 2,
    hints: [],
    options: [
        { id: "mc-1", text: "", correct: true },
        { id: "mc-2", text: "", correct: false },
    ],
};

const singleChoiceValues: SingleChoiceQuestion = {
    id: "single-question",
    type: "single-choice",
    prompt: "Chọn đáp án đúng",
    points: 2,
    hints: [],
    options: [
        { id: "sc-1", text: "" },
        { id: "sc-2", text: "" },
    ],
    correctOptionId: "sc-1",
};

function MultipleChoiceHarness() {
    const form = useForm<MultipleChoiceQuestion>({
        defaultValues: multipleChoiceValues,
    });
    return (
        <FormProvider {...form}>
            <form>
                <MultipleChoiceEditor />
            </form>
        </FormProvider>
    );
}

function SingleChoiceHarness() {
    const form = useForm<SingleChoiceQuestion>({
        defaultValues: singleChoiceValues,
    });
    return (
        <FormProvider {...form}>
            <form>
                <SingleChoiceEditor />
            </form>
        </FormProvider>
    );
}

describe("question editors", () => {
    it("thêm lựa chọn mới khi nhấn Enter và giữ giới hạn 8 lựa chọn", async () => {
        const user = userEvent.setup();
        render(<MultipleChoiceHarness />);

        const firstOption = screen.getByLabelText("Phương án 1");
        await user.click(firstOption);
        await user.keyboard("{Enter}");

        const options = screen.getAllByLabelText(/^Phương án \d+$/);
        expect(options).toHaveLength(3);
        await waitFor(() => expect(options[2]).toHaveFocus());

        const addButton = screen.getByRole("button", {
            name: "Thêm lựa chọn",
        });
        for (let index = 0; index < 5; index += 1) {
            await user.click(addButton);
        }
        expect(screen.getAllByLabelText(/^Phương án \d+$/)).toHaveLength(8);
        expect(addButton).toBeDisabled();
    });

    it("chọn đáp án đúng dạng một lựa chọn và không cho xóa dưới 2 phương án", async () => {
        const user = userEvent.setup();
        render(<SingleChoiceHarness />);

        const secondAnswer = screen.getByRole("radio", {
            name: "Chọn phương án 2 là đáp án đúng",
        });
        await user.click(secondAnswer);
        expect(secondAnswer).toBeChecked();
        expect(screen.getByRole("button", { name: "Xóa phương án 1" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Xóa phương án 2" })).toBeDisabled();
    });
});
