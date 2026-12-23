import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/customer/requests')({
    component: RouteComponent,
})

function RouteComponent() {
    const { user } = Route.useRouteContext();
    return (
        <div>
            <h1>Hello {user.email}</h1>
            Hello "/_protected/customer/requests"!
        </div>
    );
}
