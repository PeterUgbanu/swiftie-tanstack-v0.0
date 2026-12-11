
export class AppError extends Error {
    constructor(message: string = "Internal server error", public readonly status: number = 500) {
        super(message);
        this.name = "AppError";
        Error.captureStackTrace?.(this, this.constructor);
    }
    static badRequest(message = "Bad request") {
        return new AppError(message, 400);
    }

    static unauthorized(message = "Unauthorized") {
        return new AppError(message, 401);
    }

    static forbidden(message = "Forbidden") {
        return new AppError(message, 403);
    }

    static notFound(message = "Resource not found") {
        return new AppError(message, 404);
    }

    static conflict(message = "Resource already exists") {
        return new AppError(message, 409);
    }
}

interface DatabaseError {
    code?: string;
    constraint?: string;
    constraint_name?: string;
    message?: string;
}

export function getDatabaseError(error: unknown): DatabaseError | null {
    let current = error;
    while (current instanceof Error) {
        const candidate = current as Error & DatabaseError;
        if (candidate.code && /^\d{5}$/.test(candidate.code)) {
            return candidate;
        }
        current = candidate.cause;
    }
    return null;
}

export function mapDatabaseError(error: unknown): AppError | undefined {
    const dbError = getDatabaseError(error);
    if (!dbError) return undefined;

    switch (dbError.code) {
        case "23505": {
            const constraint = dbError.constraint ?? dbError.constraint_name;
            return AppError.conflict(`${constraint}: resource already exists.`);
        }

        case "23503":
            return AppError.badRequest("The selected resource does not exist.");

        case "23502":
            return AppError.badRequest("Some required information is missing.");

        case "23514":
            return AppError.badRequest("Some provided information is invalid.");

        case "40001":
            return new AppError("The operation could not be completed. Please try again.");

        default:
            return undefined;
    }
}

export function handleServerError(error: unknown): AppError {
    if (error instanceof AppError) return error;

    const databaseError = mapDatabaseError(error);
    if (databaseError) return databaseError;

    console.error("Unexpected server error:", {
        name: error instanceof Error ? error.name : "UnknownError",
    });

    return new AppError();
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
    if (error instanceof Error && error.message) {
        return error.message;
    }

    return fallback;
}
