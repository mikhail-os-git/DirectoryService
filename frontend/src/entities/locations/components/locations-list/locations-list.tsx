import ILocation from "@/entities/locations/api/types/location";
import { useNow } from "@/shared/lib/hooks/use-now";
import { LocationCard } from "../location-card/location-card";
import { GetLocationsItem } from "../../api/types/get-locations/get-locations-response";
import ItemsList from "@/shared/components/items-list/items-list";

export interface LocationsListProps extends React.ComponentProps<"ul"> {
    locations: GetLocationsItem[];
    onLocationOpen: (id: string) => void;
}
export default function LocationsList({ locations, onLocationOpen, ...props }: LocationsListProps) {
    return (
        <section aria-label="list of locations">
            <ItemsList {...props}>
                {locations.map((location) => (
                    <LocationCard
                        onClick={() => onLocationOpen(location.id)}
                        key={location.id}
                        location={location}
                    />
                ))}
            </ItemsList>
        </section>
    );
}
