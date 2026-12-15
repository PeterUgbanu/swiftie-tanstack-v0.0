import { createFileRoute } from "@tanstack/react-router"
import { auth } from "#/lib/auth"

export const Route = createFileRoute("/api/v0/auth/$")({
    server: {
        handlers: {
            GET: async({ request }) => {
                console.log("METHOD:", request.method);
                console.log("URL:", request.url);
                return await auth.handler(request);
            },
            POST: async({ request }) => {
                console.log("METHOD:", request.method);
                console.log("URL:", request.url);
                return await auth.handler(request);
            },
        },
    },
});
