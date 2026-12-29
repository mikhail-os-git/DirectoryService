import { useAppMutate } from "@/shared/api/hooks/use-app-mutate";
import { locationsApi } from "../api/locations-api";
import { ICreateLocationRequest } from "../api/types/create-location/create-location-request";
import { ICreateLocationResponse } from "../api/types/create-location/create-location-response";
import { QUERY_KEYS } from "@/shared/config/query.keys";

export function useCreateLocation() {
    return useAppMutate<ICreateLocationRequest, ICreateLocationResponse>({
        mutationFn: locationsApi.createLocation,
        queryKey: QUERY_KEYS.locations.all,
        successMessage: "location successfully created",
        errorMessage: "fail to create location",
    });
}
