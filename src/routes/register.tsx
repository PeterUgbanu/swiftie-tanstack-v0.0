import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { Loader2, User, Wrench } from "lucide-react";

import { getErrorMessage } from "#/lib/error";
import { useRegister } from "#/mutations";
import { createUserSchema, type CreateUser } from "#/schema/validators";
import { AuthMobileImage, AuthShell } from "#/components/shared/auth-shell";
import { FieldInfo } from "#/components/shared/field-info";
import { Skeleton } from "#/components/ui/skeleton";
import { Label } from "#/components/ui/label";
import { Input } from "#/components/ui/input";
import { PasswordInput } from "#/components/ui/password";
import { Checkbox } from "#/components/ui/checkbox";
import { Button } from "#/components/ui/button";

export const Route = createFileRoute("/register")({
    component: RegisterPage,
});

function RegisterPage() {
    const [terms, setTerms] = useState(false);
    const [error, setError] = useState("");

    const register = useRegister();
    const defaultValues: CreateUser = {
        fullname: "", username: "", email: "", phone: "", 
        password: "", confirmPassword: "", role: "customer"
    };
    const form = useForm({
        defaultValues,
        validators: { onChange: createUserSchema },
        onSubmit: async({value}) => {
            setError("");
            if (!terms) {
                setError("Please agree to the Terms of Use and Privacy Policy"); return;
            }
            try {
                await register.mutateAsync(value);
                toast.success("Account created successfully");
                // TODO: navigate to main page
            } catch (err: unknown) {
                setError(getErrorMessage(err));
            }
        }
    });

    const isLoading = register.isPending;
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
                <h1 className="text-center font-semibold text-2xl mb-6 lg:mb-8">Welcome to Swiftie</h1>

                <form className="space-y-4"
                    onSubmit={e => { e.preventDefault(); e.stopPropagation(); form.handleSubmit(); }}      
                >
                    <form.Field name="role">
                        {(field) => (
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <button type="button" onClick={() => field.handleChange("customer")}
                                    className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors
                                    ${field.state.value === "customer" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                                >
                                    <User className="h-6 w-6 text-primary" />
                                    <span className="font-medium text-sm">I need services</span>
                                </button>

                                <button type="button" onClick={() => field.handleChange("artisan")}
                                    className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors
                                    ${field.state.value === "artisan" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}
                                >
                                    <Wrench className="h-6 w-6 text-primary" />
                                    <span className="font-medium text-sm">I offer services</span>
                                </button>
                            </div>
                        )}
                    </form.Field>

                    <div className="sm:flex gap-5 w-full sm:w-auto">
                        <form.Field name="fullname">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Full Name</Label>
                                    <Input id={field.name} name={field.name} placeholder="Enter full name" 
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} required autoComplete="name" className="bg-auth-input-bg shadow-sm py-4"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                        <form.Field name="username">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">
                                        Username <span className="text-muted-foreground">(optional)</span>
                                    </Label>
                                    <Input id={field.name} name={field.name} placeholder="Enter username"
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} autoComplete="username" className="bg-auth-input-bg shadow-sm py-4"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                    </div>
                    <div className="sm:flex gap-5 w-full sm:w-auto">
                        <form.Field name="email">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Email Address</Label>
                                    <Input id={field.name} name={field.name} type="email" placeholder="Enter email address"
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} required autoComplete="email" className="bg-auth-input-bg shadow-sm py-4"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                        <form.Field name="phone">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Phone Number</Label>
                                    <Input id={field.name} name={field.name} type="tel" placeholder="Enter phone number"
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} required autoComplete="tel" className="bg-auth-input-bg shadow-sm py-4"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                    </div>
                    <div className="sm:flex gap-5 w-full sm:w-auto">
                        <form.Field name="password">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Create Password</Label>
                                    <PasswordInput id={field.name} name={field.name} placeholder="Password"
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} required minLength={8} autoComplete="new-password"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                        <form.Field name="confirmPassword">
                            {field => (
                                <div className="flex-1 max-sm:my-4">
                                    <Label htmlFor={field.name} className="mb-2 sm:text-base">Confirm Password</Label>
                                    <PasswordInput id={field.name} name={field.name} placeholder="Password"
                                        value={field.state.value} onChange={(e) => field.handleChange(e.target.value)}
                                        onBlur={field.handleBlur} required autoComplete="new-password"
                                    />
                                    <FieldInfo field={field} />
                                </div>
                            )}
                        </form.Field>
                    </div>
                    
                    <div className="flex items-start gap-3">
                        <Checkbox id="terms" checked={terms} onCheckedChange={(v) => setTerms(v === true)}/>
                        <label htmlFor="terms" className="text-xs sm:text-sm leading-snug">
                            By creating an account, you agree to Swiftie's{" "}
                            <span className="text-green underline font-bold">Terms of Use</span>{" "}
                            and{" "}
                            <span className="text-green underline font-bold">Privacy Policy</span>
                        </label>
                    </div>
                    
                    {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
                    <Button type="submit" disabled={isLoading} className="w-full py-3 font-semibold sm:text-lg">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating account...
                            </>
                            ) : ("Create Account")
                        }
                    </Button>
                </form>

                <p className="mt-6 text-center font-semibold">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary hover:underline">Login</Link>
                </p>
            </Suspense>
        </AuthShell>
    );
}
