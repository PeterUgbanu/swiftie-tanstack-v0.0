import crypto from "crypto";
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ClassValue } from 'clsx';
import { useNavigate } from "@tanstack/react-router";


export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface PaginationOptions {
    limit: number;
    offset: number;
}

export function generateReferralCode(length = 8) {
    const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    return Array.from({ length }, () => CHARACTERS[crypto.randomInt(CHARACTERS.length)]).join("");
}

export function generateToken() {
    return crypto.randomBytes(32).toString("hex");
}

export function generateReference(prefix: string) {
    return `${prefix}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

export function useRedirectByRole() {
    const navigate = useNavigate();
    return (role: string | null) => {
        switch (role) {
            case "customer": return navigate({ to: "/customer" });
            case "artisan": return navigate({ to: "/artisan" });
            case null: return navigate({ to: "/onboarding" });
            default: throw new Error(`Unsupported user role: ${role}`);
        }
    };
}
