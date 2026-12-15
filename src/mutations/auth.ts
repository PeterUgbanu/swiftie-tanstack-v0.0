import { useMutation } from "@tanstack/react-query";
import { authClient } from "#/lib/auth-client";
import type { CreateUser, ForgotPasswordInput, LoginInput, ResetPasswordInput } from "#/schema/validators";
import { unwrapAuthResult } from "#/lib/auth-utils";

export const useRegister = () => {
    return useMutation({
        mutationKey: ["auth", "register"],
        mutationFn: async (input: CreateUser) => {
            return unwrapAuthResult(
                await authClient.signUp.email({...input, name: input.fullname})
            )
        },
    })
}

export function useLogin() {
    return useMutation({
        mutationKey: ["auth", "login"],
        mutationFn: async (input: LoginInput) => {
            return unwrapAuthResult(await authClient.signIn.email(input))
        },
    })
}

export function useForgotPassword() {
    return useMutation({
        mutationKey: ["auth", "forgot-password"],
        mutationFn: async (input: ForgotPasswordInput) => {
            return unwrapAuthResult(
                await authClient.requestPasswordReset({email: input.email, redirectTo: `${window.location.origin}/reset-password`})
            )
        },
    })
}

export function useResetPassword() {
    return useMutation({
        mutationKey: ["auth", "reset-password"],
        mutationFn: async (input: ResetPasswordInput) => {
            return unwrapAuthResult(
                await authClient.resetPassword({newPassword: input.password, token: input.token})
            )
        },
    })
}
