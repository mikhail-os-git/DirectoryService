import { cn } from "@/shared/lib/utils";
import { ReactNode } from "react";

export interface ItemsListProps extends React.ComponentProps<"ul"> {
    children: ReactNode;
}
export default function ItemsList({ children, className, ...props }: ItemsListProps) {
    return (
        <ul
            className={cn("grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3", className)}
            {...props}
        >
            {children}
        </ul>
    );
}
