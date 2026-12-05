import type { Template } from "../types";
import { normalizeTemplateTitle } from "./normalizeTemplateTitle";

export interface TitleConflict {
    incomingId: string;
    existingId?: string;
}

export function findTitleConflicts(
    existing: readonly Template[],
    incoming: readonly Template[],
): TitleConflict[] {
    return incoming.map((template) => {
        const matches = existing
            .filter(
                (item) =>
                    normalizeTemplateTitle(item.title) ===
                    normalizeTemplateTitle(template.title),
            )
            .sort(
                (left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt),
            );
        return {
            incomingId: template.id,
            existingId: matches[0]?.id,
        };
    });
}
