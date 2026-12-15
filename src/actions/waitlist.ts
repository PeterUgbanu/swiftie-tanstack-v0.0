import { createServerFn } from "@tanstack/react-start";
import { z } from "zod/v4";

import { waitlistService } from "#/services/waitlist";
import { insertWaitlistSchema } from "#/schema/validators";
import { safeHandler } from "#/lib/error";


export const getWaitlistLeaderboard = createServerFn({ method: "GET" })
    .validator(z.object({
        page: z.number().min(1).optional().default(1),
        limit: z.number().min(1).max(100).optional().default(20),
    }))
    .handler(async ({ data }) => safeHandler(() => waitlistService.getAll(data.page, data.limit)));

export const joinWaitlist = createServerFn({ method: "POST" })
    .validator(insertWaitlistSchema)
    .handler(async({ data }) =>  safeHandler(() => waitlistService.create(data)));
