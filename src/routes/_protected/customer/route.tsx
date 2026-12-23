import { createFileRoute, Link, Outlet, redirect, useLocation } from '@tanstack/react-router'
import { useState } from 'react';
import { Bell, Home, LayoutList, LogOut, Menu, MessageSquare, User, X } from 'lucide-react';

import { SWIFTIE_LOGO } from '#/lib/images';
import { useLogOut } from '#/lib/auth-client';
import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar';
import { Button } from '#/components/ui/button';
// import { NotificationBell } from '#/components/shared/notification-bell';
import { ToggleThemeButton } from '#/components/shared/theme-button';


const NAV_ITEMS = [
    { to: "/customer", label: "Home", icon: Home },
    { to: "/customer/requests", label: "Requests", icon: LayoutList },
    { to: "/customer/inbox", label: "Inbox", icon: MessageSquare },
    { to: "/customer/notifications", label: "Notifications", icon: Bell },
    { to: "/customer/profile", label: "Profile", icon: User },
] as const;

export const Route = createFileRoute('/_protected/customer')({
    beforeLoad: ({ context }) => {
        if (context.user.role !== "customer") {
            throw redirect({ to: context.user.role === "artisan" ? "/artisan" : "/login" });
        }
    },
    component: CustomerLayout,
})

function CustomerLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const pathname = useLocation({ select: (location) => location.pathname });
    const activeItem = NAV_ITEMS.find((item) =>
        item.to === "/customer" ? pathname === item.to : pathname.startsWith(item.to)
    );
    const pageTitle = activeItem?.label !== "Home" ? activeItem?.label : "Dashboard";

    const {user} = Route.useRouteContext();
    const initials = String(user?.name ?? "U").split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
    const logout = useLogOut();

    return (
        <div className="min-h-screen bg-background flex">
            {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)}/>}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform 
                lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:z-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`
            }>
                <div className='flex flex-col h-full'>
                    <div className="flex items-center justify-between p-2.5 border-b border-border">
                        <div className="flex items-center gap-2">
                            <Link to="/customer">
                                <img src={SWIFTIE_LOGO} alt="Swiftie" className="h-10 w-auto" />
                            </Link>
                        </div>
                        <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md hover:bg-muted">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    {/* Naavbar */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {NAV_ITEMS.map((item) => {
                            return (
                                <Link key={item.to} to={item.to} onClick={() => setSidebarOpen(false)}
                                activeOptions={{ exact: item.to === "/customer"}} activeProps={{ className: "bg-primary text-primary-foreground"}}
                                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:bg-muted hover:text-foreground">
                                    <item.icon className="h-4 w-4" /> {item.label}
                                </Link>
                        )})}
                    </nav>
                    {/* User Profile */}
                    <div className="p-4 border-t border-border">
                        <div className="flex items-center gap-3 mb-4">
                            <Avatar>
                                <AvatarImage src={user?.image!} alt={user?.name ?? "User"} />
                                <AvatarFallback className="bg-primary text-primary-foreground">{initials}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{user?.name ?? "Guest"}</p>
                                <p className="text-xs text-muted-foreground">Customer</p>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full text-destructive hover:text-destructive" onClick={logout}>
                            <LogOut className="mr-2 h-4 w-4" /> Log Out
                        </Button>
                    </div>
                </div>
            </aside>
            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="sticky top-0 z-10 flex items-center justify-between px-4 md:px-6 py-3 bg-card border-b border-border">
                    <div className="flex items-start gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1 rounded-md hover:bg-muted">
                            <Menu className="h-5 w-5" />
                        </button>
                        {/* display dashboard */}
                        <div className='max-lg:hidden'>
                            <h1 className="text-lg font-semibold text-foreground">My {pageTitle}</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* <NotificationBell
                            notifications={notifications}
                            onMarkRead={(id) => markRead.mutate(id)}
                            onDelete={(id) => remove.mutate(id)}
                            viewAllHref="/customer/notifications"
                        /> */}
                        <ToggleThemeButton />
                    </div>
                </header>
                <main className="flex-1 p-4 md:p-6"><Outlet /></main>
            </div>
        </div>
    );
}
