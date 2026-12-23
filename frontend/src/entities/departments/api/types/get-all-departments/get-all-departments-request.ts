import { IPageSettings } from "@/shared/api";

export default interface GetAllDepartmentsRequest {
    pageSettings: IPageSettings;
    search?: string;
    sortBy: string;
    sortDir: string;
}
