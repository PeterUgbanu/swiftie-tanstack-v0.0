
export type ServiceCategory = "cleaning" | "laundry" | "repair" | "painting" | "plumbing" | "electrical" | "satellite";
export type Status = "pending" | "matched" | "accepted" | "pre-authorized" | "in-progress" | "completed" | "cancelled" | "expired";

export interface ServiceRequest {
    id: string;
    customerId: string;
    artisanId?: string;
    serviceType: ServiceCategory;
    parameters: Record<string, string | number | boolean>;
    budget: number;
    status: Status;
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
