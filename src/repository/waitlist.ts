import { sql, eq, desc, count, asc } from "drizzle-orm";
import type { DatabaseOrTransaction } from "#/lib/config";
import { waitlistTable } from "#/schema";


export const waitlistRepository = {
    findByEmail: async function(tx: DatabaseOrTransaction, email: string) {
        const [waitlist] = await tx
            .select({ id: waitlistTable.id })
            .from(waitlistTable)
            .where(eq(waitlistTable.email, email))
            .limit(1);

        return waitlist ?? null;
    },

    findById: async function(tx: DatabaseOrTransaction, id: number) {
        const [waitlist] = await tx
            .select({ id: waitlistTable.id })
            .from(waitlistTable)
            .where(eq(waitlistTable.id, id))
            .limit(1);

        return waitlist ?? null;
    },

    findAndUpdateById: async function(
        tx: DatabaseOrTransaction, 
        id: number, 
        data: Partial<typeof waitlistTable.$inferInsert>
    ) {
        const [waitlist] = await tx
            .update(waitlistTable)
            .set(data)
            .where(eq(waitlistTable.id, id))
            .returning();

        return waitlist ?? null;
    },

    findByReferralCode: async function(tx: DatabaseOrTransaction, code: string) {
        const [waitlist] = await tx
            .select({ id: waitlistTable.id })
            .from(waitlistTable)
            .where(eq(waitlistTable.referral_code, code))
            .limit(1);

        return waitlist ?? null;
    },

    create: async function(tx: DatabaseOrTransaction, data: typeof waitlistTable.$inferInsert) {
        const [waitlist] = await tx
            .insert(waitlistTable)
            .values(data)
            .returning();

        return waitlist;
    },

    findAll: async function(tx: DatabaseOrTransaction, {limit, offset}: {limit: number, offset: number}) {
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
            .orderBy(desc(waitlistTable.referral_count), asc(waitlistTable.id))
            .limit(limit)
            .offset(offset);
    },

    countAll: async function(tx: DatabaseOrTransaction) {
        const [result] = await tx
            .select({ total: count() })
            .from(waitlistTable);

        return result.total;
    },

    incrementReferralCount:  async function(tx: DatabaseOrTransaction, id: number) {
        return await tx
            .update(waitlistTable)
            .set({referral_count: sql`${waitlistTable.referral_count} + 1`})
            .where(eq(waitlistTable.id, id));
    }
};
