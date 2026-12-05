import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import { storage } from "@/shared/lib/storage";
import type { Template } from "@/features/templates";
import type { AnswerValue } from "@/features/exercises";
import type { PracticeSession, SelfAssessment } from "../types";
import { isSessionStale } from "../lib/isSessionStale";

interface PracticeStoreData {
    sessions: Record<string, PracticeSession>;
}

interface PracticeStore extends PracticeStoreData {
    storageError: boolean;
    resetNoticeTemplateId: string | null;
    startSession: (
        template: Template,
        now?: Date,
        shuffleSeed?: number,
    ) => PracticeSession;
    ensureSession: (template: Template) => "started" | "stale" | "existing";
    setAnswer: (templateId: string, questionId: string, answer: AnswerValue) => void;
    checkQuestion: (templateId: string, questionId: string) => void;
    retryQuestion: (templateId: string, questionId: string) => void;
    setSelfAssessment: (
        templateId: string,
        questionId: string,
        assessment: SelfAssessment,
    ) => void;
    submit: (templateId: string, questionIds: string[], submittedAt?: Date) => void;
    reset: (template: Template, now?: Date, shuffleSeed?: number) => void;
    discardSession: (templateId: string) => void;
    clearStorageError: () => void;
    clearResetNotice: () => void;
}

let storageWriteFailed = false;

const safeStorage: StateStorage = {
    getItem: (name) => storage.getItem(name),
    setItem: (name, value) => {
        storageWriteFailed = false;
        try {
            storage.setItem(name, value);
        } catch {
            storageWriteFailed = true;
        }
    },
    removeItem: (name) => {
        try {
            storage.removeItem(name);
        } catch {
            storageWriteFailed = true;
        }
    },
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPracticeSession(value: unknown): value is PracticeSession {
    return (
        isRecord(value) &&
        typeof value.templateId === "string" &&
        typeof value.templateUpdatedAt === "string" &&
        typeof value.startedAt === "string" &&
        (value.status === "in-progress" || value.status === "submitted") &&
        typeof value.shuffleSeed === "number" &&
        isRecord(value.answers) &&
        Array.isArray(value.checkedIds) &&
        value.checkedIds.every((id) => typeof id === "string") &&
        isRecord(value.selfAssessments)
    );
}

function sanitizeSessions(value: unknown): Record<string, PracticeSession> {
    if (!isRecord(value)) return {};
    return Object.fromEntries(
        Object.entries(value).filter(
            (entry): entry is [string, PracticeSession] =>
                isPracticeSession(entry[1]) && entry[0] === entry[1].templateId,
        ),
    );
}

export function migratePracticeState(value: unknown): PracticeStoreData {
    if (!isRecord(value)) return { sessions: {} };
    return { sessions: sanitizeSessions(value.sessions) };
}

function makeSession(
    template: Template,
    now: Date = new Date(),
    shuffleSeed = Math.floor(Math.random() * 0xffffffff),
): PracticeSession {
    return {
        templateId: template.id,
        templateUpdatedAt: template.updatedAt,
        startedAt: now.toISOString(),
        status: "in-progress",
        shuffleSeed,
        answers: {},
        checkedIds: [],
        selfAssessments: {},
    };
}

function reportStorageStatus(
    set: (partial: Partial<PracticeStore>) => void,
    failed: boolean,
) {
    if (failed) set({ storageError: true });
    else set({ storageError: false });
}

export const usePracticeStore = create<PracticeStore>()(
    persist(
        (set, get) => ({
            sessions: {},
            storageError: false,
            resetNoticeTemplateId: null,
            startSession: (template, now, shuffleSeed) => {
                const session = makeSession(template, now, shuffleSeed);
                storageWriteFailed = false;
                set((state) => ({
                    sessions: { ...state.sessions, [template.id]: session },
                    storageError: false,
                    resetNoticeTemplateId: null,
                }));
                reportStorageStatus(set, storageWriteFailed);
                return session;
            },
            ensureSession: (template) => {
                const current = get().sessions[template.id];
                if (!current) {
                    get().startSession(template);
                    return "started";
                }
                if (isSessionStale(current, template)) {
                    get().startSession(template);
                    set({ resetNoticeTemplateId: template.id });
                    return "stale";
                }
                return "existing";
            },
            setAnswer: (templateId, questionId, answer) => {
                const current = get().sessions[templateId];
                if (!current || current.status === "submitted") return;
                storageWriteFailed = false;
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [templateId]: {
                            ...current,
                            answers: {
                                ...current.answers,
                                [questionId]: answer,
                            },
                        },
                    },
                    storageError: false,
                }));
                reportStorageStatus(set, storageWriteFailed);
            },
            checkQuestion: (templateId, questionId) => {
                const current = get().sessions[templateId];
                if (!current || current.status === "submitted") return;
                if (current.checkedIds.includes(questionId)) return;
                storageWriteFailed = false;
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [templateId]: {
                            ...current,
                            checkedIds: [...current.checkedIds, questionId],
                        },
                    },
                    storageError: false,
                }));
                reportStorageStatus(set, storageWriteFailed);
            },
            retryQuestion: (templateId, questionId) => {
                const current = get().sessions[templateId];
                if (!current || current.status === "submitted") return;
                const { [questionId]: removedAnswer, ...answers } = current.answers;
                void removedAnswer;
                const { [questionId]: removedAssessment, ...selfAssessments } =
                    current.selfAssessments;
                void removedAssessment;
                storageWriteFailed = false;
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [templateId]: {
                            ...current,
                            answers,
                            selfAssessments,
                            checkedIds: current.checkedIds.filter(
                                (id) => id !== questionId,
                            ),
                        },
                    },
                    storageError: false,
                }));
                reportStorageStatus(set, storageWriteFailed);
            },
            setSelfAssessment: (templateId, questionId, assessment) => {
                const current = get().sessions[templateId];
                if (!current) return;
                storageWriteFailed = false;
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [templateId]: {
                            ...current,
                            selfAssessments: {
                                ...current.selfAssessments,
                                [questionId]: assessment,
                            },
                        },
                    },
                    storageError: false,
                }));
                reportStorageStatus(set, storageWriteFailed);
            },
            submit: (templateId, questionIds, submittedAt = new Date()) => {
                const current = get().sessions[templateId];
                if (!current || current.status === "submitted") return;
                storageWriteFailed = false;
                set((state) => ({
                    sessions: {
                        ...state.sessions,
                        [templateId]: {
                            ...current,
                            status: "submitted",
                            submittedAt: submittedAt.toISOString(),
                            checkedIds: [...new Set(questionIds)],
                        },
                    },
                    storageError: false,
                }));
                reportStorageStatus(set, storageWriteFailed);
            },
            reset: (template, now, shuffleSeed) => {
                get().startSession(template, now, shuffleSeed);
            },
            discardSession: (templateId) => {
                const { [templateId]: removedSession, ...sessions } = get().sessions;
                void removedSession;
                storageWriteFailed = false;
                set({ sessions, storageError: false });
                reportStorageStatus(set, storageWriteFailed);
            },
            clearStorageError: () => set({ storageError: false }),
            clearResetNotice: () => set({ resetNoticeTemplateId: null }),
        }),
        {
            name: "english-lesson-practice",
            version: 1,
            storage: createJSONStorage(() => safeStorage),
            partialize: (state) => ({ sessions: state.sessions }),
            migrate: (persistedState) => migratePracticeState(persistedState),
        },
    ),
);
