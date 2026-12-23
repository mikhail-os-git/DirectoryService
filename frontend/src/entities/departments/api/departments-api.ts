import { apiClient } from "@/shared/api";
import GetAllDepartmentsRequest from "./types/get-all-departments/get-all-departments-request";
import { GetAllDepartmentsResponse } from "./types/get-all-departments/get-all-departments-response";
import { ROUTES } from "@/shared/config/routes";

export const departmentsApi = {
    getDepartments: async (
        request: GetAllDepartmentsRequest,
        signal?: AbortSignal,
    ): Promise<GetAllDepartmentsResponse> => {
        const response = await apiClient.get<GetAllDepartmentsResponse>(
            `${ROUTES.departments}/all`,
            {
                params: request,
                signal,
            },
        );

        return response.data;
    },
};
