import { IEnvelope, IPagedResult } from "@/shared/api";
import IDepartment from "../department";

export type GetAllDepartmentsResponse = IEnvelope<IPagedResult<GetAllDepartmentsItem>>;
export type GetAllDepartmentsItem = Omit<
    IDepartment,
    "identifier" | "parentId" | "depth" | "isActive" | "updatedAt"
>;
