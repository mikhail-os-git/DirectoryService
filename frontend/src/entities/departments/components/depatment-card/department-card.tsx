"use client";
import {
    ItemCard,
    ItemCardContent,
    ItemCardFooter,
    ItemCardHeader,
    ItemCardHeading,
} from "@/shared/components/item-card/item-card";
import { GetAllDepartmentsItem } from "../../api/types/get-all-departments/get-all-departments-response";
import { CalendarPlus2, GraphPath } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { CopyButton } from "@/shared/components/copy-button/copy-button";
import { formatDate } from "@/shared/lib/utils";

interface DepartmentCardProps extends React.ComponentProps<"li"> {
    department: GetAllDepartmentsItem;
    now?: number | null;
    onClick: () => void;
}

export default function DepartmentCard({ department, onClick, ...props }: DepartmentCardProps) {
    return (
        <li {...props}>
            <article aria-label={department.name}>
                <ItemCard onClick={onClick}>
                    <ItemCardHeader>
                        <ItemCardHeading text={department.name} />
                    </ItemCardHeader>
                    <ItemCardContent className="flex gap-3 items-center">
                        <GraphPath className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        <Badge
                            variant="outline"
                            className="min-w-0 shrink justify-start"
                            title={department.path}
                        >
                            <span className="truncate">{department.path}</span>
                        </Badge>
                        <CopyButton textToCopy={department.path} className="shrink-0" />
                    </ItemCardContent>
                    <ItemCardFooter>
                        <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-muted-foreground">
                            <span className="flex min-w-0 items-center gap-1.5" title="created at">
                                <CalendarPlus2 className="size-3.5 shrink-0" aria-hidden />
                                <span>{formatDate(department.createdAt)}</span>
                            </span>
                        </div>
                    </ItemCardFooter>
                </ItemCard>
            </article>
        </li>
    );
}
