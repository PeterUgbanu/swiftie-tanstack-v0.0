import { randomBytes } from "node:crypto";
import { db } from "#/lib/config";
import { AppError } from "#/lib/error";
import { generateReferralCode } from "#/lib/utils";
import { tokenRepository, waitlistRepository } from "#/repository";
import type { InsertWaitlist } from "#/schema";


export const waitlistService = {
    create: async function(data: InsertWaitlist) {
        return db.transaction(async(tx) => {
            const existingUser = await waitlistRepository.findByEmail(tx, data.email);
            if (existingUser) {
                throw AppError.conflict("Email is already registered");
            }

            const result = await waitlistRepository.create(tx, {
                ...data, 
                referral_code: generateReferralCode()
            });

            const token = await tokenRepository.create(tx, {
                token: randomBytes(32).toString("hex"),
                purpose: "email-verification",
                referenceTable: "waitlist",
                referenceId: result.id,
                expires_at: new Date(Date.now() + 60 * 60 * 1000),
            });

            console.log(`CALL: http://localhost:3000/api/v0/waitlist/${token.token}`);
            return result;
        });
    },

    verify: async function({ token }: { token: string }) {
        return db.transaction(async(tx) => {
            const result = await tokenRepository.findByToken(tx, token);
            if (!result) throw AppError.notFound();
            if (result.purpose !== "email-verification") throw AppError.badRequest("Purpose mistmatch");
            if (result.expires_at <= new Date()) {
                throw AppError.badRequest("Expired resources")
            };

            const user = await waitlistRepository.findAndUpdateById(tx, result.referenceId, {is_verified: true});
            if (!user) {
                throw AppError.notFound();
            }
            if (user.referrer_code) {
                const referrer = await waitlistRepository.findByReferralCode(tx, user.referrer_code);
                if (referrer) {
                    await waitlistRepository.incrementReferralCount(tx, referrer.id);
                }
            }
            await tokenRepository.deleteById(tx, result.id);
            return result;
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
