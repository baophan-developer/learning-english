import * as yup from "yup";
import { normalizeText } from "../../lib/normalizeText";
import { questionBaseSchema } from "../sharedSchema";
import type { SingleChoiceQuestion } from "../../types";

const singleChoiceOptionsSchema = yup
    .array()
    .of(
        yup
            .object({
                id: yup.string().required(),
                text: yup.string().trim().required("Vui lòng nhập phương án"),
            })
            .required(),
    )
    .min(2, "Cần ít nhất 2 phương án")
    .max(8, "Chỉ được có tối đa 8 phương án")
    .required()
    .test("unique-options", "Các phương án không được trùng nhau", (options) => {
        if (!options || !options.every((option) => typeof option?.text === "string")) {
            return true;
        }
        const values = options.map((option) => normalizeText(option.text));
        return new Set(values).size === values.length;
    });

export const singleChoiceSchema: yup.ObjectSchema<SingleChoiceQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"single-choice">().oneOf(["single-choice"]).required(),
        options: singleChoiceOptionsSchema,
        correctOptionId: yup.string().required("Chọn một đáp án đúng"),
    })
    .required()
    .test("correct-option-exists", function (question) {
        if (!question?.options || !question.correctOptionId) return true;
        const found = question.options.some(
            (option) => option.id === question.correctOptionId,
        );
        return (
            found ||
            this.createError({
                path: "correctOptionId",
                message: "Chọn một đáp án đúng có trong danh sách",
            })
        );
    });
