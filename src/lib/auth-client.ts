import { useRouter } from "@tanstack/react-router";
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "./auth"


export const authClient = createAuthClient({
    basePath: "/api/v0/auth",
    baseURL: process.env.BETTER_AUTH_URL!,
    plugins: [
        inferAdditionalFields<typeof auth>(),
    ],
});

export function useLogOut() {
    const router = useRouter();
    return async () => {
        await authClient.signOut();
        await router.invalidate();
        await router.navigate({ to: "/login" });
    };
}
