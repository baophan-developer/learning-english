import { storage } from "@/shared/lib/storage";
import type { Template } from "@/features/templates";
import { usePracticeStore } from "./usePracticeStore";

const template: Template = {
    id: "template-practice-1",
    title: "Thì hiện tại",
    description: "",
    status: "published",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
};

const storeKey = "english-lesson-practice";

describe("usePracticeStore", () => {
    beforeEach(() => {
        storage.removeItem(storeKey);
        usePracticeStore.setState({
            sessions: {},
            storageError: false,
        });
    });

    afterEach(() => {
        storage.removeItem(storeKey);
        usePracticeStore.setState({
            sessions: {},
            storageError: false,
        });
        jest.restoreAllMocks();
    });

    it("creates, updates, checks, retries and submits a session", () => {
        usePracticeStore
            .getState()
            .startSession(template, new Date("2026-02-01T10:00:00.000Z"), 12);
        usePracticeStore.getState().setAnswer(template.id, "q1", ["option-a"]);
        usePracticeStore.getState().checkQuestion(template.id, "q1");
        expect(usePracticeStore.getState().sessions[template.id].checkedIds).toEqual([
            "q1",
        ]);

        usePracticeStore.getState().retryQuestion(template.id, "q1");
        expect(
            usePracticeStore.getState().sessions[template.id].answers.q1,
        ).toBeUndefined();
        expect(usePracticeStore.getState().sessions[template.id].checkedIds).toEqual([]);

        usePracticeStore.getState().setSelfAssessment(template.id, "q2", "pass");
        usePracticeStore.getState().submit(template.id, ["q1", "q2"]);
        expect(usePracticeStore.getState().sessions[template.id]).toMatchObject({
            status: "submitted",
            checkedIds: ["q1", "q2"],
            selfAssessments: { q2: "pass" },
        });
    });

    it("resets and discards a session, and safely migrates invalid storage", async () => {
        usePracticeStore.getState().startSession(template);
        usePracticeStore.getState().reset(template);
        expect(usePracticeStore.getState().sessions[template.id].answers).toEqual({});
        usePracticeStore.getState().discardSession(template.id);
        expect(usePracticeStore.getState().sessions[template.id]).toBeUndefined();

        storage.setItem(storeKey, "not json");
        await expect(usePracticeStore.persist.rehydrate()).resolves.toBeUndefined();
        expect(usePracticeStore.getState().sessions).toEqual({});
    });

    it("keeps answers in memory and exposes a warning if storage writes fail", () => {
        jest.spyOn(storage, "setItem").mockImplementation(() => {
            throw new Error("Quota exceeded");
        });
        usePracticeStore.getState().startSession(template);
        usePracticeStore.getState().setAnswer(template.id, "q1", "answer");

        expect(usePracticeStore.getState().sessions[template.id].answers.q1).toBe(
            "answer",
        );
        expect(usePracticeStore.getState().storageError).toBe(true);
    });
});
