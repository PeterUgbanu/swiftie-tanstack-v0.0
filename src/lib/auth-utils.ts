import { authClient } from "./auth-client";

const authErrorMessages = {
    USER_ALREADY_EXISTS: "An account with this email already exists. Try signing in instead.",
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "This email is already registered. Please use another email.",
    INVALID_EMAIL_OR_PASSWORD: "The email or password you entered is incorrect.",
    INVALID_EMAIL: "Please enter a valid email address.",
    INVALID_PASSWORD: "The password you entered is incorrect.",
    INVALID_TOKEN: "This verification link is invalid or has expired.",
    PASSWORD_TOO_SHORT: "Your password is too short.",
    PASSWORD_TOO_LONG: "Your password is too long.",
    EMAIL_NOT_VERIFIED: "Please verify your email address before signing in.",
    USER_NOT_FOUND: "No account was found with this email address.",
} satisfies Partial<Record<keyof typeof authClient.$ERROR_CODES, string>>;

interface AuthError {
    message?: string;
    code?: string;
    statusText?: string;
}

interface AuthResult<T> {
    data: T | null;
    error: AuthError | null
}

export function getAuthErrorMessage(error: AuthError): string {
    if (error.code && error.code in authErrorMessages) {
        return authErrorMessages[error.code as keyof typeof authErrorMessages];
    }

    return error.message || "Authentication failed. Please try again.";
}

export function unwrapAuthResult<T>(result: AuthResult<T>): T {
    if (result.error) {
        throw new Error(getAuthErrorMessage(result.error));
    }

    if (result.data === null) {
        throw new Error("Something went wrong. Please try again.");
    }

    return result.data;
}
