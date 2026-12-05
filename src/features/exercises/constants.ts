import {
    FiAlignLeft,
    FiCheckSquare,
    FiCircle,
    FiEdit3,
    FiGitMerge,
    FiGlobe,
    FiShuffle,
} from "react-icons/fi";
import type { QuestionType, QuestionTypeMetadata } from "./types";

export const DEFAULT_POINTS = 2;
export const MIN_POINTS = 0.5;
export const MAX_POINTS = 100;
export const POINTS_STEP = 0.5;
export const MIN_OPTIONS = 2;
export const MAX_OPTIONS = 8;
export const MAX_HINTS = 5;
export const MAX_PROMPT_LENGTH = 500;
export const TEXT_STANDARD_LABEL = "Văn bản chuẩn";
export const ESSAY_MAX_WORDS = 100;

export const QUESTION_TYPE_METADATA: Record<QuestionType, QuestionTypeMetadata> = {
    "multiple-choice": {
        type: "multiple-choice",
        label: "Trắc nghiệm nhiều đáp án",
        icon: FiCheckSquare,
        builderHint: "Đánh dấu các phương án đúng",
        promptLabel: "Đề bài",
    },
    "single-choice": {
        type: "single-choice",
        label: "Trắc nghiệm một đáp án",
        icon: FiCircle,
        builderHint: "Chọn một phương án đúng",
        promptLabel: "Đề bài",
    },
    matching: {
        type: "matching",
        label: "Nối câu",
        icon: FiGitMerge,
        builderHint: "Nhập các cặp ghép đúng",
        promptLabel: "Đề bài",
    },
    "fill-blank": {
        type: "fill-blank",
        label: "Điền vào chỗ trống",
        icon: FiEdit3,
        builderHint: "Dùng ___ để đánh dấu chỗ trống",
        promptLabel: "Câu có chỗ trống",
    },
    "word-order": {
        type: "word-order",
        label: "Sắp xếp từ",
        icon: FiShuffle,
        builderHint: "Nhập câu hoàn chỉnh, hệ thống sẽ xáo trộn các từ",
        promptLabel: "Đề bài",
    },
    essay: {
        type: "essay",
        label: "Tự luận ngắn",
        icon: FiAlignLeft,
        builderHint: "Đáp án mẫu để người học tự đối chiếu",
        promptLabel: "Đề bài",
    },
    translation: {
        type: "translation",
        label: "Dịch Anh - Việt",
        icon: FiGlobe,
        builderHint: "Nhập câu gốc và bản dịch mẫu",
        promptLabel: "Câu cần dịch",
    },
};

export const QUESTION_TYPES = [
    "multiple-choice",
    "single-choice",
    "matching",
    "fill-blank",
    "word-order",
    "essay",
    "translation",
] as const satisfies readonly QuestionType[];
