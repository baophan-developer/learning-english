import { useFormContext } from "react-hook-form";
import { TextField } from "@/shared/components/form";
import { HintsEditor, MAX_PROMPT_LENGTH, getDefinition } from "@/features/exercises";
import type { ActiveQuestionType, Question } from "@/features/exercises";

interface QuestionBuilderProps {
    type: ActiveQuestionType;
}

export function QuestionBuilder({ type }: QuestionBuilderProps) {
    const { control } = useFormContext<Question>();
    const definition = getDefinition(type);
    const Editor = definition.Editor;

    return (
        <div className="grid gap-gutter-lg">
            <div className="grid gap-gutter-xs">
                <p className="text-label-lg text-on-surface">{definition.label}</p>
                <p className="text-body-sm text-on-surface-variant">
                    {definition.builderHint}
                </p>
            </div>
            <TextField<Question>
                id="question-prompt"
                control={control}
                name="prompt"
                label={definition.promptLabel}
                placeholder="Nhập đề bài"
                required
                maxLength={MAX_PROMPT_LENGTH}
            />
            <Editor />
            <HintsEditor />
        </div>
    );
}
