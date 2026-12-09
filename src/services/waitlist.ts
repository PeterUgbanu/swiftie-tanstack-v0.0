import { db } from "#/lib/config";
import { AppError } from "#/lib/error";
import { generateReferralCode } from "#/lib/utils";
import { waitlistRepository } from "#/repository";
import type { InsertWaitlist } from "#/schema";


export const waitlistService = {
    create: async function(data: InsertWaitlist) {
        return db.transaction(async (tx) => {
            const { referrer_code, ...userData } = data;

            const existingUser = await waitlistRepository.findByEmail(tx, userData.email);
            if (existingUser) {
                throw AppError.conflict("Email is already registered");
            }
            if (referrer_code) {
                const referrer = await waitlistRepository.findByReferralCode(tx, referrer_code);
                if (referrer) {
                    await waitlistRepository.incrementReferralCount(tx, referrer.id);
                }
            }
            return waitlistRepository.create(tx, {...userData, referral_code: generateReferralCode()});
    })},

    getAll: async function(page = 1, limit = 10) {
        return db.transaction(async (tx) => {
                const offset = (page - 1) * limit;
                const data = await waitlistRepository.findAll(tx, {limit, offset});
                const total = await waitlistRepository.countAll(tx);

                return {
                    data,
                    pagination: {
                        page,
                        limit,
                        total,
                        totalPages: Math.ceil(total / limit),
                        hasNextPage: page * limit < total,
                        hasPreviousPage: page > 1,
                    },
                };
            },
            {
                isolationLevel: "repeatable read",
                accessMode: "read only",
            }
        );
    },
};
