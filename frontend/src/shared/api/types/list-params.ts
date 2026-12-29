import { SortDir } from "./sorting";

export interface ListParams<TSortBy extends string> {
    search: string;
    sortBy: TSortBy;
    sortDir: SortDir;
    page: number;
}
