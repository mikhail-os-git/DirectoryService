export const ROUTES = {
    home: "/",
    locations: "/locations",
    location: (id: string) => `${ROUTES.locations}/${id}`,
    departments: "/departments",
    department: (id: string) => `${ROUTES.departments}/${id}`,
    positions: "/positions",
} as const;
