import { createServerFn } from "@tanstack/react-start";
import { safeHandler } from "#/lib/error";
import { userService } from "#/services";
import { setUserRoleSchema } from "#/schema/validators";
import { ensureSession } from "./auth";

export const setUserRole = createServerFn({ method: "POST" })
    .validator(setUserRoleSchema)
    .handler(async ({ data }) => safeHandler(async () => {
        const session = await ensureSession();
        return userService.setRole(session.user.id, data.role);
    }));
