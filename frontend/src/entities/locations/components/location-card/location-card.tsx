import { MapPin, Landmark, Globe, Clock } from "lucide-react";
import { CopyButton } from "../../../../shared/components/copy-button/copy-button";
import { Badge } from "@/shared/ui/badge";
import { GetLocationsItem } from "../../api/types/get-locations/get-locations-response";
import {
    ItemCard,
    ItemCardContent,
    ItemCardFooter,
    ItemCardHeader,
    ItemCardHeading,
} from "@/shared/components/item-card/item-card";

interface LocationCardProps extends React.ComponentProps<"li"> {
    location: GetLocationsItem;
    now?: number | null;
    onClick: () => void;
}

export function LocationCard({ location, onClick, ...props }: LocationCardProps) {
    return (
        <li {...props}>
            <article aria-label={location.name}>
                <ItemCard onClick={onClick} tabIndex={0} aria-label={location.name}>
                    <ItemCardHeader>
                        <ItemCardHeading text={location.name} />
                    </ItemCardHeader>

                    <ItemCardContent className="flex gap-3 items-center">
                        <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        <p
                            className="min-w-0 flex-1 truncate text-sm text-foreground/90"
                            title={location.address}
                        >
                            {location.address}
                        </p>
                        <CopyButton textToCopy={location.address} />
                    </ItemCardContent>

                    <ItemCardFooter>
                        <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-muted-foreground">
                            <span
                                className="flex min-w-0 items-center gap-1.5"
                                title="departments count"
                            >
                                <Landmark className="size-3.5 shrink-0" aria-hidden />
                                <Badge
                                    variant="outline"
                                    className="tabular-nums"
                                    aria-label={`Departments: ${location.departmentCount}`}
                                >
                                    {location.departmentCount}
                                </Badge>
                                <span>departments</span>
                            </span>
                        </div>
                    </ItemCardFooter>
                </ItemCard>
            </article>
        </li>
    );
}
