import { IError } from "./error";

export interface IEnvelope<T> {
    result: T | null;
    errors: IError[] | null;
    timeGenerated: Date;
    isError: boolean;
}
