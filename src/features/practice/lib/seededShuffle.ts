export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
    const shuffled = [...items];
    let state = seed >>> 0;
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        state = (state + 0x6d2b79f5) >>> 0;
        let value = state;
        value = Math.imul(value ^ (value >>> 15), value | 1);
        value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
        const random = ((value ^ (value >>> 14)) >>> 0) / 4294967296;
        const target = Math.floor(random * (index + 1));
        [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
    }
    return shuffled;
}
