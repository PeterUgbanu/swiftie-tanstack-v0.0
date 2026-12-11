import { eq, lt } from "drizzle-orm";
import type { DatabaseOrTransaction } from "#/lib/config";
import { tokenTable, type TokenPurpose, type TokenReferenceTable } from "#/schema";


export const tokenRepository = {
    create: async function(tx: DatabaseOrTransaction, data: typeof tokenTable.$inferInsert) {
        const [result] = await tx
            .insert(tokenTable)
            .values(data)
            .returning();

        return result;
    },

    findById: async function(tx: DatabaseOrTransaction, id: number) {
        const [result] = await tx
            .select()
            .from(tokenTable)
            .where(eq(tokenTable.id, id))
            .limit(1);

        return result ?? null;
    },

    findByToken: async function(tx: DatabaseOrTransaction, token: string) {
        const [result] = await tx
            .select()
            .from(tokenTable)
            .where(eq(tokenTable.token, token))
            .limit(1);

        return result ?? null;
    },

    findByPurpose: async function(tx: DatabaseOrTransaction, purpose: TokenPurpose) {
        return tx
            .select()
            .from(tokenTable)
            .where(eq(tokenTable.purpose, purpose));
    },

    findByReferenceTable: async function(tx: DatabaseOrTransaction, referenceTable: TokenReferenceTable) {
        return tx
            .select()
            .from(tokenTable)
            .where(eq(tokenTable.referenceTable, referenceTable));
    },

    findByReferenceId: async function(tx: DatabaseOrTransaction, referenceId: number) {
        return tx
            .select()
            .from(tokenTable)
            .where(eq(tokenTable.referenceId, referenceId));
    },

    findExpired: async function(tx: DatabaseOrTransaction, date = new Date()) {
        return tx
            .select()
            .from(tokenTable)
            .where(lt(tokenTable.expires_at, date));
    },

    deleteById: async function(tx: DatabaseOrTransaction, id: number) {
        const [result] = await tx
            .delete(tokenTable)
            .where(eq(tokenTable.id, id))
            .returning();

        return result ?? null;
    },

    deleteExpired: async function(tx: DatabaseOrTransaction, date = new Date()) {
        return tx
            .delete(tokenTable)
            .where(lt(tokenTable.expires_at, date))
            .returning();
    },
}
