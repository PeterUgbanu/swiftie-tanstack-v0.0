
export interface Payment {
    id: string;
    bookingId: string;
    amount: number;
    status: "pending" | "pre-authorized" | "captured" | "refunded" | "failed";
    method: "flutterwave" | "monnify" | "wallet";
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

export interface KycDocument {
    id: string;
    stepId: "identity" | "address" | "professional";
    fileName: string;
    uploadedAt: string;
    status: "uploaded" | "approved" | "rejected";
}

export interface KycStatus {
    status: "not-started" | "in-progress" | "pending-review" | "verified" | "rejected";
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

export interface Notification {
    id: string;
    userId: string;
    title: string;
    body: string;
    read: boolean;
    type: "booking" | "payment" | "message" | "system" | "promo";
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
