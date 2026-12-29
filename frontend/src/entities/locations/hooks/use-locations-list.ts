import { SortBy, SortDir } from "@/shared/api/types/sorting";
import { QUERY_KEYS } from "@/shared/config/query.keys";
import { locationsApi } from "../api/locations-api";
import { ListParams } from "@/shared/api/types/list-params";
import { usePagedQuery } from "@/shared/api/hooks/use-paged-query";

export type LocationsSortBy = Exclude<SortBy, "updatedAt"> | "departmentCount";

type UseLocationsParams = ListParams<LocationsSortBy>;

export function useLocationsList(params: UseLocationsParams) {
    return usePagedQuery({
        params,
        getKey: QUERY_KEYS.locations.list,
        fetchPage: locationsApi.getLocations,
    });
}
