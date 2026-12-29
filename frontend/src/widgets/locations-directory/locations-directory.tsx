"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPinOff } from "lucide-react";
import { LocationsHeader } from "@/entities/locations/components/locations-header/locations-header";
import LocationsList from "@/entities/locations/components/locations-list/locations-list";
import { SearchForm } from "@/shared/components/search-form/search-form";
import AppLoader from "@/shared/components/app/app-loader/app-loader";
import { AppEmptyState } from "@/shared/components/app/app-empty-state/app-empty-state";
import { AppErrorState } from "@/shared/components/app/app-error-state/app-error-state";
import AppPagination from "@/shared/components/app/app-pagination/app-pagination";
import { ROUTES } from "@/shared/config/routes";
import { SortDir } from "@/shared/api/types/sorting";
import { LocationsSortBy, useLocationsList } from "@/entities/locations/hooks/use-locations-list";

export function LocationsDirectory() {
    const router = useRouter();

    const [formKey, setFormKey] = useState(0);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<LocationsSortBy>("name");
    const [sortDir, setSortDir] = useState<SortDir>("asc");
    const [page, setPage] = useState(1);

    const { items, totalCount, totalPages, error, isLoading } = useLocationsList({
        search,
        sortBy,
        sortDir,
        page,
    });

    function reset() {
        setSearch("");
        setSortBy("name");
        setSortDir("asc");
        setPage(1);
        setFormKey((k) => k + 1);
    }

    const changePage = (nextPage: number) => {
        const safePage = Math.min(Math.max(nextPage, 1), totalPages || 1);
        if (safePage === page) return;
        setPage(safePage);
    };

    return (
        <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
                <LocationsHeader count={totalCount} />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center justify-between">
                    <SearchForm
                        key={formKey}
                        groups={[
                            {
                                name: "sortBy",
                                title: "Sort field",
                                defaultValue: "name",
                                options: [
                                    { value: "name", label: "name" },
                                    { value: "createdAt", label: "created date" },
                                    { value: "departmentCount", label: "departments" },
                                ],
                            },
                            {
                                name: "sortDir",
                                title: "Sorting direction",
                                defaultValue: "asc",
                                options: [
                                    { value: "asc", label: "ascending" },
                                    { value: "desc", label: "descending" },
                                ],
                            },
                        ]}
                        onSearch={(query, choices) => {
                            setSearch(query);
                            setSortBy(choices.sortBy as LocationsSortBy);
                            setSortDir(choices.sortDir as SortDir);
                            setPage(1);
                        }}
                    />
                </div>

                {isLoading ? (
                    <AppLoader className="mx-auto" />
                ) : error ? (
                    <AppErrorState
                        title="Failed to load locations"
                        message={error.message}
                        onReset={reset}
                    />
                ) : items.length > 0 ? (
                    <LocationsList
                        locations={items}
                        onLocationOpen={(id) => router.push(ROUTES.location(id))}
                    />
                ) : (
                    <AppEmptyState
                        icon={<MapPinOff className="size-5 text-muted-foreground" aria-hidden />}
                        title="locations not found"
                        description="Try changing your search query or resetting the selected filters."
                        onReset={reset}
                    />
                )}
            </div>

            {!error && totalPages > 1 && (
                <AppPagination page={page} totalPages={totalPages} changePage={changePage} />
            )}
        </div>
    );
}
