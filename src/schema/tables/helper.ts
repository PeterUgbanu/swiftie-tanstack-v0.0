import * as p from "drizzle-orm/pg-core";

export const baseColumns = {
    id: p.integer().primaryKey().generatedAlwaysAsIdentity(),
};

export const timestamps = {
    createdAt: p.timestamp({ withTimezone: true }).defaultNow().notNull(),
    updatedAt: p.timestamp({ withTimezone: true }).defaultNow().$onUpdate(() => new Date()).notNull(),
};
