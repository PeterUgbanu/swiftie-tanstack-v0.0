import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query';
import { User, Wrench } from 'lucide-react';
import { Suspense, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '#/lib/error';
import { setUserRoleMutation } from '#/mutations';
import { AuthMobileImage, AuthShell } from '#/components/shared/auth-shell';
import { Skeleton } from '#/components/ui/skeleton';
import { Button } from '#/components/ui/button';

export const Route = createFileRoute('/_protected/onboarding')({
    component: RouteComponent,
})

function RouteComponent() {
    const router = useRouter();
    const mutation = useMutation(setUserRoleMutation);
    const [selectedRole, setSelectedRole] = useState<"customer" | "artisan" | null>(null);

    const handleRoleSelection = async () => {
        if (!selectedRole) return;
        try {
            await mutation.mutateAsync({ role: selectedRole });
            toast.success("Your account has been set up!");
            await router.invalidate({ sync: true });
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };
    const roles = [
        {
            value: "customer" as const, title: "Customer", icon: User,
            description: "You can book services of artisans and pay for the services provided. You can also drop reviews of services provided by an artisan.",
        },
        {
            value: "artisan" as const, title: "Artisan", icon: Wrench,
            description: "You can render services and get paid on the Swiftie platform. As an artisan, you are expected to provide details of the services you offer and attach proof of your work.",
        },
    ];

    return(
        <AuthShell image="broadcast">
            <Suspense
                fallback={
                    <div className="min-h-screen flex items-center justify-center bg-background">
                        <Skeleton className="h-12 w-12" />
                    </div>
                }
            >
                <AuthMobileImage image="broadcast" />
                <h1 className="text-center font-semibold text-2xl mb-6">Select User Type</h1>
                <div className="space-y-6 mb-6">
                    {roles.map((role) => {
                        const Icon = role.icon;
                        const isSelected = selectedRole === role.value;

                        return (
                            <button key={role.value} type="button" role="radio" aria-checked={isSelected}
                                onClick={() => setSelectedRole(role.value)} disabled={mutation.isPending}
                                className={`relative p-4 border-2 rounded-lg flex flex-col items-start gap-3 text-left transition-all hover:border-primary/70 ${isSelected ? "border-primary bg-primary/5" : "border-border"}`}>
                                <div className="flex w-full items-center justify-between">
                                    <div className="flex items-center gap-x-3">
                                        <Icon className="h-6 w-6 text-primary" />
                                        <p className="font-bold text-lg lg:text-xl purple-text-gradient dark:orange-text-gradient">{role.title}</p>
                                    </div>

                                    <span className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-primary" : "border-muted-foreground"}`}>
                                        {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                                    </span>
                                </div>
                                <p className="text-sm sm:text-base">{role.description}</p>
                            </button>
                        );
                    })}
                </div>

                <Button className="w-full py-6" disabled={!selectedRole || mutation.isPending} onClick={handleRoleSelection}>
                    {mutation.isPending ? "Setting up your account..." :  "Continue" }
                </Button>

            </Suspense>
        </AuthShell>
    );
}
