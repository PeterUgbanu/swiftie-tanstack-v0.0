import { z } from "zod/v4";

export const insertWaitlistSchema = z.object({
    email: z.email("Please enter a valid email address.")
        .min(1, "Please enter your email address.").trim().toLowerCase(),
    nickname: z.string().trim().min(1, "Please enter a nickname.")
        .max(255, "Your nickname is too long (255 characters maximum)."),
    state: z.string().trim().min(1, "Please enter your state or region.")
        .max(255, "Your state or region is too long."),
    country: z.string().trim().min(1, "Please select your country.")
        .max(255, "Your country name is too long."),
    referrer_code: z.string().regex(/^[A-Za-z0-9]{8}$/, "Please enter a valid 8-character referral code.")
        .optional().or(z.literal("")),
});

export type InsertWaitlist = z.infer<typeof insertWaitlistSchema>;
