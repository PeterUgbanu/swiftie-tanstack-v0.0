
export class AppError extends Error {
    constructor( message: string, public readonly statusCode: number = 500) {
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

export function isUniqueViolation(error: unknown): boolean {
    return getDatabaseError(error)?.code === "23505";
}
