"use client";
import { LocationCard } from "@/entities/locations/components/location-card/location-card";
import { LocationsFilters } from "@/entities/locations/components/locations-filters/locations-filters";
import { LocationsHeader } from "@/entities/locations/components/locations-header/locations-header";
import ILocation from "../../entities/locations/api/types/location";
import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";
import { locationsApi } from "../../entities/locations/api/locations-api";
import { AppPopover } from "@/shared/components/app/app-popover/app-popover";
import { SearchForm } from "@/shared/components/search-form/search-form";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/config/routes";
import LocationsList from "@/entities/locations/components/locations-list/locations-list";
import { useLoading } from "@/shared/lib/hooks/use-loading";
import AppLoader from "@/shared/components/app/app-loader/app-loader";
import axios, { AxiosError } from "axios";
import { AppEmptyState } from "@/shared/components/app/app-empty-state/app-empty-state";
import { MapPinOff } from "lucide-react";
import { AppErrorState } from "@/shared/components/app/app-error-state/app-error-state";
import { ApiError } from "@/shared/api/errors/api-error";

type SortBy = "name" | "createdAt" | "departmentCount";
type SortDir = "asc" | "desc";
function normalize(value: string) {
    return value.toLocaleLowerCase("ru").replace(/ё/g, "е").trim();
}

export function LocationsDirectory() {
    const [locations, setLocations] = useState<ILocation[]>([]);

    const router = useRouter();
    const [isRetrying, startRetry] = useTransition();
    const [formKey, setFormKey] = useState(0);
    const [filter, setFilter] = useState<string>("");
    const [search, setSearch] = useState<string>("");
    const [error, setError] = useState<ApiError | undefined>(undefined);
    const [sortBy, setSortBy] = useState<SortBy>("name");
    const [sortDir, setSortDir] = useState<SortDir>("asc");
    const [isLoading, setLoading] = useState<boolean>(false);
    // const { isLoading, run } = useLoading();
    const deferredQuery = useDeferredValue(filter);

    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(undefined);
        locationsApi
            .getLocations(
                { search, sortDir, sortBy, pageSettings: { page: 1, pageSize: 20 } },
                controller.signal,
            )
            .then((res) => setLocations(res.result?.items ?? []))
            .catch((e) => {
                if (axios.isCancel(e)) return;
                setLocations([]);
                setError(e);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [search, sortBy, sortDir, reloadKey]);

    function retry() {
        setReloadKey((k) => k + 1);
    }

    const filtered = useMemo(() => {
        const needle = normalize(deferredQuery);
        if (!needle) return locations;
        return locations.filter((location) => normalize(location.name).includes(needle));
    }, [locations, deferredQuery]);

    function reset() {
        setFilter("");
        setSearch("");
        setSortBy("name");
        setSortDir("asc");
        setFormKey((k) => k + 1);
    }

    const onCardOpen = (id: string) => {
        router.push(ROUTES.location(id));
    };

    return (
        <div className="flex flex-col gap-6">
            <LocationsHeader count={filtered.length} />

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
                        setSortBy(choices.sortBy as SortBy);
                        setSortDir(choices.sortDir as SortDir);
                    }}
                />
                <AppPopover label="Filter">
                    <LocationsFilters query={filter} onQueryChange={setFilter} />
                </AppPopover>
            </div>

            {isLoading ? (
                <AppLoader className="mx-auto" />
            ) : error ? (
                <AppErrorState
                    title="Failed to load locations"
                    message={error.message}
                    onRetry={retry}
                    isRetrying={isLoading}
                />
            ) : filtered.length > 0 ? (
                <LocationsList locations={filtered} onLocationOpen={onCardOpen} />
            ) : (
                !isLoading && (
                    <AppEmptyState
                        icon={<MapPinOff className="size-5 text-muted-foreground" aria-hidden />}
                        title="locations not found"
                        description="Try changing your search query or resetting the selected filters."
                        onReset={reset}
                    />
                )
            )}
        </div>
    );
}
