import { HeadContent, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import type { QueryClient } from '@tanstack/react-query'

import appCss from '../styles.css?url'
import { Toaster } from '#/components/ui/sonner'
import TanStackQueryDevtools from '#/integrations/tanstack-query/devtools'


interface MyRouterContext {
    queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
    head: () => ({
        meta: [
            { charSet: 'utf-8', },
            { name: 'viewport', content: 'width=device-width, initial-scale=1', },
            { title: 'Swiftie - Get Skilled Workers at Your Fingertips' },
        ],
        links: [
            { rel: 'stylesheet', href: appCss, },
        ],
    }),
    shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                <Toaster position="top-right" richColors />
                <TanStackDevtools
                    config={{ position: 'bottom-right', }}
                    plugins={[
                        { name: 'Tanstack Router', render: <TanStackRouterDevtoolsPanel />, },
                        TanStackQueryDevtools,
                    ]}
                />
                <Scripts />
            </body>
        </html>
    )
}
