const TINTS = [4, 7, 10, 13, 16];

const hash = (value: string): number => [...value].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);

export const bookTint = (slug: string): number => TINTS[hash(slug) % TINTS.length] ?? TINTS[0]!;
