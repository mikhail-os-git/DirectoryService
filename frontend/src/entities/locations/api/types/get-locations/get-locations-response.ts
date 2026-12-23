import { IEnvelope, IPagedResult } from "@/shared/api";
import ILocation from "../location";

export type GetLocationsResponse = IEnvelope<IPagedResult<GetLocationsItem>>;
export type GetLocationsItem = Omit<ILocation, "timezone" | "isActive" | "updatedAt"> & {
    departmentCount: number;
};
