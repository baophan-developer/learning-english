import * as yup from "yup";
import { questionBaseSchema } from "../sharedSchema";
import type { EssayQuestion } from "../../types";

export const essaySchema: yup.ObjectSchema<EssayQuestion> = yup
    .object({
        ...questionBaseSchema,
        type: yup.mixed<"essay">().oneOf(["essay"]).required(),
        sampleAnswer: yup.string().trim().required("Vui lòng nhập đáp án mẫu"),
    })
    .required();
