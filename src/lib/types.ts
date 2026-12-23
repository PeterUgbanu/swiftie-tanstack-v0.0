export type ServiceCategory = "cleaning" | "laundry" | "repair" | "painting" | "plumbing" | "electrical" | "satellite";

export interface User {
    id: string;
    email: string;
    fullname: string;
    username: string;
    phone: string;
    avatar?: string;
    role: "customer" | "artisan" | "admin" | "staff";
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

export interface ArtisanCard {
    id: string;
    name: string;
    service: string;
    category: ServiceCategory;
    rating: number;
    reviews: number;
    priceFrom: number;
    image: string;
}

export interface ServiceRequest {
    id: string;
    customerId: string;
    artisanId?: string;
    serviceType: ServiceCategory;
    parameters: Record<string, string | number | boolean>;
    budget: number;
    status: "pending" | "matched" | "accepted" | "pre-authorized" | "in-progress" | "completed" | "cancelled" | "expired";
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    scheduledDate?: string;
    scheduledFrom?: string; // ISO date (yyyy-mm-dd)
    scheduledTo?: string; // ISO date (yyyy-mm-dd)
    timeFrom?: string; // "HH:mm"
    timeTo?: string; // "HH:mm"
    createdAt: string;
    updatedAt: string;
}

export interface Request {
    id: string;
    requestId: string;
    customerId: string;
    artisanId: string;
    serviceType: ServiceCategory;
    status: "upcoming" | "in-progress" | "completed" | "cancelled";
    price: number;
    scheduledDate: string;
    createdAt: string;
}

export interface ServiceParameter {
    id: string;
    name: string;
    label: string;
    type: "number" | "boolean" | "select";
    options?: string[];
    unit?: string;
    required: boolean;
}

export interface ServiceDefinition {
    id: ServiceCategory;
    name: string;
    description: string;
    icon: string;
    parameters: ServiceParameter[];
    addons?: ServiceParameter[];
}

export interface SupportTicket {
    id: string;
    subject: string;
    message: string;
    email: string;
    name: string;
    status: "new" | "open" | "resolved" | "closed";
    priority: "low" | "medium" | "high";
    assignedTo?: string;
    category?: "payment" | "booking" | "account" | "artisan";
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

export interface AdminTransaction {
    id: string;
    kind: "payment" | "withdrawal" | "transfer";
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

export type PaymentStatus = "pending" | "pre-authorized" | "captured" | "refunded" | "failed";
export type PaymentMethod = "flutterwave" | "monnify" | "wallet";

export interface Payment {
    id: string;
    bookingId: string;
    amount: number;
    status: PaymentStatus;
    method: PaymentMethod;
    reference: string;
    createdAt: string;
}

// Chat message
export interface ChatAttachment {
    id: string;
    name: string;
    size: number;
    mimeType: string;
    url: string; // data URL (mock) or uploaded file URL (production)
    kind: "image" | "file";
}

export interface ChatMessage {
    id: string;
    conversationId: string;
    senderId: string;
    content: string;
    imageUrl?: string;
    attachments?: ChatAttachment[];
    read: boolean;
    createdAt: string;
}

export type KycDocumentStepID = "identity" | "address" | "professional";
export type KycDocumentStatus = "uploaded" | "approved" | "rejected";
export type KycStatus = "not-started" | "in-progress" | "pending-review" | "verified" | "rejected";

export interface KycDocument {
    id: string;
    stepId: KycDocumentStepID;
    fileName: string;
    uploadedAt: string;
    status: KycDocumentStatus;
}

export interface KYC {
    status: KycStatus;
    documents: KycDocument[];
    submittedAt?: string;
    reviewedAt?: string;
    rejectionReason?: string;
}

export interface Conversation {
    id: string;
    participants: string[];
    lastMessage?: ChatMessage;
    createdAt: string;
    updatedAt: string;
}

export type NotificationType = "booking" | "payment" | "message" | "system" | "promo";

export interface Notification {
    id: string;
    userId: string;
    title: string;
    body: string;
    read: boolean;
    type: NotificationType;
    createdAt: string;
}

export interface Promo {
    id: string;
    title: string;
    description: string;
    image: string;
    discount: number;
    active: boolean;
    expiresAt: string;
}
