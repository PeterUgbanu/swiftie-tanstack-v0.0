import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { Suspense, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod/v4";

import { getErrorMessage } from "#/lib/error";
import { useResetPassword } from "#/mutations";
import { resetPasswordSchema, type ResetPasswordInput } from "#/schema/validators";
import { AuthMobileImage, AuthShell } from "#/components/shared/auth-shell";
import { FieldInfo } from "#/components/shared/field-info";
import { Button } from "#/components/ui/button";
import { PasswordInput } from "#/components/ui/password";
import { Label } from "#/components/ui/label";
import { Skeleton } from "#/components/ui/skeleton";


export const Route = createFileRoute("/reset-password")({
    validateSearch: z.object({token: z.string().regex(/^[a-zA-Z0-9]+$/, "Must contain only letters and numbers")}),
    component: ResetPasswordPage,
});

function ResetPasswordPage() {
    const navigate = useNavigate();
    const { token } = Route.useSearch();
    const [error, setError] = useState("");

    const resetMutation = useResetPassword();
    const defaultValues: ResetPasswordInput = { token, password: "", confirmPassword: "" };
    
    const form = useForm({
        defaultValues,
        validators: {
            onChange: resetPasswordSchema
        },
        onSubmit: async({value}) => {
            setError("");
            try {
                await resetMutation.mutateAsync(value);
                toast.success("Password reset successful");
                await navigate({ to: "/login" });
            } catch (err: unknown) {
                setError(getErrorMessage(err));
            }
        }
    });
    const isLoading = resetMutation.isPending;

    return (
        <AuthShell image="forget-password">
            <Suspense
                fallback={
                    <div className="min-h-screen flex items-center justify-center bg-background">
                        <Skeleton className="h-12 w-12" />
                    </div>
                }
            >
                <AuthMobileImage image="forget-password" />
                <>
                    <h1 className="text-center font-semibold text-2xl mb-2">Set New Password</h1>

                    <form className="space-y-4"
                        onSubmit={e => {
                            e.preventDefault();
                            e.stopPropagation();
                            form.handleSubmit();
                        }}     
                    >
                        <form.Field name="password">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Password</Label>
                                    <PasswordInput
                                        id={field.name}
                                        name={field.name}
                                        placeholder="Enter your password"
                                        value={field.state.value}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur}
                                        required
                                        minLength={8}
                                        autoComplete="new-password"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                        <form.Field name="confirmPassword">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Confirm Password</Label>
                                    <PasswordInput
                                        id={field.name}
                                        name={field.name}
                                        placeholder="Password"
                                        value={field.state.value}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur}
                                        required
                                        autoComplete="new-password"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>

                        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                        <Button type="submit" disabled={isLoading} className="w-full py-3 font-semibold sm:text-lg">
                            {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Updating...</> : "Set Password"}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-sm sm:text-lg text-muted-foreground">
                        Remembered your password?{" "}
                        <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
                    </p>
                 </>
            </Suspense>
        </AuthShell>
    );
}
