import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { auth } from "#/lib/auth";
import { AppError } from "#/lib/error";

export const getSession = createServerFn({ method: "GET" }).handler(async() => {
    return await auth.api.getSession({ headers: getRequestHeaders() });
});

export const ensureSession = createServerFn({ method: "GET" }).handler(async () => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() });
    if (!session) throw AppError.unauthorized("Please sign in to continue.");
    return session;
});
