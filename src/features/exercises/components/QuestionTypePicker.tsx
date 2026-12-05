import { useRef, type KeyboardEvent } from "react";
import type { ActiveQuestionType } from "../types";
import { questionTypeList } from "../registry";

interface QuestionTypePickerProps {
    value: ActiveQuestionType;
    onChange: (type: ActiveQuestionType) => void;
}

export function QuestionTypePicker({ onChange, value }: QuestionTypePickerProps) {
    const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const currentIndex = questionTypeList.findIndex(
            (definition) => definition.type === value,
        );
        const direction =
            event.key === "ArrowRight" || event.key === "ArrowDown"
                ? 1
                : event.key === "ArrowLeft" || event.key === "ArrowUp"
                  ? -1
                  : 0;
        if (!direction) return;

        event.preventDefault();
        const nextIndex =
            (currentIndex + direction + questionTypeList.length) %
            questionTypeList.length;
        const nextType = questionTypeList[nextIndex].type;
        onChange(nextType);
        buttonRefs.current[nextIndex]?.focus();
    };

    return (
        <div
            role="radiogroup"
            aria-label="Chọn dạng bài tập"
            onKeyDown={handleKeyDown}
            className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3"
        >
            {questionTypeList.map(({ icon: Icon, label, type }, index) => {
                const selected = type === value;
                return (
                    <button
                        key={type}
                        ref={(element) => {
                            buttonRefs.current[index] = element;
                        }}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => onChange(type)}
                        className={`flex min-h-16 items-center gap-gutter-sm rounded-default border px-gutter-sm text-left text-label-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                            selected
                                ? "border-primary bg-primary text-on-primary"
                                : "border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
                        }`}
                    >
                        <Icon aria-hidden="true" className="size-5 shrink-0" />
                        <span>{label}</span>
                    </button>
                );
            })}
        </div>
    );
}
