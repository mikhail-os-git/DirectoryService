import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Plus } from "lucide-react";
import { EntitiesPageHeader } from "@/shared/components/entities-page-header/entities-page-header";
import { AppDialog } from "@/shared/components/app/app-dialog/app-dialog";
import { useState } from "react";
import { CreateLocationForm } from "../create-location-form/create-location-form";
import { useCreateLocation } from "../../hooks/use-create-location";
import { ICreateLocationRequest } from "../../api/types/create-location/create-location-request";

export function LocationsHeader({ count }: { count: number }) {
    const [open, setOpen] = useState(false);
    const { mutate, isPending } = useCreateLocation();
    const createLocation = (data: ICreateLocationRequest) => {
        mutate(data, {
            onSuccess: () => {
                setOpen(false);
            },
        });
    };
    return (
        <EntitiesPageHeader title="Locations" count={count}>
            <AppDialog
                title="New location"
                description="Enter a name, time zone and address."
                open={open}
                onOpenChange={setOpen}
                trigger={
                    <Button>
                        <Plus aria-hidden />
                        Add Location
                    </Button>
                }
            >
                <CreateLocationForm createLocation={createLocation} isPending={isPending} />
            </AppDialog>
        </EntitiesPageHeader>
    );
}
