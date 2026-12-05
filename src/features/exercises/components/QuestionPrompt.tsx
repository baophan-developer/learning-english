interface QuestionPromptProps {
    prompt: string;
}

export function QuestionPrompt({ prompt }: QuestionPromptProps) {
    return <p className="text-title-md text-on-surface">{prompt}</p>;
}
