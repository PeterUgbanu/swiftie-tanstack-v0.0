import { handleServerError } from "#/lib/error";


async function safeHandler<T>(callback: () => Promise<T>): Promise<T> {
    try {
        return await callback();
    } catch (error) {
        throw handleServerError(error);
    }
}

export function callServerFn<T, R>(handler: (opts: { data: T }) => Promise<R>, data: T) {
    return safeHandler(() => handler({ data }));
}

export * from "./waitlist";
