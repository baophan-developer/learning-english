import * as yup from "yup";
import { countBlanks } from "../../lib/blanks";
import { questionBaseSchema } from "../sharedSchema";
import type { FillBlankQuestion } from "../../types";

const blankSchema = yup
    .object({
        id: yup.string().required(),
        placeholder: yup.string().max(30).optional(),
        answers: yup
            .array()
            .of(yup.string().trim().required("Vui lòng nhập đáp án"))
            .min(1, "Mỗi chỗ trống cần ít nhất một đáp án chấp nhận")
            .required(),
    })
    .required();

export const fillBlankSchema: yup.ObjectSchema<FillBlankQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"fill-blank">().oneOf(["fill-blank"]).required(),
        blanks: yup
            .array()
            .of(blankSchema)
            .min(1, "Cần ít nhất một chỗ trống được đánh dấu bằng ___")
            .required(),
    })
    .required()
    .test("blank-count", function (question) {
        if (!question) return true;
        const prompt = typeof question.prompt === "string" ? question.prompt : "";
        const tokenCount = countBlanks(prompt);
        const answerCount = question.blanks?.length ?? 0;
        return (
            tokenCount === answerCount ||
            this.createError({
                path: "blanks",
                message: "Số dòng đáp án phải bằng số chỗ trống trong đề bài",
            })
        );
    });
