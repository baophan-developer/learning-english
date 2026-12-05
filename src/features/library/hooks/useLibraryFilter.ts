import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "@/shared/hooks/useDebounce";
import type { TemplateLevel } from "@/features/templates";

export type LibraryLevelFilter = TemplateLevel | "all";

function isTemplateLevel(value: string | null): value is TemplateLevel {
    return value === "basic" || value === "intermediate" || value === "advanced";
}

export function useLibraryFilter() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const levelParam = searchParams.get("level");
    const level: LibraryLevelFilter = isTemplateLevel(levelParam) ? levelParam : "all";
    const debouncedQuery = useDebounce(query, 200);

    useEffect(() => {
        if (levelParam === null || isTemplateLevel(levelParam)) return;
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("level");
        setSearchParams(nextParams, { replace: true });
    }, [levelParam, searchParams, setSearchParams]);

    const setQuery = useCallback(
        (value: string) => {
            const nextParams = new URLSearchParams(searchParams);
            if (value) nextParams.set("q", value);
            else nextParams.delete("q");
            setSearchParams(nextParams, { replace: true });
        },
        [searchParams, setSearchParams],
    );

    const setLevel = useCallback(
        (value: LibraryLevelFilter) => {
            const nextParams = new URLSearchParams(searchParams);
            if (value === "all") nextParams.delete("level");
            else nextParams.set("level", value);
            setSearchParams(nextParams, { replace: true });
        },
        [searchParams, setSearchParams],
    );

    const clearFilters = useCallback(() => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("q");
        nextParams.delete("level");
        setSearchParams(nextParams, { replace: true });
    }, [searchParams, setSearchParams]);

    return {
        query,
        level,
        debouncedQuery,
        setQuery,
        setLevel,
        clearFilters,
    };
}
