import { useState } from "react";
import { Bell, Trash2, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Notification } from "#/lib/types/shared";

const TYPE_DOT_COLORS: Record<string, string> = {
    booking: "bg-blue-500",
    payment: "bg-purple-500",
    message: "bg-green-500",
    promo: "bg-orange-500",
    system: "bg-gray-400",
};

interface NotificationBellProps {
    notifications: Notification[];
    onMarkRead: (id: string) => void;
    onDelete: (id: string) => void;
    viewAllHref: string;
}


export function NotificationBell(props: NotificationBellProps) {
    const [open, setOpen] = useState(false);
    const unreadCount = props.notifications.filter((n) => !n.read).length;
    const recent = [...props.notifications].slice(0, 5);

    return (
        <div className="relative">
        <button type="button" aria-label="Notifications" onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-full hover:bg-muted cursor-pointer" >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                </span>
            )}
        </button>

        {open && (
            <>
                {/* Click-away overlay */}
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

                {/* Dropdown panel */}
                <div className="absolute right-0 mt-2 z-50 w-96 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-card shadow-lg overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                        <p className="font-semibold text-sm">Notifications</p>
                        <span className="text-xs text-muted-foreground">
                            {unreadCount} unread
                        </span>
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-border/60">
                    {recent.length === 0 ? (
                        <div className="p-6 text-center text-sm text-muted-foreground">
                        No notifications yet.
                        </div>
                    ) : (
                        recent.map((notif) => (
                        <div key={notif.id}
                            className={`flex items-start gap-3 px-4 py-3 hover:bg-muted/50 transition-colors ${!notif.read && "bg-primary/5"}`}>
                            <span
                            className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${TYPE_DOT_COLORS[notif.type] ?? "bg-gray-400"}`} />
                            <button type="button" className="flex-1 min-w-0 text-left cursor-pointer"
                            onClick={() => {
                                if (!notif.read) props.onMarkRead(notif.id);
                                setOpen(false);
                            }}
                            title={notif.read ? notif.title : "Mark as read and view all"}>
                                <p className="text-sm font-medium truncate">{notif.title}</p>
                                <p className="text-xs text-muted-foreground line-clamp-2">{notif.body}</p>
                                <p className="text-[10px] text-muted-foreground mt-1">
                                    {new Date(notif.createdAt).toLocaleString("en-US", {
                                        month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
                                    })}
                                </p>
                            </button>
                            <div className="flex flex-col gap-1">
                                {!notif.read && (
                                    <button type="button" aria-label="Mark as read" onClick={() => props.onMarkRead(notif.id)}
                                    className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer">
                                        <Check className="h-3.5 w-3.5" />
                                    </button>
                                )}
                                <button type="button" aria-label="Delete notification" onClick={() => props.onDelete(notif.id)}
                                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-destructive cursor-pointer">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>
                        ))
                    )}
                    </div>

                    <Link to={props.viewAllHref} onClick={() => setOpen(false)}
                        className="block px-4 py-3 text-center text-sm font-medium text-primary hover:bg-muted/50 border-t border-border"
                    >
                    View all notifications
                    </Link>
                </div>
            </>
        )}
        </div>
    );
}
