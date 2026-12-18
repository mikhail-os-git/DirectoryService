import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Plus } from "lucide-react";

export function LocationsHeader({ count }: { count: number }) {
    return (
        <article className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-shadow-slate-50">
                    Locations
                </h1>
                <Badge variant="secondary" className="tabular-nums" aria-label={`Found: ${count}`}>
                    {count}
                </Badge>
            </div>
            <Button>
                <Plus aria-hidden />
                Add Location
            </Button>
        </article>
    );
}
