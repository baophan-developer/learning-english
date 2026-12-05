import * as yup from "yup";
import { normalizeText } from "../../lib/normalizeText";
import { questionBaseSchema, choiceOptionsSchema } from "../sharedSchema";
import type { MultipleChoiceQuestion } from "../../types";

export const multipleChoiceSchema: yup.ObjectSchema<MultipleChoiceQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"multiple-choice">().oneOf(["multiple-choice"]).required(),
        options: choiceOptionsSchema
            .test("unique-options", "Các phương án không được trùng nhau", (options) => {
                if (
                    !options ||
                    !options.every((option) => typeof option?.text === "string")
                ) {
                    return true;
                }
                const values = options.map((option) => normalizeText(option.text));
                return new Set(values).size === values.length;
            })
            .test(
                "at-least-one-correct",
                "Chọn ít nhất một đáp án đúng",
                (options) => options?.some((option) => option.correct) ?? false,
            ),
    })
    .required();
