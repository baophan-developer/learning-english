import { createId } from "@/shared/lib/id";
import type { Template } from "../types";
import { makeCopyTitle } from "./makeCopyTitle";
import { normalizeTemplateTitle } from "./normalizeTemplateTitle";

export interface ImportPlan {
    templates: Template[];
    created: number;
    overwritten: number;
    copied: number;
}

export interface PlanImportOptions {
    now?: string;
    createId?: () => string;
}

export function planImport(
    existing: readonly Template[],
    incoming: readonly Template[],
    options: { overwrite: boolean },
    dependencies: PlanImportOptions = {},
): ImportPlan {
    const now = dependencies.now ?? new Date().toISOString();
    const makeId = dependencies.createId ?? createId;
    const templates = existing.map((template) => ({ ...template }));
    let created = 0;
    let overwritten = 0;
    let copied = 0;

    incoming.forEach((source) => {
        const matching = templates
            .map((template, index) => ({ template, index }))
            .filter(
                ({ template }) =>
                    normalizeTemplateTitle(template.title) ===
                    normalizeTemplateTitle(source.title),
            )
            .sort(
                (left, right) =>
                    Date.parse(right.template.updatedAt) -
                    Date.parse(left.template.updatedAt),
            )[0];

        if (matching && options.overwrite) {
            templates[matching.index] = {
                ...source,
                id: matching.template.id,
                createdAt: matching.template.createdAt,
                updatedAt: now,
            };
            overwritten += 1;
            return;
        }

        const createdAt = isValidDate(source.createdAt) ? source.createdAt : now;
        if (matching) {
            const title = makeCopyTitle(
                source.title,
                templates.map((template) => template.title),
            );
            templates.push({
                ...source,
                id: makeId(),
                title,
                createdAt,
                updatedAt: now,
            });
            copied += 1;
            return;
        }

        templates.push({
            ...source,
            id: makeId(),
            createdAt,
            updatedAt: now,
        });
        created += 1;
    });

    return { templates, created, overwritten, copied };
}

function isValidDate(value: string): boolean {
    return value !== "" && Number.isFinite(Date.parse(value));
}
