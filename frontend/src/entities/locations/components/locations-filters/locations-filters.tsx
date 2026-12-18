import { Input } from "@/shared/ui/input";
import { Search } from "lucide-react";

interface LocationsFiltersProps {
    query: string;
    onQueryChange: (value: string) => void;
}

export function LocationsFilters({ query, onQueryChange }: LocationsFiltersProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-column sm:items-center">
            <div className="relative flex-1">
                <Search
                    className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                />
                <Input
                    type="search"
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="filter by name or address"
                    aria-label="filter location"
                    className="h-9 pl-8"
                />
            </div>
        </div>
    );
}
