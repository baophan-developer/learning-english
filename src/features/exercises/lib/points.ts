export interface PointValue {
    points: number;
}

export function pointsToTenths(points: number): number {
    return Math.round(points * 10);
}

export function sumPointsTenths(items: readonly PointValue[]): number {
    return items.reduce((total, item) => total + pointsToTenths(item.points), 0);
}

export function sumPoints(items: readonly PointValue[]): number {
    return sumPointsTenths(items) / 10;
}

export function formatPointsTenths(tenths: number): string {
    return (Math.round(tenths) / 10).toFixed(1);
}

export function formatPoints(points: number): string {
    return formatPointsTenths(pointsToTenths(points));
}
