import { mutationOptions } from "@tanstack/react-query";
import { joinWaitlist } from "#/actions";
import type { InsertWaitlist } from "#/schema/validators";
import { callServerFn } from "#/lib/error";

export const joinWaitlistMutation = mutationOptions({
    mutationKey: ["waitlist", "join"],
    mutationFn: (data: InsertWaitlist) => callServerFn(joinWaitlist, data),
});
