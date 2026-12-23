import { mutationOptions } from "@tanstack/react-query";
import { setUserRole } from "#/actions";
import { callServerFn } from "#/lib/error";
import type { SetUserRole } from "#/schema/validators";


export const setUserRoleMutation = mutationOptions({
    mutationKey: ["user", "assign-role"],
    mutationFn: (data: SetUserRole) => callServerFn(setUserRole, data),
});
