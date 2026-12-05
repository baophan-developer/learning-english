import * as yup from "yup";
import { questionSchema } from "@/features/exercises";
import type { TemplateFormValues } from "./types";

export const templateSchema: yup.ObjectSchema<TemplateFormValues> = yup
    .object({
        title: yup
            .string()
            .trim()
            .required("Vui lòng nhập tên bài học")
            .max(120, "Tên bài học không được vượt quá 120 ký tự"),
        description: yup.string().defined("").max(200, "Mô tả tối đa 200 ký tự"),
        level: yup
            .mixed<"basic" | "intermediate" | "advanced">()
            .oneOf(["basic", "intermediate", "advanced"])
            .optional(),
        status: yup
            .mixed<"draft" | "published">()
            .oneOf(["draft", "published"])
            .defined(),
        knowledge: yup
            .string()
            .defined()
            .max(500_000, "Kiến thức không được vượt quá 500.000 ký tự"),
        questions: yup
            .array()
            .of(questionSchema)
            .required("Template cần ít nhất 1 câu hỏi")
            .max(500, "Template không được vượt quá 500 câu hỏi")
            .when("status", {
                is: "published",
                then: (schema) =>
                    schema.min(1, "Template đã xuất bản cần ít nhất 1 câu hỏi"),
            }),
    })
    .required();
