import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/customer/notifications')({
    component: RouteComponent,
})

function RouteComponent() {
    const { user } = Route.useRouteContext();
    return (
        <div>
            <h1>Hello {user.email}</h1>
            Hello "/_protected/customer/notifications"!
        </div>
    );
}
