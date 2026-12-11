import { createFileRoute } from "@tanstack/react-router";
import { errorStack, successResponse } from "#/lib/api-response";
import { waitlistService } from "#/services";


export const Route = createFileRoute("/api/v0/waitlist/$token")({
    server: {
        handlers: {
            GET: async ({ params }) => {
                try {
                    await waitlistService.verify({token: params.token});
                    return successResponse({ status: 200, message: "Verified" });
                } catch (error) {
                    return errorStack(error);
                }
            }
        },
    },
});
