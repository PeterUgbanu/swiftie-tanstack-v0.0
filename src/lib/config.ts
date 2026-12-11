import dotenv from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";


dotenv.config({
    path: process.env.NODE_ENV === "production" ? ".env.production" : ".env.development",
});

export const AppConfig = {
    ENV: process.env.NODE_ENV || "development",
    PORT: parseInt(process.env.PORT || "3000", 10),
    HOST: process.env.HOST || "localhost",
    DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://postgres:swiftie@localhost:5432/swiftie",
};

export const pool = new Pool({
    connectionString: AppConfig.DATABASE_URL,
    max: 10,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
});

export const db = drizzle({ client: pool });
export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type DatabaseOrTransaction = typeof db | Transaction;

export async function connectDB(): Promise<void> {
    try {
        await pool.query("SELECT 1");
    } catch (error) {
        console.error("Failed to connect to PostgreSQL:", error);
        throw error;
    }
}
