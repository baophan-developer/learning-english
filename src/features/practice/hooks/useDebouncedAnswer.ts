import { useCallback, useEffect, useRef, useState } from "react";
import type { AnswerValue } from "@/features/exercises";

interface UseDebouncedAnswerOptions {
    value: AnswerValue | undefined;
    onCommit: (value: AnswerValue) => void;
    delay?: number;
}

export function useDebouncedAnswer({
    delay = 400,
    onCommit,
    value,
}: UseDebouncedAnswerOptions) {
    const [draft, setDraft] = useState<AnswerValue>(value ?? "");
    const latestDraft = useRef<AnswerValue>(value ?? "");
    const latestCommit = useRef(onCommit);
    const timeout = useRef<number | undefined>(undefined);
    const committed = useRef<AnswerValue>(value ?? "");

    useEffect(() => {
        latestCommit.current = onCommit;
    }, [onCommit]);

    useEffect(() => {
        const storedValue = value ?? "";
        if (storedValue !== committed.current) {
            committed.current = storedValue;
            latestDraft.current = storedValue;
            setDraft(storedValue);
        }
    }, [value]);

    const flush = useCallback(() => {
        if (timeout.current !== undefined) {
            window.clearTimeout(timeout.current);
            timeout.current = undefined;
        }
        const nextValue = latestDraft.current;
        if (nextValue === committed.current) return;
        committed.current = nextValue;
        latestCommit.current(nextValue);
    }, []);

    const change = useCallback(
        (nextValue: AnswerValue) => {
            latestDraft.current = nextValue;
            setDraft(nextValue);
            if (timeout.current !== undefined) {
                window.clearTimeout(timeout.current);
            }
            timeout.current = window.setTimeout(flush, delay);
        },
        [delay, flush],
    );

    useEffect(
        () => () => {
            if (timeout.current !== undefined) {
                window.clearTimeout(timeout.current);
                timeout.current = undefined;
            }
            if (latestDraft.current !== committed.current) {
                latestCommit.current(latestDraft.current);
            }
        },
        [],
    );

    return { value: draft, change, flush };
}
