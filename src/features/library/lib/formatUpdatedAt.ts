function pad(value: number): string {
    return String(value).padStart(2, "0");
}

export function formatUpdatedAt(iso: string, now: Date): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "không rõ";

    const sameDay =
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate();
    if (sameDay) {
        return `hôm nay, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12);
    const previousDay =
        date.getFullYear() === yesterday.getFullYear() &&
        date.getMonth() === yesterday.getMonth() &&
        date.getDate() === yesterday.getDate();
    if (previousDay) return "hôm qua";

    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}
