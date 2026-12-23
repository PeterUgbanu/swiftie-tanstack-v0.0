import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/artisan/earnings')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/artisan/earnings"!</div>
}
