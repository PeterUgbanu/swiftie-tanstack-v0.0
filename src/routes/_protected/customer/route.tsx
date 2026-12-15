import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import { X } from 'lucide-react';

import { cn } from '#/lib/utils';
import { SWIFTIE_LOGO } from '#/lib/images';

export const Route = createFileRoute('/_protected/customer')({
    component: RouteComponent,
})

function RouteComponent() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <>
            <div className="min-h-screen bg-background flex">
                <aside className={
                    `fixed inset-y-0 left-0 z-50 w-64 bg-card dark:bg-card border-r border-border transform transition-transform 
                    lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:z-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`
                    }
                >
                    <div className='flex flex-col h-full'>
                        <div className="flex items-center justify-between p-4 border-b border-border dark:border-border">
                            <div className="flex items-center gap-2">
                                <img src={SWIFTIE_LOGO} alt="Swiftie" className="h-8 w-auto" />
                            </div>
                            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md hover:bg-muted">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
}
