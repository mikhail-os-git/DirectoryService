import ILocation from "@/entities/locations/api/types/location";
// import {
//     formatLocalTime,
//     formatTimezoneOffset,
//     formatDate,
// } from "@/shared/lib/locations/locations";
import { Card } from "@/shared/ui/card";
import { MapPin, Landmark, Globe, Clock } from "lucide-react";
import { CopyAddressButton } from "../copy-address-button/copy-address-button";
import { Separator } from "@/shared/ui/separator";
import { cn, getLocalTime } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";

interface LocationCardProps extends React.ComponentProps<"li"> {
    location: ILocation;
    now: number | null;
    onClick: () => void;
}

export function LocationCard({ location, now, onClick, ...props }: LocationCardProps) {
    // const nowDate = now === null ? null : new Date(now);
    // const localTime = nowDate ? formatLocalTime(location.timezone, nowDate) : null;
    // const offset = nowDate ? formatTimezoneOffset(location.timezone, nowDate) : null;

    return (
        <li {...props}>
            <article aria-label={location.name}>
                <Card
                    onClick={onClick}
                    role="link"
                    tabIndex={0}
                    aria-label={location.name}
                    className={cn(
                        "cursor-pointer gap-4 pb-0 border border-border bg-card ring-0 transition-all outline-none hover:border-border-strong focus-visible:border-border-strong focus-visible:ring-2 focus-visible:ring-ring/50",
                        !location.isActive && "opacity-70 hover:opacity-100",
                    )}
                >
                    <div className="flex items-start justify-between gap-3 px-4">
                        <h3 className="min-w-0 truncate text-sm font-medium text-foreground">
                            {location.name}
                        </h3>
                    </div>

                    <div className="flex items-center gap-2 px-4">
                        <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        <p
                            className="min-w-0 flex-1 truncate text-sm text-foreground/90"
                            title={location.address}
                        >
                            {location.address}
                        </p>
                        <CopyAddressButton address={location.address} />
                    </div>

                    <div className="mt-auto flex flex-col">
                        <Separator />
                        <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-muted-foreground">
                            {/* <span className="flex min-w-0 items-center gap-3">
                                <span className="flex min-w-0 items-center gap-1.5">
                                    <Globe className="size-3.5 shrink-0" aria-hidden />
                                    <span className="font-medium text-foreground">
                                        {location.timezone}
                                    </span>
                                </span>

                                <span className="flex min-w-0 items-center gap-1.5">
                                    <Clock className="size-3.5 shrink-0" aria-hidden />
                                    <span className="font-medium text-foreground">
                                        {location.timezone}
                                    </span>
                                </span>
                          </span> */}
                            <span
                                className="flex min-w-0 items-center gap-1.5"
                                title="department count"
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
                    </div>
                </Card>
            </article>
        </li>
    );
}
