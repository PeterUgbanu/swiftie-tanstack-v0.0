import { createFileRoute, redirect, Outlet } from '@tanstack/react-router';
import { getSession } from '#/actions';

export const Route = createFileRoute('/_protected')({
    beforeLoad: async ({ location }) => {
        const session = await getSession();
        if (!session) {
            throw redirect({ to: "/login", search: { redirect: location.href }});
        }

        const user = session.user;
        if (!user.role && location.pathname !== "/onboarding") {
            throw redirect({ to: "/onboarding" });
        }
        if (user.role && location.pathname === "/onboarding") {
            throw redirect({ to: user.role === "customer" ? "/customer" : "/artisan" });
        }

        return { user };
    },
    component: () => <Outlet />,
})
