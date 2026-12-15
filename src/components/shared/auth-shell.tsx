import { MARKETING_BROADCAST, FORGET_PASSWORD, SWIFTIE_LOGO } from "#/lib/images"
import { Link } from "@tanstack/react-router"
import { ToggleThemeButton } from "./theme-button"

interface AuthShellProps {
    image: "broadcast" | "forget-password"
    children: React.ReactNode
}

export function AuthShell({ image, children }: AuthShellProps) {
    const marketingImage = image === "forget-password" ? FORGET_PASSWORD : MARKETING_BROADCAST
    return (
        <div className="flex min-h-screen items-stretch">
            <div className="hidden lg:flex w-[40%] flex-col items-center justify-between bg-background dark:bg-dark1 py-8 px-10">
                <Link to="/" className="self-start flex-1">
                    <img src={SWIFTIE_LOGO} alt="Swiftie" className="h-11 w-auto"/>
                </Link>
                <div className="flex-1">
                    <div className="w-full max-w-md my-8">
                        <img src={marketingImage} alt="marketing" className="h-auto w-full"/>
                    </div>
                    <p className="text-sm text-muted-foreground text-center w-full">
                        Get skilled artisans at your fingertips — anywhere, anytime.
                    </p>
                </div>
                <div className="flex-1"></div>
            </div>

            <div className="relative flex min-h-screen w-full flex-col lg:w-[60%] bg-secondary">
                <header className="flex items-center justify-between px-6 py-4 lg:hidden">
                    <Link to="/" className="flex items-center gap-2">
                        <img src={SWIFTIE_LOGO} alt="Swiftie" className="h-9 w-auto"/>
                    </Link>
                    <ToggleThemeButton />
                </header>

                {/* Theme toggle floats top-right on desktop */}
                <div className="hidden lg:flex justify-end px-6 pt-4 absolute right-0 top-0 z-10">
                    <ToggleThemeButton />
                </div>

                <main className="flex flex-1 items-start justify-center px-4 pb-10 lg:items-center">
                    <div className="w-full max-w-lg">{children}</div>
                </main>
            </div>
        </div>
    );
}

export function AuthMobileImage({ image }: Omit<AuthShellProps, 'children'>) {
    const marketingImage = image === "forget-password" ? FORGET_PASSWORD : MARKETING_BROADCAST
    return (
        <div className="lg:hidden mx-auto mb-8 w-full max-w-sm">
            <img src={marketingImage} alt="marketing" className="h-auto w-full"/>
        </div>
    );
}
