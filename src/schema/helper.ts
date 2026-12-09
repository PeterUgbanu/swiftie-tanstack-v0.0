import * as p from "drizzle-orm/pg-core";

export const baseColumns = {
    id: p.integer().primaryKey().generatedAlwaysAsIdentity(),
};

export const timestamps = {
    created_at: p.timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: p.timestamp({ withTimezone: true }).defaultNow().$onUpdate(() => new Date()).notNull(),
};

export const softDelete = {
    deleted_at: p.timestamp({ withTimezone: true }),
};
