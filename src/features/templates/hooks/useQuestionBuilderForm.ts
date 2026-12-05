import { useMemo } from "react";
import { useForm } from "react-hook-form";
import type { Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { createEmptyQuestion, getDefinition } from "@/features/exercises";
import type { ActiveQuestionType, Question } from "@/features/exercises";

export function useQuestionBuilderForm(type: ActiveQuestionType) {
    const resolver = useMemo(
        () => yupResolver(getDefinition(type).schema) as Resolver<Question>,
        [type],
    );

    return useForm<Question>({
        defaultValues: createEmptyQuestion(type),
        mode: "onTouched",
        reValidateMode: "onChange",
        resolver,
    });
}
