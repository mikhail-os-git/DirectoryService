import { useNow } from "@/shared/lib/hooks/use-now";
import { GetAllDepartmentsItem } from "../../api/types/get-all-departments/get-all-departments-response";
import DepartmentCard from "../depatment-card/department-card";
import ItemsList from "@/shared/components/items-list/items-list";

export interface DepartmentsListProps extends React.ComponentProps<"ul"> {
    departments: GetAllDepartmentsItem[];
    onDepartmentOpen: (id: string) => void;
}

export function DepartmentsList({ departments, onDepartmentOpen, ...props }: DepartmentsListProps) {
    return (
        <section aria-label="list of departments">
            <ItemsList {...props}>
                {departments.map((department) => (
                    <DepartmentCard
                        onClick={() => onDepartmentOpen(department.id)}
                        key={department.id}
                        department={department}
                    />
                ))}
            </ItemsList>
        </section>
    );
}
