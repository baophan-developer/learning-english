import { useState } from "react";
import type { Template } from "../types";

export interface UseExportSelectionResult {
    selectedIds: string[];
    selectedCount: number;
    allSelected: boolean;
    partiallySelected: boolean;
    toggle: (id: string) => void;
    toggleAll: () => void;
    selectTemplates: (templates: readonly Template[]) => Template[];
}

export function useExportSelection(
    templates: readonly Template[],
): UseExportSelectionResult {
    const [selectedIds, setSelectedIds] = useState(() =>
        templates.map((template) => template.id),
    );
    const selected = new Set(selectedIds);
    const selectedCount = templates.filter((template) =>
        selected.has(template.id),
    ).length;
    const allSelected = templates.length > 0 && selectedCount === templates.length;
    const partiallySelected = selectedCount > 0 && !allSelected;

    return {
        selectedIds,
        selectedCount,
        allSelected,
        partiallySelected,
        toggle: (id) =>
            setSelectedIds((current) =>
                current.includes(id)
                    ? current.filter((selectedId) => selectedId !== id)
                    : [...current, id],
            ),
        toggleAll: () =>
            setSelectedIds(allSelected ? [] : templates.map((template) => template.id)),
        selectTemplates: (items) => items.filter((template) => selected.has(template.id)),
    };
}
