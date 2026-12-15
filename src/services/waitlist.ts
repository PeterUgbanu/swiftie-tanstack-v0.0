import { randomBytes } from "node:crypto";
import { db } from "#/lib/config";
import { AppError } from "#/lib/error";
import { generateReferralCode } from "#/lib/utils";
import { waitlistRepository } from "#/repository";
import type { InsertWaitlist } from "#/schema/validators";


export const waitlistService = {
    create: async function(data: InsertWaitlist) {
        return db.transaction(async(tx) => {
            const existingUser = await waitlistRepository.findByEmail(tx, data.email);
            if (existingUser) {
                throw AppError.conflict("Email is already registered");
            }

            const result = await waitlistRepository.create(tx, {
                ...data, 
                verification_token: randomBytes(32).toString("hex"),
                referral_code: generateReferralCode()
            });

            console.log(`CALL: http://localhost:3000/api/v0/waitlist/${result.verification_token}`);
            return result;
        });
    },

    verify: async function({ token }: { token: string }) {
        return db.transaction(async(tx) => {
            const user = await waitlistRepository.findAndUpdateByToken(tx, token, {
                is_verified: true, verification_token: null
            });

            if (!user) throw AppError.notFound();
            if (user.referrer_code) {
                const referrer = await waitlistRepository.findByReferralCode(tx, user.referrer_code);
                if (referrer) {
                    await waitlistRepository.incrementReferralCount(tx, referrer.id);
                }
            }
            return user;
        })
    },

    getAll: async function(page = 1, limit = 10) {
        return db.transaction(async(tx) => {
                const offset = (page - 1) * limit;
                const data = await waitlistRepository.findAll(tx, {limit, offset});
                const total = await waitlistRepository.countAll(tx);

                return {
                    data,
                    pagination: {
                        page, limit, total, totalPages: Math.ceil(total / limit),
                        hasNextPage: page * limit < total, hasPreviousPage: page > 1,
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
