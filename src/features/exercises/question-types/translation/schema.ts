import * as yup from "yup";
import { questionBaseSchema } from "../sharedSchema";
import type { TranslationQuestion } from "../../types";

export const translationSchema: yup.ObjectSchema<TranslationQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"translation">().oneOf(["translation"]).required(),
        direction: yup
            .mixed<TranslationQuestion["direction"]>()
            .oneOf(["vi-en", "en-vi"])
            .required(),
        references: yup
            .array()
            .of(yup.string().trim().required("Vui lòng nhập bản dịch mẫu"))
            .min(1, "Cần ít nhất một bản dịch mẫu")
            .required(),
    })
    .required();
