import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/artisan/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_protected/artisan/"!</div>
}
