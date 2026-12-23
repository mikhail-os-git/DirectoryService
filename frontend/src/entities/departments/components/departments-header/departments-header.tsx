import { EntitiesPageHeader } from "@/shared/components/entities-page-header/entities-page-header";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";

export function DepartmentsHeader({ count }: { count: number }) {
    return (
        <EntitiesPageHeader title="Departments" count={count}>
            <Button>
                <Plus aria-hidden />
                Add Department
            </Button>
        </EntitiesPageHeader>
    );
}
