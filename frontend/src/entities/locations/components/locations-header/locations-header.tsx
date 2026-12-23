import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Plus } from "lucide-react";
import { EntitiesPageHeader } from "@/shared/components/entities-page-header/entities-page-header";

export function LocationsHeader({ count }: { count: number }) {
    return (
        <EntitiesPageHeader title="Locations" count={count}>
            <Button>
                <Plus aria-hidden />
                Add Location
            </Button>
        </EntitiesPageHeader>
    );
}
