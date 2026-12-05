import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { templateSchema } from "../schema";
import type { TemplateFormValues } from "../types";

export function useTemplateForm(
    defaultValues: TemplateFormValues = {
        title: "",
        description: "",
        level: undefined,
        status: "published",
        knowledge: "",
        questions: [],
    },
) {
    return useForm<TemplateFormValues>({
        defaultValues,
        mode: "onTouched",
        reValidateMode: "onChange",
        resolver: yupResolver(templateSchema),
    });
}
