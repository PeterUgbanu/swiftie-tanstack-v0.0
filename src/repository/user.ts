import { eq } from "drizzle-orm";
import type { DatabaseOrTransaction } from "#/lib/config";
import { userTable } from "#/schema";


export const userRepository = {
    findById: async function(tx: DatabaseOrTransaction, id: number) {
        const [waitlist] = await tx
            .select({ id: userTable.id })
            .from(userTable)
            .where(eq(userTable.id, id))
            .limit(1);

        return waitlist ?? null;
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