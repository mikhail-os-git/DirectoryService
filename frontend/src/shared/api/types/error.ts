export interface IError {
    code: string;
    message: string;
    entityId?: string;
    type: TFailureType;
    invalidField?: string;
}

export type ServerFailureType =
    "validation" | "not_found" | "conflict" | "authentication" | "authorization" | "error";

export type ClientFailureType = "network";

export type TFailureType = ServerFailureType | ClientFailureType;
