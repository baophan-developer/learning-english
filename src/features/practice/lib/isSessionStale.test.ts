import type { Template } from "@/features/templates";
import type { PracticeSession } from "../types";
import { isSessionStale } from "./isSessionStale";

const template: Template = {
    id: "template-1",
    title: "Bài học",
    description: "",
    status: "published",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01",
    updatedAt: "2026-01-02",
};

const session: PracticeSession = {
    templateId: template.id,
    templateUpdatedAt: template.updatedAt,
    startedAt: "2026-01-02",
    status: "in-progress",
    shuffleSeed: 1,
    answers: {},
    checkedIds: [],
    selfAssessments: {},
};

describe("isSessionStale", () => {
    it("detects changed templates but accepts an unchanged version", () => {
        expect(isSessionStale(session, template)).toBe(false);
        expect(isSessionStale(session, { ...template, updatedAt: "2026-01-03" })).toBe(
            true,
        );
    });
});
