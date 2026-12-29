import { ListParams } from "@/shared/api/types/list-params";
import { SortBy } from "@/shared/api/types/sorting";
import { DEFAULT_PAGE_SIZE } from "@/shared/config/pagination";
import { QUERY_KEYS } from "@/shared/config/query.keys";
import { useQuery } from "@tanstack/react-query";
import { departmentsApi } from "../api/departments-api";
import { usePagedQuery } from "@/shared/api/hooks/use-paged-query";

export type UseDepartmentsParams = ListParams<SortBy>;

export function useDepartments(params: UseDepartmentsParams) {
    return usePagedQuery({
        params,
        getKey: QUERY_KEYS.departments.list,
        fetchPage: departmentsApi.getDepartments,
    });
}
