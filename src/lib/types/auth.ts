import { User, UserRole } from "./user";

export interface RegisterInput {
    fullname: string;
    username?: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: User;
}