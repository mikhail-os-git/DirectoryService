export const ROUTES = {
    home: "/",
    locations: "/locations",
    location: (id: string) => `/locations/${id}`,
    departments: "/departments",
    positions: "/positions",
} as const;
