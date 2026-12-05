import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EssayPlayer } from "./essay/Player";
import { FillBlankPlayer } from "./fill-blank/Player";
import { MatchingPlayer } from "./matching/Player";
import { SingleChoicePlayer } from "./single-choice/Player";
import { TranslationPlayer } from "./translation/Player";
import { WordOrderPlayer } from "./word-order/Player";
import type {
    EssayQuestion,
    FillBlankQuestion,
    SingleChoiceQuestion,
    MatchingQuestion,
    TranslationQuestion,
    WordOrderQuestion,
} from "../types";

describe("players for additional question types", () => {
    it("lưu lựa chọn nối câu theo từng vế trái", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        const question: MatchingQuestion = {
            id: "matching-1",
            type: "matching",
            prompt: "Nối các cặp",
            points: 2,
            hints: [],
            pairs: [
                { id: "pair-1", left: "Mèo", right: "Cat" },
                { id: "pair-2", left: "Chó", right: "Dog" },
            ],
        };
        render(
            <MatchingPlayer question={question} value={undefined} onChange={onChange} />,
        );

        await user.selectOptions(
            screen.getByRole("combobox", { name: "Nối với: Mèo" }),
            "pair-2",
        );
        expect(onChange).toHaveBeenLastCalledWith({ "pair-1": "pair-2" });
    });

    it("không cho dùng lại một vế phải ở hàng nối khác", () => {
        const question: MatchingQuestion = {
            id: "matching-2",
            type: "matching",
            prompt: "Nối các cặp",
            points: 2,
            hints: [],
            pairs: [
                { id: "pair-1", left: "Mèo", right: "Cat" },
                { id: "pair-2", left: "Chó", right: "Dog" },
            ],
        };
        render(
            <MatchingPlayer
                question={question}
                value={{ "pair-1": "pair-2" }}
                onChange={jest.fn()}
            />,
        );

        expect(
            within(screen.getAllByRole("combobox")[1]).getByRole("option", {
                name: "Dog",
            }),
        ).toBeDisabled();
    });

    it("ghi câu trả lời vào đúng chỗ trống", async () => {
        const onChange = jest.fn();
        const question: FillBlankQuestion = {
            id: "blank-1",
            type: "fill-blank",
            prompt: "I ___ learning",
            points: 2,
            hints: [],
            blanks: [{ id: "blank-a", answers: ["am"] }],
        };
        render(<FillBlankPlayer question={question} value={{}} onChange={onChange} />);
        expect(screen.getByRole("textbox", { name: "Chỗ trống 1" })).toHaveAttribute(
            "placeholder",
            "Điền từ…",
        );

        fireEvent.change(screen.getByRole("textbox", { name: "Chỗ trống 1" }), {
            target: { value: "am" },
        });
        expect(onChange).toHaveBeenLastCalledWith({ "blank-a": "am" });
    });

    it("thêm từ đã chọn vào câu trả lời", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        const question: WordOrderQuestion = {
            id: "order-1",
            type: "word-order",
            prompt: "Sắp xếp thành câu",
            points: 2,
            hints: [],
            sentence: "I study English",
            distractors: [],
        };
        render(<WordOrderPlayer question={question} value={[]} onChange={onChange} />);

        const wordBank = within(screen.getByLabelText("Các từ có thể chọn")).getAllByRole(
            "button",
        );
        await user.click(wordBank[0]);
        expect(onChange).toHaveBeenCalledWith(["w0"]);
    });

    it("cho phép đưa thẻ từ về kho và xóa toàn bộ câu trả lời", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        const question: WordOrderQuestion = {
            id: "order-2",
            type: "word-order",
            prompt: "Sắp xếp thành câu",
            points: 2,
            hints: [],
            sentence: "I study English",
            distractors: [],
        };
        render(
            <WordOrderPlayer question={question} value={["w0"]} onChange={onChange} />,
        );

        await user.click(
            screen.getByRole("button", {
                name: "Bỏ từ I khỏi câu trả lời vị trí 1",
            }),
        );
        expect(onChange).toHaveBeenLastCalledWith([]);
        await user.click(screen.getByRole("button", { name: "Xóa hết" }));
        expect(onChange).toHaveBeenLastCalledWith([]);
    });

    it("ghi nội dung tự luận của người học", async () => {
        const onChange = jest.fn();
        const question: EssayQuestion = {
            id: "essay-1",
            type: "essay",
            prompt: "Hãy giới thiệu bản thân",
            points: 2,
            hints: [],
            sampleAnswer: "Tôi là học sinh.",
        };
        render(<EssayPlayer question={question} value="" onChange={onChange} />);

        fireEvent.change(screen.getByRole("textbox", { name: "Câu trả lời của bạn" }), {
            target: { value: "Tôi tên An." },
        });
        expect(onChange).toHaveBeenLastCalledWith("Tôi tên An.");
    });

    it("đếm quá 100 từ nhưng vẫn cho nhập tự luận", () => {
        const answer = Array.from({ length: 101 }, (_, index) => `từ${index}`).join(" ");
        const onChange = jest.fn();
        const question: EssayQuestion = {
            id: "essay-2",
            type: "essay",
            prompt: "Viết câu trả lời",
            points: 2,
            hints: [],
            sampleAnswer: "",
        };
        render(<EssayPlayer question={question} value={answer} onChange={onChange} />);

        expect(screen.getByText(/101 \/ 100 từ · vượt quá/u)).toBeInTheDocument();
        expect(screen.getByRole("textbox", { name: "Câu trả lời của bạn" })).toHaveValue(
            answer,
        );
    });

    it("hiển thị câu hỏi chọn một với các lựa chọn radio", () => {
        const question: SingleChoiceQuestion = {
            id: "single-1",
            type: "single-choice",
            prompt: "Chọn một đáp án",
            points: 1,
            hints: [],
            options: [
                { id: "a", text: "Lựa chọn A" },
                { id: "b", text: "Lựa chọn B" },
            ],
            correctOptionId: "a",
        };
        render(<SingleChoicePlayer question={question} value="a" onChange={jest.fn()} />);
        expect(screen.getByRole("radiogroup")).toBeInTheDocument();
        expect(screen.getByRole("radio", { name: "Lựa chọn A" })).toBeChecked();
    });

    it("hiển thị trường nhập tiếng Việt cho chiều dịch Anh - Việt", () => {
        const question: TranslationQuestion = {
            id: "translation-1",
            type: "translation",
            prompt: "Good morning",
            points: 2,
            hints: [],
            direction: "en-vi",
            references: ["Chào buổi sáng"],
        };
        render(<TranslationPlayer question={question} value="" onChange={jest.fn()} />);

        expect(
            screen.getByRole("textbox", { name: "Bản dịch tiếng Việt" }),
        ).toBeInTheDocument();
        expect(screen.getByText(/Good morning/u)).toBeInTheDocument();
    });

    it("hiển thị bản dịch tiếng Anh khi dịch từ Việt sang Anh", () => {
        const question: TranslationQuestion = {
            id: "translation-2",
            type: "translation",
            prompt: "Chào buổi sáng",
            points: 2,
            hints: [],
            direction: "vi-en",
            references: ["Good morning"],
        };
        render(<TranslationPlayer question={question} value="" onChange={jest.fn()} />);

        expect(
            screen.getByRole("textbox", { name: "Bản dịch tiếng Anh" }),
        ).toHaveAttribute("placeholder", "Nhập tiếng Anh…");
        expect(screen.getByText(/Chào buổi sáng/u)).toBeInTheDocument();
    });
});
