import { Button } from "@/shared/ui/button";
import { RotateCw, TriangleAlert } from "lucide-react";

interface IAppErrorStateProps {
    title: string;
    defaultMessage?: string;
    message?: string;
    onRetry: () => void;
    isRetrying?: boolean;
}

export function AppErrorState({
    title,
    defaultMessage = "The server did not respond. Please check your connection and the form again.",
    message,
    onRetry,
    isRetrying = false,
}: IAppErrorStateProps) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 rounded-xl border border-destructive/30 bg-destructive/5 px-6 py-16 text-center"
        >
            <div className="flex size-10 items-center justify-center rounded-lg border border-destructive/30 bg-card">
                <TriangleAlert className="size-5 text-destructive" aria-hidden />
            </div>
            <div className="flex flex-col gap-1">
                <h2 className="text-sm font-medium text-foreground">{title}</h2>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
                    {message ?? defaultMessage}
                </p>
            </div>
            <Button variant="outline" size="sm" onClick={onRetry} disabled={isRetrying}>
                <RotateCw className={isRetrying ? "animate-spin" : undefined} aria-hidden />
                {isRetrying ? "Retrying…" : "Retry"}
            </Button>
        </div>
    );
}
