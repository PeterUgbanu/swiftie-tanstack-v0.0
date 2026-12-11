import { createFileRoute } from "@tanstack/react-router";

import { waitlistService } from "#/services";
import type { InsertWaitlist } from "#/schema";
import { errorStack, successResponse } from "#/lib/api-response";

export const Route = createFileRoute("/api/v0/waitlist")({
    server: {
        handlers: {
            GET: async ({ request }) => {
                const url = new URL(request.url);
                const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
                const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 20));
                try {
                    const result = await waitlistService.getAll(page, limit);
                    return successResponse({ status: 200, message: "Success", data: result})
                } catch (error) {
                    return errorStack(error);
                }
            },

            POST: async ({ request }) => {
                const body = await request.json();
                try {
                    const waitlist = await waitlistService.create(body as InsertWaitlist);
                    return successResponse({status: 201, message: "Joined waitlist", data: waitlist})
                } catch (error) {
                    return errorStack(error);
                }
            }
        },
    },
});

