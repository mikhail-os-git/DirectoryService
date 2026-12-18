export interface IPagedResult<T> {
    totalCount: number;
    page: number;
    pageSize: number;
    items: T[];
}
