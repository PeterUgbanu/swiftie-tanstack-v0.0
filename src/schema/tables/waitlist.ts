import * as p from "drizzle-orm/pg-core";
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
    verification_token: p.varchar({ length: 64 }).unique(),
    referrer_code: p.char({ length: 8 }),
    ...timestamps,
});
