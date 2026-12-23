import { useEffect, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Search, ShieldCheck, Star, Users } from 'lucide-react';
import { SkeletonCard } from '#/components/shared/ui-skeleton';
import { Card, CardContent } from '#/components/ui/card';
import { Button } from '#/components/ui/button';
import { PROMOTIONS } from '#/lib/constants';

const CATEGORY_FILTERS = [
    { id: "all", label: "All", slug: null },
    { id: "cleaning", label: "Cleaning", slug: "cleaning" },
    { id: "laundry", label: "Laundry", slug: "laundry" },
    { id: "repairs", label: "Repairs", slug: "repairs" },
    { id: "painting", label: "Painting", slug: "painting" },
    { id: "plumbing", label: "Plumbing", slug: "plumbing" },
    { id: "electrical", label: "Electrical", slug: "electrical" },
    { id: "satellite", label: "Satellite TV Installation", slug: "satellite" },
] as const;
type CategoryId = (typeof CATEGORY_FILTERS)[number]["id"];


export const Route = createFileRoute('/_protected/customer/')({
    component: RouteComponent,
})

function RouteComponent() {
    const { user } = Route.useRouteContext();

    const [searchQuery, setSearchQuery] = useState("");
    const [promoIndex, setPromoIndex] = useState(0);
    const heroRef = useRef<HTMLDivElement>(null);
    const autoScroll = useRef<ReturnType<typeof setInterval> | null>(null);
    const [activeCategory, setActiveCategory] = useState<CategoryId>("all");

    function scrollHero(dir: 1 | -1) {
        const el = heroRef.current;
        if (!el) return;
        el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
    }

  useEffect(() => {
        const el = heroRef.current;
        if (!el) return;

        function start() {
            stop();
            autoScroll.current = setInterval(() => {
                if (el!.scrollLeft + el!.clientWidth >= el!.scrollWidth - 10) {
                el!.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                el!.scrollBy({ left: el!.clientWidth, behavior: "smooth" });
                }
            }, 6000); // Auto-advance the hero every 6s
        }

        function stop() {
            if (autoScroll.current) clearInterval(autoScroll.current);
            autoScroll.current = null;
        }

        start();
        el.addEventListener("pointerenter", stop); // pause while the user hovers/touches it
        el.addEventListener("pointerleave", start);
        return () => {
            stop();
            el.removeEventListener("pointerenter", stop);
            el.removeEventListener("pointerleave", start);
        };
    }, []);

  // Track which slide is in view so the dots stay in sync when swiping.
  useEffect(() => {
        const el = heroRef.current;
        if (!el) return;
        const onScroll = () => setPromoIndex(Math.round(el!.scrollLeft / el!.clientWidth));
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
    }, []);
    

    return (
        <div className='flex-1 space-y-6'>
            <h1>{user.email}</h1>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl md:text-2xl xl:text-3xl font-bold mb-1">Find Trusted Artisans Near You</h1>
                        <p className="text-muted-foreground">Get quality services from verified professionals</p>
                    </div>
                    <Link to="/customer/requests/new">
                        <Button><Plus className="mr-2 h-4 w-4" />New Request</Button>
                    </Link>
                </div>

                {/* Location & Search */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input
                        type="text" placeholder="What service do you need?" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-card text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    </div>
                </div>
            </div>

            {/* Special Offers Banner — horizontally scrollable (swipe/scroll + arrows) */}
            <div className="relative group/hero">
                <div ref={heroRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
                    {PROMOTIONS.map((promo) => (<div key={promo.id} className={`relative h-64 w-full shrink-0 snap-center rounded-xl overflow-hidden ${promo.gradient}`}>
                        {/* Decorative circles */}
                        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10" />
                        <div className="absolute bottom-6 right-24 h-24 w-24 rounded-full bg-white/10" />
                        <div className="absolute top-8 right-1/3 h-14 w-14 rounded-full bg-white/5" />

                        <div className="absolute inset-0 flex items-center justify-between p-8">
                        <div className="relative z-10 max-w-md">
                            <h2 className="text-6xl text-white font-extrabold mb-2">{promo.title}</h2>
                            <h3 className="text-2xl text-white font-semibold uppercase tracking-wide mb-2">
                            {promo.subtitle}
                            </h3>
                            <p className="text-sm text-white/90 mb-5">{promo.description}</p>
                            <Link to={promo.linkTo}>
                            <Button variant="secondary" size="sm" className="bg-white text-black hover:bg-white/90 font-medium">
                                Shop Now <ArrowRight className="ml-1.5 h-4 w-4" />
                            </Button>
                            </Link>
                        </div>

                        <div className="relative hidden sm:flex items-center justify-center w-64 h-full">
                            <img
                            src={promo.image}
                            alt={promo.subtitle}
                            className="max-h-48 object-contain drop-shadow-2xl"
                            />
                        </div>
                        </div>
                    </div>))}
                </div>
                {/* Prev / next arrows */}
                <button type="button" onClick={() => scrollHero(-1)} aria-label="Previous offer"
                    className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/90 border border-border shadow-sm items-center justify-center hidden group-hover/hero:flex hover:bg-background"
                >
                    <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => scrollHero(1)} aria-label="Next offer"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/90 border border-border shadow-sm items-center justify-center hidden group-hover/hero:flex hover:bg-background"
                >
                    <ChevronRight className="h-5 w-5" />
                </button>

                {/* Dots indicator — jumps to the tapped slide */}
                <div className="flex justify-center gap-2 mt-4">
                    {PROMOTIONS.map((promo, idx) => ( <button
                        key={promo.id}
                        onClick={() => {
                            const el = heroRef.current;
                            if (el) el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
                        }}
                        aria-label={`Go to slide ${idx + 1}`} className={`h-2 rounded-full transition-all cursor-pointer ${idx === promoIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
                    />
                    ))}
                </div>
            </div>
            
            {/* Most Popular Services */}
            <div>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Most Popular Services</h3>
                <Link to="/customer/requests/new" className="text-sm text-primary hover:text-primary/80">View all</Link>
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-2 mb-6">
                {CATEGORY_FILTERS.map((category) => (
                <button key={category.id} type="button" onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                    activeCategory === category.id ? "bg-primary text-primary-foreground shadow-sm" : "border border-input bg-card text-muted-foreground hover:border-primary hover:text-foreground"
                    }`}
                >
                    {category.label}
                </button>
                ))}
            </div>
            {/* Provider cards */}
            {/* {filteredProviders.length === 0 ? (
                <Card className="p-8 text-center text-sm text-muted-foreground">
                    No artisan match your search. Try a different keyword or category.
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredProviders.map((provider) => (
                    <Link key={provider.id} href={`/customer/artisans/${provider.id}`} className="group">
                    <Card className="overflow-hidden hover:shadow-lg transition-all hover:border-primary cursor-pointer h-full">
                        <CardContent className="p-4 flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                            <img src={provider.image} alt={provider.service} className="w-10 h-10 object-contain" />
                        </div>
                        <h4 className="font-semibold text-sm mb-0.5 group-hover:text-primary transition-colors">
                            {provider.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-2">{provider.service}</p>
                        <div className="flex items-center gap-1 text-xs mb-2">
                            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400 shrink-0" />
                            <span className="font-medium">{provider.rating}</span>
                            <span className="text-muted-foreground/60">|</span>
                            <span className="text-muted-foreground">{provider.reviews} reviews</span>
                        </div>
                        <p className="text-xs font-semibold text-primary">
                            From {formatNaira(provider.priceFrom)}
                        </p>
                        </CardContent>
                    </Card>
                    </Link>
                ))}
                </div>
            )} */}
            </div>
            
            {/* Services You've Used - Recent Artisans */}
            {/* <div>
                <h3 className="text-xl font-semibold mb-4">Services You Have Used</h3>
                {requestsLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
                    </div>
                ) : requests.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        You haven't booked any services yet. Get started with a new request.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {requests.map((request) => {
                        const artisanName: string = request.artisanName ?? "Artisan";
                        const serviceName: string = request.service ?? "Service";
                        const to = `/customer/requests/${request.id}`;
                        return (
                        <Link key={request.id} to={to} className="group">
                            <Card className="overflow-hidden hover:shadow-lg transition-all hover:border-primary cursor-pointer h-full">
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                                    {artisanName.split(" ").map((n) => n[0]).join("").toUpperCase()}
                                </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-sm mb-1 truncate">{serviceName}</h4>
                                <p className="text-xs text-muted-foreground mb-1">by {artisanName}</p>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <span>{request.status}</span>
                                </div>
                                </div>
                            </CardContent>
                            </Card>
                        </Link>
                        );
                    })}
                    </div>
                )}
            </div> */}
            
            {/* Why Choose Swiftie */}
            <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                    <h3 className="font-semibold text-primary mb-4 text-lg">Why book with Swiftie?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-start gap-3">
                        <ShieldCheck className="h-6 w-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium mb-1">KYC Verified Artisans</p>
                            <p className="text-xs text-muted-foreground">All artisans are verified with government ID</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Users className="h-6 w-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium mb-1">Reputation-Based Matching</p>
                            <p className="text-xs text-muted-foreground">Top-rated artisans get matched first</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Star className="h-6 w-6 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium mb-1">Transparent Pricing</p>
                            <p className="text-xs text-muted-foreground">No hidden fees, pay only when job starts</p>
                        </div>
                    </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
