import { ServiceCategory } from "./service";

export type UserRole = "customer" | "artisan" | "admin" | "staff";

export interface User {
    id: string;
    email: string;
    fullname: string;
    username: string;
    phone: string;
    avatar?: string;
    role: UserRole;
    address?: string;
    state?: string;
    country?: string;
    walletBalance?: number;
    verified: boolean;
    createdAt: string;
}

export interface ArtisanProfile {
    id: string;
    userId: string;
    services: ServiceCategory[];
    bio: string;
    rating: number;
    reviewsCount: number;
    jobsCompleted: number;
    completionRate: number;
    cancellationRate: number;
    reputationScore: number;
    verified: boolean;
    kycStatus: "pending" | "verified" | "rejected";
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    pricePerParameter: Record<string, number>;
    createdAt: string;
}
