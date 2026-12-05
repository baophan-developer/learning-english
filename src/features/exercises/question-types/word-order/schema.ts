import * as yup from "yup";
import { questionBaseSchema } from "../sharedSchema";
import type { WordOrderQuestion } from "../../types";

export const wordOrderSchema: yup.ObjectSchema<WordOrderQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"word-order">().oneOf(["word-order"]).required(),
        sentence: yup
            .string()
            .trim()
            .required("Vui lòng nhập câu đúng")
            .test(
                "minimum-words",
                "Câu đúng cần có ít nhất 2 từ",
                (sentence) =>
                    !sentence ||
                    sentence.trim().split(/\s+/u).filter(Boolean).length >= 2,
            ),
        distractors: yup
            .array()
            .of(yup.string().trim().required("Vui lòng nhập từ gây nhiễu"))
            .required(),
    })
    .required();
