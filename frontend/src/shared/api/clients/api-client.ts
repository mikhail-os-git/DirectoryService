import axios from "axios";
import { ApiError } from "../errors/api-error";
import { ServerFailureType } from "../types/error";
import { env } from "@/shared/config/env";
import qs from "qs";

export const apiClient = axios.create({
    baseURL: env.apiUrl,
    headers: { "Content-Type": "application/json" },
    paramsSerializer: (params) => qs.stringify(params, { allowDots: true }),
});
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (axios.isCancel(error)) return Promise.reject(error);

        if (!error.response) {
            return Promise.reject({
                code: "network.error",
                message: "Server unavailable",
                type: "network",
            });
        }

        const { status, data } = error.response;

        if (data?.errors?.length) {
            return Promise.reject(new ApiError(status, data.errors));
        }

        return Promise.reject(
            new ApiError(status, [
                {
                    code: `http.${status}`,
                    message: `Request failed with status ${status}`,
                    type: statusToFailureType(status),
                },
            ]),
        );
    },
);

function statusToFailureType(status: number): ServerFailureType {
    switch (status) {
        case 400:
            return "validation";
        case 401:
            return "authentication";
        case 403:
            return "authorization";
        case 404:
            return "not_found";
        case 409:
            return "conflict";
        default:
            return "error";
    }
}
