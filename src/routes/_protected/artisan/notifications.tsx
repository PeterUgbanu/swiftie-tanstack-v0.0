import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/artisan/notifications')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/artisan/notifications"!</div>
}
