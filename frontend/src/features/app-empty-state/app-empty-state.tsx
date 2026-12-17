import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";

interface IAppEmptyState {
    title: string;
    description: string;
    icon?: ReactNode;
    onReset?: () => void;
    resetText?: string;
}

export function AppEmptyState({
    title,
    description,
    icon,
    onReset,
    resetText = "Reset",
}: IAppEmptyState) {
    return (
        <section aria-label={title}>
            <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border px-6 py-16 text-center">
                {icon && (
                    <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-card">
                        {icon}
                    </div>
                )}
                <div className="flex flex-col gap-1">
                    <h2 className="text-sm font-medium text-foreground">{title}</h2>
                    <p className="max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
                        {description}
                    </p>
                </div>
                {onReset && (
                    <Button variant="outline" size="sm" onClick={onReset}>
                        {resetText}
                    </Button>
                )}
            </div>
        </section>
    );
}
