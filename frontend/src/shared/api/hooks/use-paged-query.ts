import { DEFAULT_PAGE_SIZE } from "@/shared/config/pagination";
import { QueryKey, useQuery } from "@tanstack/react-query";
import { IPagedResult } from "../types/paged-result";
import { IPageSettings } from "../types/page-settings";
import { ListParams } from "../types/list-params";

type PagedRequest<TSortBy extends string> = Omit<ListParams<TSortBy>, "page"> & {
    pageSettings: IPageSettings;
};

interface UsePagedQueryOptions<TSortBy extends string, TItem> {
    params: ListParams<TSortBy>;
    getKey: (request: object) => QueryKey;
    fetchPage: (
        request: PagedRequest<TSortBy>,
        signal: AbortSignal,
    ) => Promise<{ result?: IPagedResult<TItem> | null }>;
}

export function usePagedQuery<TSortBy extends string, TItem>({
    params,
    getKey,
    fetchPage,
}: UsePagedQueryOptions<TSortBy, TItem>) {
    const { page, ...filters } = params;
    const request = {
        ...filters,
        pageSettings: { page, pageSize: DEFAULT_PAGE_SIZE },
    };

    const { data, error, isLoading } = useQuery({
        queryKey: getKey(request),
        queryFn: async ({ signal }) => {
            const response = await fetchPage(request, signal);
            return response.result ?? null;
        },
    });

    const totalCount = data?.totalCount ?? 0;

    return {
        items: data?.items ?? [],
        totalCount,
        totalPages: Math.ceil(totalCount / DEFAULT_PAGE_SIZE),
        error,
        isLoading,
    };
}
