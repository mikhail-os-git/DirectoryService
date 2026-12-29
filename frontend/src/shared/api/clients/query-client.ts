import { QueryClient, UseQueryOptions } from "@tanstack/react-query";
import axios from "axios";
import { ApiError } from "../errors/api-error";

export function isRetryableError(error: unknown): boolean {
    if (!(error instanceof ApiError)) return true;

    const { status } = error;
    if (status === null) return true;
    if (status >= 500) return true;
    if (status === 408 || status === 429) return true;

    return false;
}

export function createQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30 * 1000,
                retry: (failureCount, error) => {
                    if (axios.isCancel(error)) return false;
                    if (!isRetryableError(error)) return false;
                    return failureCount < 3;
                },
            },
        },
    });
}
