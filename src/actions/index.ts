export * from "./waitlist";

export function callServerFn<T, R>(handler: (opts: { data: T }) => Promise<R>, data: T) {
    return handler({ data });
}
