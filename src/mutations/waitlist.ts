import { mutationOptions } from "@tanstack/react-query";
import { joinWaitlist } from "#/actions";


export const joinWaitlistMutation = mutationOptions({
    mutationKey: ["waitlist", "join"],
    mutationFn: (data: {
        email: string;
        nickname: string;
        state: string;
        country: string;
        referrer_code?: string;
    }) => joinWaitlist({ data }),
});
