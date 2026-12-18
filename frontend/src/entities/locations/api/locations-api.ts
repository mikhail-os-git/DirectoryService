import { apiClient, IEnvelope, IError, IPagedResult } from "@/shared/api";
import ILocation from "./types/location";
import { IGetLocationsRequest } from "./types/requests/get-locations-request";
import { ROUTES } from "@/shared/config/routes";

export const locationsApi = {
    getLocations: async (
        request: IGetLocationsRequest,
        signal?: AbortSignal,
    ): Promise<IEnvelope<IPagedResult<ILocation>>> => {
        const response = await apiClient.get<IEnvelope<IPagedResult<ILocation>>>(ROUTES.locations, {
            params: request,
            signal,
        });

        return response.data;
    },
};
