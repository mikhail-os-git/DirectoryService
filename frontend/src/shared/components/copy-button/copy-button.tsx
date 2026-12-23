import { cn } from "@/shared/lib/utils";
import { Check, Copy } from "lucide-react";
import { useState, useRef, useEffect, ComponentProps } from "react";

export interface CopyButtonProps extends Omit<
    ComponentProps<"button">,
    "onClick" | "onKeyDown" | "children"
> {
    textToCopy: string;
}

export function CopyButton({ textToCopy, className, ...props }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        },
        [],
    );

    async function handleCopy(event: React.MouseEvent<HTMLButtonElement>) {
        event.stopPropagation();
        try {
            await navigator.clipboard.writeText(textToCopy);
        } catch {
            return;
        }
        setCopied(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), 1600);
    }

    return (
        <button
            type="button"
            onClick={handleCopy}
            onKeyDown={(event) => event.stopPropagation()}
            aria-label={copied ? "coped" : "copy"}
            className={cn(
                "inline-flex h-6 shrink-0 items-center gap-1 rounded-md px-1.5 text-xs text-muted-foreground transition-colors outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                copied && "text-success hover:text-success",
                className,
            )}
            {...props}
        >
            {copied ? (
                <Check className="size-3.5" aria-hidden />
            ) : (
                <Copy className="size-3.5" aria-hidden />
            )}
            <span aria-live="polite" className={cn(!copied && "sr-only")}>
                {copied ? "coped" : ""}
            </span>
        </button>
    );
}
