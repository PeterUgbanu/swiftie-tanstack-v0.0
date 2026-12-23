import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/artisan/inbox')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/artisan/inbox"!</div>
}
