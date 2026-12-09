import * as p from "drizzle-orm/pg-core";
import { z } from "zod/v4";
import { timestamps, baseColumns } from "./helper";

export const waitlistTable = p.pgTable("waitlist", {
    ...baseColumns,
    email: p.varchar({ length: 255 }).notNull().unique(),
    nickname: p.varchar({ length: 255 }).notNull(),
    state: p.varchar({ length: 255 }).notNull(),
    country: p.varchar({ length: 255 }).notNull(),
    referral_code: p.char({ length: 8 }).unique(),
    referral_count: p.integer().notNull().default(0),
    is_verified: p.boolean().default(false),
    verification_token: p.varchar({ length: 64 }),
    verification_expires_at: p.timestamp({ withTimezone: true }),
    ...timestamps,
});

export const insertWaitlistSchema = z.object({
    email: z.string().email().toLowerCase(),
    nickname: z.string().min(1).max(255),
    state: z.string().min(1).max(255),
    country: z.string().min(1).max(255),
    referrer_code: z.string().length(8).optional(),
});

export type InsertWaitlist = z.infer<typeof insertWaitlistSchema>;
