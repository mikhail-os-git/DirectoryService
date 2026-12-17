import ILocation from "@/entities/locations/api/types/location";
import { useNow } from "@/shared/lib/hooks/use-now";
import { LocationCard } from "../location-card/location-card";

export interface LocationsListProps extends React.ComponentProps<"ul"> {
    locations: ILocation[];
    onLocationOpen: (id: string) => void;
}
export default function LocationsList({ locations, onLocationOpen, ...props }: LocationsListProps) {
    const now = useNow();

    return (
        <section aria-label="list of locations">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {locations.map((location) => (
                    <LocationCard
                        onClick={() => onLocationOpen(location.id)}
                        key={location.id}
                        location={location}
                        now={now}
                    />
                ))}
            </ul>
        </section>
    );
}
