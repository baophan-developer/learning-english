import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import type {
    EssayQuestion,
    FillBlankQuestion,
    MatchingQuestion,
    TranslationQuestion,
    WordOrderQuestion,
} from "../types";
import { EssayEditor } from "./essay/Editor";
import { FillBlankEditor } from "./fill-blank/Editor";
import { MatchingEditor } from "./matching/Editor";
import { TranslationEditor } from "./translation/Editor";
import { WordOrderEditor } from "./word-order/Editor";

function MatchingHarness() {
    const form = useForm<MatchingQuestion>({
        defaultValues: {
            id: "matching-1",
            type: "matching",
            prompt: "Nối các cặp",
            points: 2,
            hints: [],
            pairs: [
                { id: "pair-1", left: "Mèo", right: "Cat" },
                { id: "pair-2", left: "Chó", right: "Dog" },
            ],
        },
    });
    return (
        <FormProvider {...form}>
            <form>
                <MatchingEditor />
            </form>
        </FormProvider>
    );
}

function FillBlankHarness() {
    const form = useForm<FillBlankQuestion>({
        defaultValues: {
            id: "blank-1",
            type: "fill-blank",
            prompt: "",
            points: 2,
            hints: [],
            blanks: [],
        },
    });
    return (
        <FormProvider {...form}>
            <form>
                <input
                    id="question-prompt"
                    aria-label="Đề bài"
                    {...form.register("prompt")}
                />
                <FillBlankEditor />
            </form>
        </FormProvider>
    );
}

function WordOrderHarness() {
    const form = useForm<WordOrderQuestion>({
        defaultValues: {
            id: "order-1",
            type: "word-order",
            prompt: "Sắp xếp thành câu",
            points: 2,
            hints: [],
            sentence: "",
            distractors: [],
        },
    });
    return (
        <FormProvider {...form}>
            <form>
                <WordOrderEditor />
            </form>
        </FormProvider>
    );
}

function EssayHarness() {
    const form = useForm<EssayQuestion>({
        defaultValues: {
            id: "essay-1",
            type: "essay",
            prompt: "Giới thiệu bản thân",
            points: 2,
            hints: [],
            sampleAnswer: "",
        },
    });
    return (
        <FormProvider {...form}>
            <form>
                <EssayEditor />
            </form>
        </FormProvider>
    );
}

function TranslationHarness() {
    const form = useForm<TranslationQuestion>({
        defaultValues: {
            id: "translation-1",
            type: "translation",
            prompt: "Good morning",
            points: 2,
            hints: [],
            direction: "en-vi",
            references: ["Chào buổi sáng"],
        },
    });
    return (
        <FormProvider {...form}>
            <form>
                <TranslationEditor />
            </form>
        </FormProvider>
    );
}

describe("editors for additional question types", () => {
    it("thêm và xóa cặp nối nhưng giữ tối thiểu hai cặp", async () => {
        const user = userEvent.setup();
        render(<MatchingHarness />);

        await user.click(screen.getByRole("button", { name: "Thêm cặp" }));
        expect(screen.getByRole("textbox", { name: /Vế trái 3/ })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Xóa cặp 3" }));
        expect(
            screen.queryByRole("textbox", { name: /Vế trái 3/ }),
        ).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Xóa cặp 1" })).toBeDisabled();
    });

    it("chèn dấu chỗ trống và đồng bộ trường đáp án", async () => {
        const user = userEvent.setup();
        render(<FillBlankHarness />);

        await user.type(screen.getByRole("textbox", { name: "Đề bài" }), "I ");
        await user.click(screen.getByRole("button", { name: "Chèn chỗ trống" }));

        await waitFor(() => {
            expect(
                screen.getByRole("textbox", { name: /Đáp án chấp nhận 1/ }),
            ).toBeInTheDocument();
        });
        expect(screen.getByRole("textbox", { name: "Đề bài" })).toHaveValue("I ___");
        await user.type(
            screen.getByRole("textbox", {
                name: "Placeholder của chỗ trống",
            }),
            "động từ",
        );
        expect(
            screen.getByRole("textbox", {
                name: "Placeholder của chỗ trống",
            }),
        ).toHaveValue("động từ");
    });

    it("hiển thị bản xem trước từ và cho thêm từ gây nhiễu", async () => {
        const user = userEvent.setup();
        render(<WordOrderHarness />);

        await user.type(
            screen.getByRole("textbox", { name: /Câu đúng/ }),
            "I study English",
        );
        expect(screen.getByLabelText("Xem trước các từ bị xáo trộn")).toHaveTextContent(
            "I",
        );
        await user.click(screen.getByRole("button", { name: "Thêm từ gây nhiễu" }));
        expect(screen.getByLabelText("Từ gây nhiễu 1")).toBeInTheDocument();
    });

    it("nhập đáp án mẫu cho dạng tự luận ngắn", async () => {
        const user = userEvent.setup();
        render(<EssayHarness />);

        await user.type(
            screen.getByRole("textbox", { name: /Đáp án mẫu/ }),
            "Tôi là học sinh.",
        );
        expect(screen.getByRole("textbox", { name: /Đáp án mẫu/ })).toHaveValue(
            "Tôi là học sinh.",
        );
    });

    it("chọn chiều dịch và quản lý nhiều bản dịch mẫu", async () => {
        const user = userEvent.setup();
        render(<TranslationHarness />);

        await user.selectOptions(
            screen.getByRole("combobox", { name: /Chiều dịch/ }),
            "vi-en",
        );
        expect(screen.getByRole("combobox", { name: /Chiều dịch/ })).toHaveValue("vi-en");
        await user.click(screen.getByRole("button", { name: "Thêm bản dịch mẫu" }));
        expect(
            screen.getByRole("textbox", { name: /Bản dịch mẫu 2/ }),
        ).toBeInTheDocument();
    });
});
