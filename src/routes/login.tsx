import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { Suspense, useState } from "react";
import { toast } from "sonner";

import { useLogin } from "#/mutations";
import { getErrorMessage } from "#/lib/error";
import { useRedirectByRole } from "#/lib/utils";
import { loginSchema, type LoginInput } from "#/schema/validators";
import { AuthMobileImage, AuthShell } from "#/components/shared/auth-shell";
import { FieldInfo } from "#/components/shared/field-info";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { PasswordInput } from "#/components/ui/password";
import { Checkbox } from "#/components/ui/checkbox";
import { Skeleton } from "#/components/ui/skeleton";
import { SocialAuthButton } from "#/components/shared/social-auth-button";
import { Separator } from "#/components/ui/separator";


export const Route = createFileRoute("/login")({
    component: LoginPage,
});

function LoginPage() {
    const [error, setError] = useState("");
    const loginMutation = useLogin();
    const redirectByRole = useRedirectByRole();
    const defaultValues: LoginInput = { email: "", password: "", rememberMe: false };

    const form = useForm({
        defaultValues,
        validators: {
            onChange: loginSchema
        },
        onSubmit: async({value}) => {
            setError("");
            try {
                const result = await loginMutation.mutateAsync(value);
                toast.success("Logged in successfully");
                await redirectByRole(result.user.role as string);
            } catch (err: unknown) {
                setError(getErrorMessage(err));
            }
        }
    });

    const isLoading = loginMutation.isPending;

    return (
        <AuthShell image="broadcast">
            <Suspense
                fallback={
                    <div className="min-h-screen flex items-center justify-center bg-background">
                        <Skeleton className="h-12 w-12" />
                    </div>
                }
            >
                <AuthMobileImage image="broadcast" />
                <h1 className="text-center lg:text-start font-semibold text-2xl mb-6 lg:mb-8">Welcome back to Swiftie</h1>

                <div className="flex items-center gap-4 my-4">
                    <SocialAuthButton socialType="google" className="rounded-xl px-12 py-6 flex-1" />
                    <SocialAuthButton socialType="apple" className="rounded-xl px-12 py-6 flex-1" />
                </div>

                <div className="flex items-center">
                    <Separator className="flex-1" />
                    <p className="mx-3 text-muted-foreground">or</p>
                    <Separator className="flex-1" />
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
                                    className="bg-auth-input-bg shadow-sm py-4"
                                />
                                <FieldInfo field={field} />
                            </div>
                        )}
                    </form.Field>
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
                    <div className="flex items-center justify-between">
                        <form.Field name="rememberMe">
                            {(field) => (
                            <div className="flex items-center gap-2 cursor-pointer">
                                <Checkbox
                                    id={field.name}
                                    name={field.name}
                                    checked={field.state.value}
                                    onBlur={field.handleBlur}
                                    onCheckedChange={(checked) => field.handleChange(checked === true)}
                                />
                                <Label htmlFor="fullname" className="text-sm sm:text-base">Remember me</Label>
                            </div>
                            )}
                        </form.Field>
                        <Link to="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                            Forgot Password?
                        </Link>
                    </div>
                    {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                    <Button type="submit" disabled={isLoading} className="w-full py-3 font-semibold sm:text-lg">
                        {isLoading ? <><Skeleton className="mr-2 h-4 w-4" /> Logging in...</> : "Log in"}
                    </Button>
                </form>

                <p className="mt-6 text-center font-semibold">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-primary hover:underline">Sign up</Link>
                </p>
            </Suspense>
        </AuthShell>
    );
}
