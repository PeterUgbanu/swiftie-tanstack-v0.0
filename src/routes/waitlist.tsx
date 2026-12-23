import { z } from 'zod/v4';
import { toast } from 'sonner';
import { useEffect, useMemo, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, ChevronLeft, ChevronRight, Frown, Search } from 'lucide-react';

import { cn } from '#/lib/utils';
import { HERO_IMAGE } from '#/lib/images';
import { getErrorMessage } from '#/lib/error';
import { NIGERIAN_STATES } from '#/lib/constants';
import { joinWaitlistMutation } from '#/mutations';
import { waitlistLeaderboardQuery } from '#/queries';

import { Input } from '#/components/ui/input';
import { Label } from '#/components/ui/label';
import { Button } from '#/components/ui/button';
import { MarketingShell } from '#/components/shared/marketing-shell';
import { ScrollUpButton } from '#/components/shared/scrollup-button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/ui/select';


export const Route = createFileRoute('/waitlist')({
    validateSearch: z.object({referrer: z.string().regex(/^[A-Za-z0-9]{8}$/).optional().catch(undefined)}),
    component: WaitlistPage
})

function WaitlistPage() {
    const { referrer } = Route.useSearch();

    const [step, setStep] = useState<'form' | 'success'>('form');
    const [nickname, setNickname] = useState('');
    const [email, setEmail] = useState('');
    const [state, setState] = useState('');
    const [country, setCountry] = useState('Nigeria');
    const [referrerCode, setReferrerCode] = useState('');
    const [referralCode, setReferralCode] = useState<string|null>();
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const limit = 10;

    useEffect(() => {
        setReferrerCode(referrer?.toUpperCase() ?? '');
    }, [referrer]);
    

    const queryClient = useQueryClient();
    const joinMutation = useMutation({
        ...joinWaitlistMutation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["waitlist", "leaderboard"] })
        },
        onError: (error) => {
            const errorMessage = getErrorMessage(error);
            toast.error(errorMessage); setError(errorMessage)
        }
    });
    const isLoading = joinMutation.isPending;

    const handleFormSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault(); setError(null);
        if (!nickname || !email || !state) return;

        const result = await joinMutation.mutateAsync({
            email, nickname, state, country, referrer_code: referrerCode || undefined
        });
        setReferralCode(result.referral_code); setStep("success");
    };

    
    const { data: leaderBoardData } = useQuery(waitlistLeaderboardQuery(page, limit));
    const entries = leaderBoardData?.data ?? [];
    const pagination = leaderBoardData?.pagination ?? { 
        page: 1, 
        limit, 
        total: 0, 
        totalPages: 0, 
        hasNextPage: false, 
        hasPreviousPage: false 
    };
    const rankedEntries = entries.map((entry, index: number) => ({
        ...entry, 
        rank: (pagination.page - 1) * pagination.limit + index + 1
    }));

    const filteredLeaderboard = useMemo(() => {
        return rankedEntries.filter((e) => e.nickname.toLowerCase().includes(search.toLowerCase()));
    }, [rankedEntries, search]);

    const goToPage = (p: number) => {
        if (p >= 1 && p <= pagination.totalPages) setPage(p);
    };

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const total = pagination.totalPages;
        const current = pagination.page;
        const maxVisible = 5;

        if (total <= maxVisible) {
            for (let i = 1; i <= total; i++) pages.push(i);
        } else {
            pages.push(1);
            if (current > 3) pages.push('...');
            const start = Math.max(2, current - 1);
            const end = Math.min(total - 1, current + 1);
            for (let i = start; i <= end; i++) pages.push(i);
            if (current < total - 2) pages.push('...');
            pages.push(total);
        }
        return pages;
    };

    const handleShare = async () => {
        if (!referralCode) return;
        const url = new URL(`/waitlist?referrer=${referrerCode}`, window.location.origin);
        url.searchParams.set('referrer', referralCode);

        try {
            const shareData = {
                title: "Join Swiftie's Waitlist",
                text: "Join Swiftie's waitlist using my referral link!",
                url: url.toString(),
            };
            if (navigator.share) {
                await navigator.share(shareData);
            }
            await navigator.clipboard.writeText(shareData.url);
            toast.success('Referral link copied!', { description: 'Share it with your friends.' })
        } catch (error) {
            if (error instanceof Error && error.name !== 'AbortError') {
                console.error('Unable to share referral link:', error);
            }
            toast.error('Unable to share referral link.');
        } finally {
            return;
        }
    };

    return (
        <MarketingShell>
            <section className="px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Coming Soon
                            </div>
                            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight">
                                Get Skilled Workers at Your{' '}
                                <span className="orange-text-gradient">Fingertips</span>
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground">
                                Swiftie connects you with verified artisans near you — cleaners, painters,
                                plumbers, electricians, technicians, and more. Request a service, set your
                                budget, and get matched in minutes.
                            </p>

                            {step === "form" && (
                                <form onSubmit={handleFormSubmit} className="space-y-4 max-w-md">
                                    <div>
                                        <Label htmlFor="waitlist-email">Email Address</Label>
                                        <Input
                                            id="waitlist-email" type="email" placeholder="Enter your e-mail" value={email}
                                            onChange={(e) => setEmail(e.target.value)} required className="h-12 text-base mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="nickname">Nickname</Label>
                                        <Input
                                            id="nickname" type="text" placeholder="Enter Nickname" value={nickname}
                                            onChange={(e) => setNickname(e.target.value)} required className="h-12 text-base mt-1"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label htmlFor="country">Country</Label>
                                            <Select onValueChange={(value) => setCountry(value)}>
                                                <SelectTrigger className="h-12 text-base mt-1 w-full">
                                                    <SelectValue placeholder="Select country" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Nigeria">Nigeria</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label htmlFor="state">State</Label>
                                            <Select onValueChange={(value) => setState(value)}>
                                                <SelectTrigger className="h-12 text-base mt-1 w-full">
                                                    <SelectValue placeholder="Select state" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {NIGERIAN_STATES.map((s) => (
                                                        <SelectItem key={s} value={s}>{s}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div>
                                        <Label htmlFor="referral">Referrer Code (Optional)</Label>
                                        <Input
                                            id="referral" type="text" placeholder="Enter referral code if you have one"
                                            value={referrerCode} onChange={(e) => setReferrerCode(e.target.value)} className="h-12 text-base mt-1"
                                        />
                                    </div>
                                    {error && (
                                        <div className="text-sm text-destructive">{error}</div>
                                    )}
                                    <Button type="submit" size="lg" className="w-full h-12" disabled={isLoading}>
                                        {isLoading ? "Processing..." : "Join the wait-list"}
                                    </Button>
                                </form>
                            )}

                            {step === "success" && (
                                <div className="space-y-6 max-w-md">
                                    <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 p-6 rounded-lg">
                                        <div className="flex items-start gap-3">
                                            <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 shrink-0 mt-1" />
                                            <div className="text-left">
                                                <p className="text-base font-semibold text-green-900 dark:text-green-100 mb-2">
                                                    Congratulations!
                                                </p>
                                                <p className="text-sm text-green-800 dark:text-green-200 mb-3">
                                                    You have successfully joined Swiftie's wait-list. When it launches, you will be specifically informed!
                                                </p>
                                                <p className="text-xs text-green-700 dark:text-green-300">
                                                    Refer others to join our waitlist and stand a chance to win an iPhone13 Pro Max or other prizes.
                                                </p>
                                                <p className="text-xs text-green-700 dark:text-green-300">
                                                    Your referral count will increase as soon as your referral verifies their registration.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    { referralCode && (
                                        <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                                            <p className="text-sm text-muted-foreground mb-2">Your referral code:</p>
                                            <div className="flex items-center gap-2">
                                                <code className="flex-1 bg-background border border-border rounded px-3 py-2 text-sm">
                                                    {referralCode}
                                                </code>
                                                <Button size="sm" onClick={handleShare}>Share</Button>
                                            </div>
                                        </div>
                                    )}
                                    
                                </div>
                            )}

                        </div>

                        <div className="relative flex items-center justify-center">
                            <img src={HERO_IMAGE} alt="Swiftie hero" className="object-contain w-full max-w-md md:max-w-lg" />
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="p-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-10">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">Waitlist Leaderboard</h2>
                            <p className="text-muted-foreground mt-2">Top referrers and early supporters</p>
                        </div>
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search nickname..."
                                value={search}
                                className="pl-10"
                                disabled={rankedEntries.length===0}
                                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-sm text-muted-foreground border-b border-border  flex items-center">
                                    <th className="pb-3 font-medium flex-1">#</th>
                                    <th className="pb-3 font-medium flex-1">Nickname</th>
                                    <th className="pb-3 font-medium flex-1">State</th>
                                    <th className="pb-3 font-medium flex-1">Referrals</th>
                                    <th className="pb-3 font-medium flex-1">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredLeaderboard.map((entry) => (
                                    <tr key={entry.id} className="border-b border-border hover:bg-muted/50 transition-colors flex items-center">
                                        <td className="py-4 flex-1 text-xs sm:text-base">
                                            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                                                entry.rank === 1 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" :
                                                entry.rank === 2 ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" :
                                                entry.rank === 3 ? "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400" :
                                                "bg-muted text-muted-foreground"
                                            }`}>
                                                {entry.rank}
                                            </span>
                                        </td>
                                        <td className="py-4 flex-1 text-xs sm:text-base">{entry.nickname}</td>
                                        <td className="py-4 flex-1 text-xs sm:text-base">{entry.state}</td>
                                        <td className="py-4 flex-1 text-xs sm:text-base">{entry.referral_count}</td>
                                        <td className="py-3 flex-1 text-xs sm:text-base">
                                            {[1, 2].includes(entry.rank) ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 font-medium">
                                                    {entry.rank === 1 ? "iPhone 13 Pro Max" : "Backpack"}
                                                </span>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">...</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {rankedEntries.length === 0 && (
                        <div className="p-12 text-center mt-10">
                            <Frown className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                            <p className="font-semibold mb-1">No users in waitlist learderboard</p>
                            <p className="text-sm text-muted-foreground">Try joining today and stand a chance to win amazing prices</p>
                        </div>
                    )}

                    {filteredLeaderboard.length === 0 && rankedEntries.length !== 0 && (
                        <div className="p-12 text-center mt-10">
                            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                            <p className="font-semibold mb-1">No users found</p>
                            <p className="text-sm text-muted-foreground">Try searching for a different nickname</p>
                        </div>
                    )}

                    {
                        search !== "" && rankedEntries.length !== 0 && (
                        <p className="text-sm text-muted-foreground mt-4 text-center">
                            {filteredLeaderboard.length} {filteredLeaderboard.length === 1 ? "user" : "users"} found
                        </p>
                    )}
                    

                    {pagination.totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-6">
                            <Button
                                variant="outline" size="sm" onClick={() => goToPage(pagination.page - 1)}
                                disabled={pagination.page === 1} className="px-2"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>

                            {getPageNumbers().map((pageNum, index) => (
                                <Button
                                    key={index} variant={pageNum === pagination.page ? "default" : "outline"} size="sm"
                                    onClick={() => typeof pageNum === "number" && goToPage(pageNum)} disabled={pageNum === "..."}
                                    className={cn("min-w-9", pageNum === "..." && "cursor-default bg-transparent border-transparent")}
                                >
                                    {pageNum}
                                </Button>
                            ))}

                            <Button
                                variant="outline" size="sm" onClick={() => goToPage(pagination.page + 1)}
                                disabled={pagination.page === pagination.totalPages} className="px-2"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <ScrollUpButton />
        </MarketingShell>
    );
}
