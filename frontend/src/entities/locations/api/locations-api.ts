import { apiClient, IEnvelope, IError, IPagedResult } from "@/shared/api";
import ILocation from "./types/location";
import { IGetLocationsRequest } from "./types/get-locations/get-locations-request";
import { ROUTES } from "@/shared/config/routes";
import { GetLocationsResponse } from "./types/get-locations/get-locations-response";

export const locationsApi = {
    getLocations: async (
        request: IGetLocationsRequest,
        signal?: AbortSignal,
    ): Promise<GetLocationsResponse> => {
        const response = await apiClient.get<GetLocationsResponse>(ROUTES.locations, {
            params: request,
            signal,
        });

        return response.data;
    },
};
