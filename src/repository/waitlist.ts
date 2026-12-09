import { sql, eq, desc, count } from "drizzle-orm";
import { db } from "#/lib/config";
import { waitlistTable } from "#/schema";


export type WaitlistTx = Parameters<Parameters<typeof db.transaction>[0]>[0];

export const waitlistRepository = {
    findByEmail: async function(tx: WaitlistTx, email: string) {
        const [waitlist] = await tx
            .select({ id: waitlistTable.id })
            .from(waitlistTable)
            .where(eq(waitlistTable.email, email))
            .limit(1);

        return waitlist ?? null;
    },

    findByReferralCode: async function(tx: WaitlistTx, code: string) {
        const [waitlist] = await tx
            .select({ id: waitlistTable.id })
            .from(waitlistTable)
            .where(eq(waitlistTable.referral_code, code))
            .limit(1);

        return waitlist ?? null;
    },

    create: async function(tx: WaitlistTx, data: typeof waitlistTable.$inferInsert) {
        const [waitlist] = await tx
            .insert(waitlistTable)
            .values(data)
            .returning();

        return waitlist;
    },

    findAll: async function(tx: WaitlistTx, {limit, offset}: {limit: number, offset: number}) {
        return tx
            .select({
                id: waitlistTable.id,
                nickname: waitlistTable.nickname,
                email: waitlistTable.email,
                referral_count: waitlistTable.referral_count,
                referral_code: waitlistTable.referral_code,
                country: waitlistTable.country,
                state: waitlistTable.state,
            })
            .from(waitlistTable)
            .orderBy(desc(waitlistTable.referral_count))
            .limit(limit)
            .offset(offset);
    },

    countAll: async function(tx: WaitlistTx, ) {
        const [result] = await tx
            .select({ total: count() })
            .from(waitlistTable);

        return result.total;
    },

    incrementReferralCount:  async function(tx: WaitlistTx, id: number) {
        return await tx
            .update(waitlistTable)
            .set({referral_count: sql`${waitlistTable.referral_count} + 1`})
            .where(eq(waitlistTable.id, id));
    }
};
