import { z } from "zod/v4";

export const createUserSchema = z.object({
    fullname: z.string().trim().min(2, "Your name must contain at least 2 characters.")
        .max(100, "Your name cannot exceed 100 characters."),
    username: z.string().trim().max(30, "Username cannot exceed 30 characters.")
        .regex(/^[a-zA-Z0-9_]*$/, "Use only letters, numbers, and underscores in your username."),
    email: z.email("Please enter a valid email address.").trim().toLowerCase(),
    phone: z.string().trim().regex(/^\+?[0-9\s()-]{7,20}$/, "Please enter a valid phone number."),
    password: z.string().min(8, "Your password must be at least 8 characters long.")
        .max(128, "Your password cannot exceed 128 characters."),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "The passwords don't match. Please try again.", 
    path: ["confirmPassword"],
});

export const loginSchema = z.object({
    email: z.email("Please enter a valid email address.").trim().toLowerCase(),
    password: z.string().min(8, "Your password must be at least 8 characters long.")
        .max(128, "Your password cannot exceed 128 characters."),
    rememberMe: z.boolean().optional()
});

export const forgotPasswordSchema = z.object({
    email: z.email("Please enter a valid email address.").trim().toLowerCase(),
});

export const resetPasswordSchema = z.object({
    token: z.string(),
    password: z.string().min(8, "Your password must be at least 8 characters long.")
        .max(128, "Your password cannot exceed 128 characters."),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "The passwords don't match. Please try again.", 
    path: ["confirmPassword"],
});

export const setUserRoleSchema = z.object({
    role: z.enum(["customer", "artisan"]),
});

export type CreateUser = z.infer<typeof createUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type SetUserRole = z.infer<typeof setUserRoleSchema>;
