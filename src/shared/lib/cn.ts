export type ClassValue =
    | string
    | number
    | false
    | null
    | undefined
    | ClassValue[]
    | Record<string, boolean | null | undefined>;

export function cn(...values: ClassValue[]): string {
    const classes: string[] = [];

    const append = (value: ClassValue): void => {
        if (typeof value === "string" || typeof value === "number") {
            if (value) {
                classes.push(String(value));
            }
            return;
        }

        if (Array.isArray(value)) {
            value.forEach(append);
            return;
        }

        if (value && typeof value === "object") {
            Object.entries(value).forEach(([className, enabled]) => {
                if (enabled) {
                    classes.push(className);
                }
            });
        }
    };

    values.forEach(append);
    return classes.join(" ");
}
