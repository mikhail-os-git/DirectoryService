import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { RotateCw, TriangleAlert } from "lucide-react";

interface AppErrorStateProps {
    title: string;
    message?: string;
    onRetry?: () => void;
    onReset?: () => void;
    isRetrying?: boolean;
    className?: string;
}

export function AppErrorState({
    title,
    message = "The server did not respond. Please check your connection and try again.",
    onRetry,
    onReset,
    isRetrying = false,
    className,
}: AppErrorStateProps) {
    return (
        <div
            role="alert"
            className={cn(
                "flex flex-col items-center justify-center gap-5 rounded-xl border bg-card px-6 py-16 text-center",
                className,
            )}
        >
            <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10">
                <TriangleAlert className="size-6 text-destructive" aria-hidden />
            </div>

            <div className="flex flex-col gap-1.5">
                <h2 className="text-base font-semibold text-foreground">{title}</h2>
                <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
                    {message}
                </p>
            </div>

            {(onRetry || onReset) && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {onRetry && (
                        <Button size="sm" onClick={onRetry} disabled={isRetrying}>
                            <RotateCw className={cn(isRetrying && "animate-spin")} aria-hidden />
                            {isRetrying ? "Retrying…" : "Retry"}
                        </Button>
                    )}
                    {onReset && (
                        <Button variant="ghost" size="sm" onClick={onReset} disabled={isRetrying}>
                            Reset filters
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}
