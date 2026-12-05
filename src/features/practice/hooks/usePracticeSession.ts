import { useEffect, useMemo } from "react";
import type { Template } from "@/features/templates";
import { isQuestionSupported } from "@/features/exercises";
import { computeOutcomes, computeSummary, isSessionStale } from "../lib";
import { usePracticeStore } from "../store/usePracticeStore";

export function usePracticeSession(template: Template) {
    const session = usePracticeStore((state) => state.sessions[template.id]);
    const storageError = usePracticeStore((state) => state.storageError);
    const resetNoticeTemplateId = usePracticeStore(
        (state) => state.resetNoticeTemplateId,
    );
    const questions = useMemo(
        () => template.questions.filter(isQuestionSupported),
        [template.questions],
    );

    useEffect(() => {
        if (template.status === "draft") return;
        usePracticeStore.getState().ensureSession(template);
    }, [template]);

    const outcomes = useMemo(
        () => (session ? computeOutcomes(questions, session) : []),
        [questions, session],
    );
    const summary = useMemo(() => computeSummary(outcomes), [outcomes]);

    return {
        session,
        questions,
        outcomes,
        summary,
        isStale: resetNoticeTemplateId === template.id,
        hasChangedSinceStart: session ? isSessionStale(session, template) : false,
        storageError,
    };
}
