export const STRING_LENGTHS = {
    max_120: 120,
    min_3: 3,
    min_1: 1,
} as const;

export function messageGreaterThen(min: number): string {
    return `the number of characters must be ${min} or more`;
}

export function messageLessThen(max: number): string {
    return `the number of characters must be less than ${max}`;
}
