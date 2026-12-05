import { useMemo } from "react";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { countWords } from "@/shared/lib/countWords";
import { detectLanguages } from "@/shared/lib/detectLanguages";
import { htmlToPlainText } from "@/shared/lib/htmlToPlainText";

export function useEditorStats(knowledge: string) {
    const debouncedKnowledge = useDebounce(knowledge, 300);

    return useMemo(() => {
        const plainText = htmlToPlainText(debouncedKnowledge);
        return {
            wordCount: countWords(plainText),
            language: detectLanguages(plainText),
        };
    }, [debouncedKnowledge]);
}
