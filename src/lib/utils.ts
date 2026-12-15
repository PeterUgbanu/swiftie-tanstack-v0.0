import crypto from "crypto";
import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';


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
