import * as p from "drizzle-orm/pg-core";
import { z } from "zod/v4";
import { timestamps, baseColumns } from './helper.ts';

const purposeList = [ "email-verification", "password-reset", ] as const;
export const tokenPurpose = p.pgEnum("tk_purpose", purposeList);

const referenceTableList = [ "user", "waitlist", ] as const;
export const tokenReferenceTable = p.pgEnum("tk_reference_table", referenceTableList);

export const tokenTable = p.pgTable("token", {
    ...baseColumns,
    token: p.varchar({ length: 64 }).notNull().unique(),
    expires_at: p.timestamp({ withTimezone: true, mode: 'date' }).notNull(),
    purpose: tokenPurpose().notNull(),
    referenceTable: tokenReferenceTable().notNull(),
    referenceId: p.integer().notNull(),
    ...timestamps
});

export const createTokenSchema = z.object({
    purpose: z.enum(purposeList),
    referenceTable: z.enum(referenceTableList),
    referenceId: z.number()
})

export type Token = typeof tokenTable.$inferSelect;
export type CreateToken = z.infer<typeof createTokenSchema>;

export type TokenPurpose = Token["purpose"];
export type TokenReferenceTable = Token["referenceTable"];
