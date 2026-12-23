"use client";
import { departmentsApi } from "@/entities/departments/api/departments-api";
import { DepartmentsHeader } from "@/entities/departments/components/departments-header/departments-header";
import { DepartmentsList } from "@/entities/departments/components/departments-list/departments-list";
import { SortBy, SortDir } from "@/shared/api/types/sorting";
import { AppEmptyState } from "@/shared/components/app/app-empty-state/app-empty-state";
import { AppErrorState } from "@/shared/components/app/app-error-state/app-error-state";
import AppLoader from "@/shared/components/app/app-loader/app-loader";
import AppPagination from "@/shared/components/app/app-pagination/app-pagination";
import { SearchForm } from "@/shared/components/search-form/search-form";
import { DEFAULT_PAGE_SIZE } from "@/shared/config/pagination";
import { QUERY_KEYS } from "@/shared/config/query.keys";
import { ROUTES } from "@/shared/config/routes";
import { useQuery } from "@tanstack/react-query";
import { EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DepartmentsDirectory() {
    const router = useRouter();

    const [formKey, setFormKey] = useState(0);
    // const [filter, setFilter] = useState("");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<SortBy>("name");
    const [sortDir, setSortDir] = useState<SortDir>("asc");
    const [page, setPage] = useState(1);

    const { data, error, isLoading, isFetching } = useQuery({
        queryKey: QUERY_KEYS.departments.list({ search, sortBy, sortDir, page }),
        queryFn: async ({ signal }) => {
            const response = await departmentsApi.getDepartments(
                { search, sortBy, sortDir, pageSettings: { page, pageSize: DEFAULT_PAGE_SIZE } },
                signal,
            );
            return response?.result;
        },
    });

    const items = data?.items ?? [];
    const totalCount = data?.totalCount ?? 0;
    const totalPages = Math.ceil(totalCount / DEFAULT_PAGE_SIZE);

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
                <DepartmentsHeader count={totalCount} />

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
                            setPage(1);
                        }}
                    />
                </div>

                {isLoading ? (
                    <AppLoader className="mx-auto" />
                ) : error ? (
                    <AppErrorState
                        title="Failed to load departments"
                        message={error.message}
                        isRetrying={isFetching}
                        onReset={reset}
                    />
                ) : items.length > 0 ? (
                    <DepartmentsList
                        departments={items}
                        onDepartmentOpen={(id) => router.push(ROUTES.department(id))}
                    />
                ) : (
                    <AppEmptyState
                        icon={<EyeOff className="size-5 text-muted-foreground" aria-hidden />}
                        title="departments not found"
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
