import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db } from "./config";
import * as schema from "#/schema";

export const auth = betterAuth({
    appName: "Swiftie",
    basePath: "/api/v0/auth",
    baseURL: process.env.BETTER_AUTH_URL!,
    secret: process.env.BETTER_AUTH_SECRET!,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
        enabled: true,
        revokeSessionsOnPasswordReset: true,
        sendResetPassword: async ({ user, url }) => {
            console.log(`Sent email to ${user.email}: Reset your password using this link: ${url}`)
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        expiresIn: 60 * 60,
        sendVerificationEmail: async ({ user, url }) => {
            // Send this without blocking the verification request.
            console.log(`Sent email to ${user.email}: Reset your password using this link: ${url}`)
        },
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            requireEmailVerification: true,
        },
    },

    user: {
        additionalFields: {
            username: { type: "string", required: false, input: true },
            phone: { type: "string", required: false, input: true },
            address: { type: "string", required: false, input: true },
            gender: { type: "string", required: false, input: true },
            state: { type: "string", required: false, input: true },
            country: { type: "string", required: false, input: true },
            role: { type: ["customer", "artisan"], required: false, input: false },
        },
    },
    // session: {
    //     cookieCache: {
    //         enabled: true,
    //         maxAge: 10 * 60,
    //     }
    // },
    plugins: [
        tanstackStartCookies(),
    ]
})
