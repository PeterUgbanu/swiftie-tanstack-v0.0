import { and, eq, isNull } from "drizzle-orm";
import type { DatabaseOrTransaction } from "#/lib/config";
import { user } from "#/schema";

export const userRepository = {
    findById: async function(tx: DatabaseOrTransaction, id: string) {
        const [result] = await tx
            .select()
            .from(user)
            .where(eq(user.id, id))
            .limit(1);

        return result ?? null;
    },

    findAndUpdateById: async function(tx: DatabaseOrTransaction, id: string, data: Partial<typeof user.$inferInsert>) {
        const [result] = await tx
            .update(user)
            .set(data)
            .where(eq(user.id, id))
            .returning();

        return result ?? null;
    },

    setRole: async function(tx: DatabaseOrTransaction, id: string, role: "customer" | "artisan") {
        const [result] = await tx
            .update(user)
            .set({ role })
            .where(and(eq(user.id, id), isNull(user.role)))
            .returning();

        return result ?? null;
    },
}
