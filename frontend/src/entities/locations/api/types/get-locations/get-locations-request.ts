import { IPageSettings } from "@/shared/api";

export interface IGetLocationsRequest {
    search?: string;
    sortBy?: string;
    sortDir?: string;
    departmentCount?: number;
    pageSettings: IPageSettings;
}
