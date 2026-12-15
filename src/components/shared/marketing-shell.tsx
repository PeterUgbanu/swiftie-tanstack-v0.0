import { Link, useLocation } from '@tanstack/react-router';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

import { APPLE_ICON, GOOGLE_PLAY_ICON, SWIFTIE_LOGO, SWIRLE } from '#/lib/images';
import { Button } from '#/components/ui/button';
import { ToggleThemeButton } from '#/components/shared/theme-button';
import { Footer } from '#/components/shared/footer';


interface CompanyNavItem {
    to: string
    label: string
    exact?: boolean
    onClick?: () => void
}

const NAV_ITEMS = [
    { to: '/', label: 'Home', exact: true },
    { to: '/services', label: 'Services' },
    { to: '/join', label: 'Join Swiftie' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/waitlist', label: 'Join Waitlist' },
] as const;

function NavItem({ to, label, exact, onClick }: CompanyNavItem) {
    const location = useLocation()
    const isActive = exact ? location.pathname === to : location.pathname === to

    return (
        <Link
            to={to}
            onClick={onClick}
            className={`cursor-pointer font-semibold md:text-lg xl:text-xl hover:text-primary px-2.5 transition-colors ${
                isActive ? 'text-(--primary-orange)' : 'text-foreground'
            }`}
        >
            {label}
        </Link>
    )
}

function Navbar() {
    const [openMenu, setMenuOpen] = useState(false)

    return (
        <nav className="relative flex flex-col py-6">
            <div className="flex items-center justify-between mb-8 px-6 md:px-12">
                <div className="flex items-center gap-2 cursor-pointer">
                    <Link to="/">
                        <img src={SWIFTIE_LOGO} alt="swiftie africa logo" className="h-12 md:h-16 w-auto" />
                    </Link>
                </div>
                <div className="hidden lg:flex gap-4 items-center">
                    {NAV_ITEMS.map((item) => (
                        <NavItem key={item.to} {...item} />
                    ))}
                </div>
                <div className="hidden xl:block">
                    <Button asChild>
                        <Link to="/login">Get Started</Link>
                    </Button>
                </div>
                <div className="flex items-center gap-2">
                    <ToggleThemeButton />
                    <div onClick={() => setMenuOpen(!openMenu)}
                        className="w-8 h-8 bg-(--primary-orange) lg:hidden rounded-full p-2 flex items-center justify-center cursor-pointer"
                    >
                        {openMenu ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
                    </div>
                </div>
            </div>

            {openMenu && (
                <div className="absolute bg-background z-50 w-full top-18 flex flex-col gap-4 flex-1 px-8 md:px-16 py-6 lg:hidden">
                    {NAV_ITEMS.map((item) => (
                        <NavItem key={item.to} {...item} onClick={() => setMenuOpen(false)} />
                    ))}
                    <div>
                        <Button asChild>
                            <Link to="/login">Get Started</Link>
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    )
}

function CTASection() {
    return (
        <section className="py-10 md:py-14 mt-16 overflow-hidden relative purple-gradient flex flex-col items-center text-white">
            <div className="absolute w-12 sm:w-20 md:w-28 -left-1 top-0">
                <img src={SWIRLE} alt="CTA swirle" className="w-full" />
            </div>
            <div className="flex flex-col gap-4 items-center justify-center px-6 text-center">
                <div className="sm:flex items-center font-bold text-xl sm:text-2xl md:text-3xl gap-4">
                    <p>Want to schedule a service? </p>
                    <Button asChild className='my-3 text-xl'>
                        <Link to="/login">Get Started</Link>
                    </Button>
                </div>
                
                <div className='flex gap-4'>
                    <div className="bg-(--playstore-button-bg) min-w-20 w-full max-w-60 flex items-center gap-4 p-2 sm:p-3 rounded-lg border-2 border-white">
                        <div className="w-8 sm:w-10">
                            <img src={GOOGLE_PLAY_ICON} alt="play or app store icon" className="object-contain w-8 sm:w-10" />
                        </div>
                        <p className="text-xs sm:text-sm text-[#F8F7F7]">Get it on <br /><span className="font-semibold">Google Play</span></p>
                    </div>
                    <div className="bg-(--playstore-button-bg) min-w-40 w-full max-w-60 flex items-center gap-4 p-2 sm:p-3 rounded-lg border-2 border-white">
                        <div className="w-8 sm:w-10">
                            <img src={APPLE_ICON} alt="play or app store icon" className="object-contain w-8 sm:w-10" />
                        </div>
                        <p className="text-xs sm:text-sm text-[#F8F7F7]">Get it on <br /><span className="font-semibold">AppStore</span></p>
                    </div>
                </div>
            </div>
        </section>
    )
}

function BottomNavLinks() {
    return (
        <div className="border-y border-border mt-16 py-8">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                    {NAV_ITEMS.map((item) => (
                        <NavItem key={item.to} {...item} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <CTASection />
            <BottomNavLinks />
            <Footer />
        </div>
    )
}