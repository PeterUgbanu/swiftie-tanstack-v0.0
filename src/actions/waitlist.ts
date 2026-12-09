import { createServerFn } from "@tanstack/react-start";
import { z } from "zod/v4";

import { waitlistService } from "#/services/waitlist";

export const getWaitlistLeaderboard = createServerFn({ method: "GET" })
    .validator(z.object({
        page: z.number().min(1).optional().default(1),
        limit: z.number().min(1).max(100).optional().default(20),
    }))
    .handler(async ({ data }) => {
        return waitlistService.getAll(data.page, data.limit);
    });

export const joinWaitlist = createServerFn({ method: "POST" })
    .validator(z.object({
        email: z.email(),
        nickname: z.string().min(1).max(255),
        state: z.string().min(1).max(255),
        country: z.string().min(1).max(255),
        referrer_code: z.string().length(8).optional(),
    }))
    .handler(async ({ data }) => {
        return waitlistService.create(data);
    });
