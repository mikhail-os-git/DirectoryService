"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { createQueryClient } from "@/shared/api/clients/query-client";

export function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState<QueryClient>(() => createQueryClient());

    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
