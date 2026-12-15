import { eq } from "drizzle-orm";
import type { DatabaseOrTransaction } from "#/lib/config";


export const userRepository = {
    findByEmail: async function(tx: DatabaseOrTransaction, email: string) {
        const [user] = await tx
            .select()
            .from(userTable)
            .where(eq(userTable.email, email))
            .limit(1);

        return user ?? null;
    },

    findById: async function(tx: DatabaseOrTransaction, id: number) {
        const [waitlist] = await tx
            .select({ id: userTable.id })
            .from(userTable)
            .where(eq(userTable.id, id))
            .limit(1);

        return waitlist ?? null;
    },

    create: async function(tx: DatabaseOrTransaction, data: typeof userTable.$inferInsert) {
        const [result] = await tx
            .insert(userTable)
            .values(data)
            .returning();

        return result;
    },

    findAndUpdateById: async function(
        tx: DatabaseOrTransaction, 
        id: number, 
        data: Partial<typeof userTable.$inferInsert>
    ) {
        const [waitlist] = await tx
            .update(userTable)
            .set(data)
            .where(eq(userTable.id, id))
            .returning();

        return waitlist ?? null;
    },
}