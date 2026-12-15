import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { Suspense, useState } from "react";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";

import { getErrorMessage } from "#/lib/error";
import { useForgotPassword } from "#/mutations";
import { forgotPasswordSchema, type ForgotPasswordInput } from "#/schema/validators";
import { FieldInfo } from "#/components/shared/field-info";
import { AuthMobileImage, AuthShell } from "#/components/shared/auth-shell";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Skeleton } from "#/components/ui/skeleton";


export const Route = createFileRoute("/forgot-password")({
    component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
    const [error, setError] = useState("");
    const forgotMutation = useForgotPassword();
    const defaultValues: ForgotPasswordInput = { email: "" };
    
    const form = useForm({
        defaultValues,
        validators: {
            onChange: forgotPasswordSchema
        },
        onSubmit: async({value}) => {
            setError("");
            try {
                await forgotMutation.mutateAsync(value);
                toast.success(
                    <p className="font-semibold mb-2">Password email sent</p>,
                    {
                        description: (
                            <p className="text-foreground">
                                Password reset email sent. Please check your inbox or spam
                            </p>
                        ),
                        duration: 10000,
                    }
                );
            } catch (err: unknown) {
                setError(getErrorMessage(err));
            }
        }
    });
    const isLoading = forgotMutation.isPending;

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

            <h1 className="text-center font-semibold text-2xl mb-4">Forgot Password</h1>
            <>
                <div className="my-8 flex justify-center">
                    <p className="text-center text-sm text-muted-foreground max-w-[16rem]">
                    Enter your Email address to get a link to reset your password
                    </p>
                </div>

                <form className="space-y-4"
                    onSubmit={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        form.handleSubmit();
                    }} 
                >
                    <form.Field name="email">
                        {field => (
                            <div className="flex-1 max-sm:my-4">
                                <Label htmlFor={field.name} className="mb-2 sm:text-base">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                                    <Input
                                        id={field.name}
                                        name={field.name}
                                        type="email"
                                        placeholder="Enter email address"
                                        value={field.state.value}
                                        onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur}
                                        required
                                        autoComplete="email"
                                        className="bg-auth-input-bg shadow-sm pl-9 py-4"
                                    />
                                </div>
                                <FieldInfo field={field} />
                            </div>
                        )}
                    </form.Field>

                    {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                    <Button type="submit" disabled={isLoading} className="w-full py-3 font-semibold sm:text-lg">
                        {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...</> : "Reset Password"}
                    </Button>
                </form>
            </>
            <p className="mt-8 text-center text-sm sm:text-lg text-muted-foreground">
                Remembered your password?{" "}
                <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
            </p>
      </Suspense>
    </AuthShell>
    );
}
