// shared/ui/page-header.tsx
import type { ReactNode } from "react";
import { Badge } from "@/shared/ui/badge";

interface EntitiesPageHeaderProps {
    title: string;
    count?: number;
    children?: ReactNode; // кнопки справа
}

export function EntitiesPageHeader({ title, count, children }: EntitiesPageHeaderProps) {
    return (
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
                {count !== undefined && (
                    <Badge variant="secondary" className="tabular-nums">
                        <span className="sr-only">Found: </span>
                        {count}
                    </Badge>
                )}
            </div>
            {children}
        </section>
    );
}
