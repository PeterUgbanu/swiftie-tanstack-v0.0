import { createFileRoute } from "@tanstack/react-router";

import { AppError } from "#/lib/error";
import { waitlistService } from "#/services";
import type { InsertWaitlist } from "#/schema";

export const Route = createFileRoute("/api/v0/waitlist")({
    server: {
        handlers: {
            GET: async ({ request }) => {
                const url = new URL(request.url);
                const page = parseInt(url.searchParams.get("page") ?? "1", 10);
                const limit = parseInt(url.searchParams.get("limit") ?? "20", 10);

                try {
                    const result = await waitlistService.getAll(page, limit);
                    return Response.json(result);
                } catch (error) {
                    if (error instanceof AppError) {
                        return Response.json({ error: error.message }, { status: error.statusCode });
                    }
                    return Response.json({ error: "Internal server error" }, { status: 500 });
                }
            },

            POST: async ({ request }) => {
                const body = await request.json();
                const { email, nickname, state, country, referrer_code } = body as InsertWaitlist;

                try {
                    const waitlist = await waitlistService.create({ email, nickname, state, country, referrer_code });
                    return Response.json(waitlist, { status: 201 });
                } catch (error) {
                    if (error instanceof AppError) {
                        return Response.json({ error: error.message }, { status: error.statusCode });
                    }
                    return Response.json({ error: "Internal server error" }, { status: 500 });
                }
            }
        },
    },
});

