import { db } from "#/lib/config";
import { AppError } from "#/lib/error";
import { userRepository } from "#/repository";

export const userService = {
    setRole: async function(userId: string, role: "customer" | "artisan") {
        const result = await userRepository.setRole(db, userId, role);
        if (!result) {
            const existingUser = await userRepository.findById(db, userId);
            if (!existingUser) throw AppError.notFound("User not found.");
            throw AppError.conflict("User role has already been assigned.");
        }

        return result;
    },
};
