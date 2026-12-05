export function shuffleWords(words: readonly string[], seed: string): string[] {
    const shuffled = [...words];
    let state = 2166136261;

    for (const character of seed) {
        state = Math.imul(state ^ character.charCodeAt(0), 16777619) >>> 0;
    }

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        const target = state % (index + 1);
        [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
    }

    if (
        shuffled.length > 1 &&
        shuffled.every((word, index) => word === words[index]) &&
        new Set(words).size > 1
    ) {
        const firstWord = shuffled.shift();
        if (firstWord !== undefined) shuffled.push(firstWord);
    }

    return shuffled;
}
