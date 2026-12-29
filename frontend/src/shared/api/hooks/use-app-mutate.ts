import { QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface IUseAppMutateParams<TRequest, TResponse> {
    mutationFn: (request: TRequest, signal?: AbortSignal) => Promise<TResponse>;
    queryKey: QueryKey;
    successMessage?: string;
    errorMessage?: string;
}

export function useAppMutate<TRequest, TResponse>({
    mutationFn,
    queryKey,
    successMessage,
    errorMessage,
}: IUseAppMutateParams<TRequest, TResponse>) {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (request: TRequest) => mutationFn(request),
        onSuccess: (_data, _request, { toastId }) => {
            toast.success(successMessage ?? "done", { id: toastId });
            return client.invalidateQueries({ queryKey });
        },
        onError: (error, _request, result) =>
            toast.error(errorMessage ?? `error: ${error.message}`, { id: result?.toastId }),
        onMutate: () => ({ toastId: toast.loading("loading…") }),
    });
}
