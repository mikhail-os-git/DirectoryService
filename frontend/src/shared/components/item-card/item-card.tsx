import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import { ComponentProps } from "react";
type DivProps = ComponentProps<"div">;
interface ItemCardHeadingProps extends ComponentProps<"h3"> {
    text: string;
}
export interface ItemCardProps extends React.ComponentProps<typeof Card> {
    children: React.ReactNode;
}
export function ItemCard({ className, onClick, ...props }: ItemCardProps) {
    const clickable = Boolean(onClick);

    return (
        <Card
            onClick={onClick}
            role={clickable ? "link" : undefined}
            tabIndex={clickable ? 0 : undefined}
            className={cn(
                "gap-4 pb-0 border border-border bg-card ring-0",
                clickable &&
                    "cursor-pointer transition-all outline-none hover:border-border-strong focus-visible:border-border-strong focus-visible:ring-2 focus-visible:ring-ring/50",
                className,
            )}
            {...props}
        />
    );
}

export function ItemCardHeader({ className, ...props }: DivProps) {
    return (
        <div className={cn("flex items-start justify-between gap-3 px-4", className)} {...props} />
    );
}

export function ItemCardContent({ className, ...props }: DivProps) {
    return <div className={cn("px-4", className)} {...props} />;
}

export function ItemCardFooter({ className, children, ...props }: DivProps) {
    return (
        <div className={cn("mt-auto flex flex-col", className)} {...props}>
            <Separator />
            {children}
        </div>
    );
}

export function ItemCardHeading({ text, className, ...props }: ItemCardHeadingProps) {
    return (
        <h3
            className={cn("min-w-0 truncate text-sm font-medium text-foreground", className)}
            {...props}
        >
            {text}
        </h3>
    );
}
