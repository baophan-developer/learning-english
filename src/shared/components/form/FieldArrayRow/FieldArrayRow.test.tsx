import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { FieldArrayRow } from "./index";

interface Values {
    answers: { text: string; correct: boolean }[];
}

interface ArrayFormProps {
    onSubmit: (values: Values) => void;
    onRemove: jest.Mock;
    onMove: jest.Mock;
    isFirst?: boolean;
    isLast?: boolean;
}

function ArrayForm({
    onSubmit,
    onRemove,
    onMove,
    isFirst = true,
    isLast = true,
}: ArrayFormProps) {
    const methods = useForm<Values>({
        defaultValues: { answers: [{ text: "Hello", correct: false }] },
    });
    useFieldArray({ control: methods.control, name: "answers" });

    return (
        <FormProvider {...methods}>
            <form noValidate onSubmit={methods.handleSubmit(onSubmit)}>
                <FieldArrayRow
                    name="answers.0.text"
                    correctName="answers.0.correct"
                    label="Câu trả lời"
                    index={0}
                    isFirst={isFirst}
                    isLast={isLast}
                    onRemove={onRemove}
                    onMove={onMove}
                />
                <button type="submit">Lưu</button>
            </form>
        </FormProvider>
    );
}

function MatchingArrayRow() {
    const methods = useForm<Values>({
        defaultValues: { answers: [{ text: "Hello", correct: false }] },
    });

    return (
        <FormProvider {...methods}>
            <FieldArrayRow
                name="answers.0.text"
                secondaryName="answers.0.text"
                label="Từ"
                secondaryLabel="Nghĩa"
                index={0}
                onRemove={jest.fn()}
                disabled
            />
        </FormProvider>
    );
}

describe("FieldArrayRow", () => {
    it("registers answer and correct-answer fields", async () => {
        const onSubmit = jest.fn();
        render(<ArrayForm onSubmit={onSubmit} onRemove={jest.fn()} onMove={jest.fn()} />);

        fireEvent.change(screen.getByLabelText("Câu trả lời"), {
            target: { value: "Welcome" },
        });
        fireEvent.click(screen.getByRole("checkbox", { name: "Đáp án đúng" }));
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith(
                { answers: [{ text: "Welcome", correct: true }] },
                expect.anything(),
            ),
        );
    });

    it("calls remove and reorder handlers and disables boundary moves", () => {
        const onRemove = jest.fn();
        const onMove = jest.fn();
        render(<ArrayForm onSubmit={jest.fn()} onRemove={onRemove} onMove={onMove} />);

        fireEvent.click(screen.getByRole("button", { name: "Xóa" }));
        fireEvent.click(
            screen.getByRole("button", { name: "Di chuyển Câu trả lời lên" }),
        );

        expect(onRemove).toHaveBeenCalledTimes(1);
        expect(onMove).not.toHaveBeenCalled();
        expect(
            screen.getByRole("button", { name: "Di chuyển Câu trả lời lên" }),
        ).toBeDisabled();
    });

    it("reorders a row using move buttons and native drag and drop", () => {
        const onMove = jest.fn();
        render(
            <ArrayForm
                onSubmit={jest.fn()}
                onRemove={jest.fn()}
                onMove={onMove}
                isFirst={false}
                isLast={false}
            />,
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Di chuyển Câu trả lời xuống" }),
        );
        expect(onMove).toHaveBeenCalledWith(0, 1);

        onMove.mockClear();
        const row = screen.getByLabelText("Câu trả lời").closest('[draggable="true"]');
        const dataTransfer = {
            effectAllowed: "move",
            setData: jest.fn(),
            getData: jest.fn().mockReturnValue("1"),
        };
        fireEvent.dragStart(row!, { dataTransfer });
        fireEvent.dragOver(row!, { dataTransfer });
        fireEvent.drop(row!, { dataTransfer });

        expect(onMove).toHaveBeenCalledWith(1, 0);
    });

    it("supports matching pairs and a disabled row", () => {
        render(<MatchingArrayRow />);

        expect(screen.getByLabelText("Từ")).toBeDisabled();
        expect(screen.getByLabelText("Nghĩa")).toBeDisabled();
    });
});
