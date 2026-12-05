import type { Hint } from "../types";

export interface HintBoxProps {
    hints: Hint[];
    kind: Hint["kind"];
    id: string;
}

export function HintBox({ hints, id, kind }: HintBoxProps) {
    const visibleHints = hints.filter((hint) => hint.kind === kind);
    if (visibleHints.length === 0) return null;

    return (
        <aside
            id={id}
            aria-label={kind === "vocabulary" ? "Gợi ý từ vựng" : "Gợi ý ngữ pháp"}
            className="rounded-default border border-secondary/30 bg-secondary-container/30 p-gutter-md text-on-surface-variant"
        >
            <ul className="grid list-inside list-disc gap-gutter-xs">
                {visibleHints.map((hint) => (
                    <li key={hint.id}>{hint.content}</li>
                ))}
            </ul>
        </aside>
    );
}
