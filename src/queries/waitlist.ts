import { queryOptions } from "@tanstack/react-query";
import { getWaitlistLeaderboard } from "#/actions";
import { callServerFn } from "#/lib/error";


export const waitlistLeaderboardQuery = (page = 1, limit = 10) => queryOptions({
    queryKey: ["waitlist", "leaderboard", page, limit],
    queryFn: () => callServerFn(getWaitlistLeaderboard, { page, limit }),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
});
