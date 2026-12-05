import * as yup from "yup";
import {
    MAX_HINTS,
    MAX_OPTIONS,
    MAX_POINTS,
    MIN_OPTIONS,
    MIN_POINTS,
} from "../constants";
import type { Hint } from "../types";

export const hintSchema: yup.ObjectSchema<Hint> = yup
    .object({
        id: yup.string().required(),
        kind: yup.mixed<Hint["kind"]>().oneOf(["vocabulary", "grammar"]).required(),
        content: yup.string().trim().required("Vui lòng nhập nội dung gợi ý"),
    })
    .required();

export const questionBaseSchema = {
    id: yup.string().required(),
    prompt: yup
        .string()
        .trim()
        .required("Vui lòng nhập đề bài")
        .max(500, "Đề bài không được vượt quá 500 ký tự"),
    points: yup
        .number()
        .typeError("Điểm phải là một số")
        .min(MIN_POINTS, `Điểm tối thiểu là ${MIN_POINTS}`)
        .max(MAX_POINTS, `Điểm tối đa là ${MAX_POINTS}`)
        .required("Vui lòng nhập điểm"),
    hints: yup
        .array()
        .of(hintSchema)
        .max(MAX_HINTS, `Chỉ được có tối đa ${MAX_HINTS} gợi ý`)
        .required(),
    explanation: yup.string().optional(),
};

export const choiceOptionsSchema = yup
    .array()
    .of(
        yup
            .object({
                id: yup.string().required(),
                text: yup.string().trim().required("Vui lòng nhập phương án"),
                correct: yup.boolean().required(),
            })
            .required(),
    )
    .min(MIN_OPTIONS, `Cần ít nhất ${MIN_OPTIONS} phương án`)
    .max(MAX_OPTIONS, `Chỉ được có tối đa ${MAX_OPTIONS} phương án`)
    .required();
