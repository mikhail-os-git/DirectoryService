"use client";

import { useCallback, useState } from "react";

export function useLoading() {
    const [isLoading, setIsLoading] = useState(false);

    const run = useCallback(async <T>(fn: () => Promise<T>) => {
        setIsLoading(true);
        try {
            return await fn();
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { isLoading, run };
}
