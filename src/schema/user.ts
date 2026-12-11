import * as p from "drizzle-orm/pg-core";
import { z } from "zod/v4";
import { timestamps, baseColumns, softDelete } from './helper.ts';


export const genderEnum = p.pgEnum("gender", [
    "male", "female", "NA",
]);

export const roleEnum = p.pgEnum("role", [
    "artisan", "customer", "admin", "staff",
]);

export const userTable = p.pgTable("user", {
    ...baseColumns,
    email: p.varchar({ length: 255 }).notNull().unique(),
    fullname: p.varchar({ length: 255 }).notNull(),
    username: p.varchar({ length: 255 }).notNull(),
    phone: p.varchar({ length: 16 }).notNull(),
    password: p.varchar({ length: 255 }).notNull(),
    address: p.text(),
    avatar: p.varchar({ length: 255 }),
    gender: genderEnum(),
    state: p.varchar({ length: 255 }).notNull(),
    country: p.varchar({ length: 255 }).notNull(),
    role: roleEnum().notNull().default("customer"),
    is_verified: p.boolean().default(false),
    ...timestamps,
    ...softDelete,
});

export const createUserSchema = z.object({
    email: z.email(),
    fullname: z.string().min(2).max(255),
    username: z.string().min(3).max(255),
    phone: z.string().min(7).max(16),
    password: z.string().min(8).max(255),
});

export type CreateUser = z.infer<typeof createUserSchema>;
