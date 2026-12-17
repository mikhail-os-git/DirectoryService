import { IError } from "../types/error";

export class ApiError extends Error {
    constructor(
        public status: number | null,
        public errors: IError[],
    ) {
        super(errors.map((e) => e.message).join("; ") || "Unknown error");
    }
}
