import { ServiceCategory } from "./service";

export type TicketCategory = "payment" | "booking" | "account" | "artisan";

export interface SupportTicket {
    id: string;
    subject: string;
    message: string;
    email: string;
    name: string;
    status: "new" | "open" | "resolved" | "closed";
    priority: "low" | "medium" | "high";
    assignedTo?: string;
    category?: TicketCategory;
    requesterId?: string;
    requesterRole?: "customer" | "artisan";
    createdAt: string;
    updatedAt: string;
}

export interface AdminStaff {
    id: string;
    name: string;
    email: string;
    role: "admin" | "support" | "finance" | "operations" | "artisans" | "users";
    permissions: string[];
    active: boolean;
    createdAt: string;
    password?: string;
}

export interface AdminCustomer {
    id: string;
    fullname: string;
    email: string;
    phone: string;
    location: string;
    status: "active" | "suspended" | "banned";
    verified: boolean;
    joinedAt: string;
    lastActiveAt: string;
    bookings: number;
    activeRequests: number;
    walletBalance: number;
}

export interface AdminArtisan {
    id: string;
    fullname: string;
    email: string;
    phone: string;
    location: string;
    services: ServiceCategory[];
    rating: number;
    reviews: number;
    jobsCompleted: number;
    completionRate: number;
    reputationScore: number;
    status: "active" | "suspended";
    verified: boolean;
    kycStatus: "pending" | "verified" | "rejected";
    kycRejectionReason?: string;
    kycSubmittedAt?: string;
    /** Superuser-only: companies may render several services up to maxServices. */
    multiServiceApproved: boolean;
    maxServices: number;
    joinedAt: string;
    lastActiveAt: string;
    addressVerified?: boolean;
}

export interface AdminRequest {
    id: string;
    customerId: string;
    customerName: string;
    artisanId?: string;
    artisanName?: string;
    serviceSlug: string;
    params: string;
    budget: number;
    status: "pending" | "accepted" | "in-progress" | "completed" | "cancelled";
    location: string;
    scheduledFrom: string;
    scheduledTo: string;
    timeFrom?: string;
    timeTo?: string;
    createdAt: string;
    paymentRef?: string;
}

export type AdminTransactionKind = "payment" | "withdrawal" | "transfer";

export interface AdminTransaction {
    id: string;
    kind: AdminTransactionKind;
    amount: number;
    status: "pending" | "pre-authorized" | "captured" | "completed" | "processing" | "refunded" | "failed";
    method: string;
    reference: string;
    createdAt: string;
    verified: boolean;
    customerId?: string;
    customerName?: string;
    artisanId?: string;
    artisanName?: string;
    fromName?: string;
    toName?: string;
    requestId?: string;
    bankAccountId?: string;
}

export interface AdminBankAccount {
    id: string;
    ownerName: string;
    ownerRole: "customer" | "artisan";
    ownerId?: string;
    bankName: string;
    accountNumber: string;
    accountName: string;
    verified: boolean;
    addedAt: string;
}
