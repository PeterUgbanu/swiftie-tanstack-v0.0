import { AppError } from "./error";

interface ResponseOptions {
    status: number,
    message?: string,
}

interface SuccessOptions<T> extends ResponseOptions { data?: T; }
interface ErrorOptions<T> extends ResponseOptions { error?: T; }

export function successResponse<T>({ status, message, data }: SuccessOptions<T>) {
    return Response.json({ success: true, message, data }, { status });
}

export function errorResponse<T>({ status, message, error }: ErrorOptions<T>) {
    return Response.json({ success: false, message, error, }, { status });
}

export function errorStack(error: unknown) {
    if (error instanceof AppError) {
        return errorResponse({ status: error.status, message: error.message})
    }
    return errorResponse({ status: 500, message: "Internal server error" })
}
