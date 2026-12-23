function createKeys<T extends string>(entity: T) {
    const all = [entity] as const;

    return {
        all,
        list: (params: object) => [...all, "list", params] as const,
        detail: (id: string) => [...all, "detail", id] as const,
    };
}

export const QUERY_KEYS = {
    locations: createKeys("locations"),
    departments: createKeys("departments"),
};
