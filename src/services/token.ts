
import { randomBytes } from "node:crypto";
import { db, type DatabaseOrTransaction } from "#/lib/config";
import { AppError } from "#/lib/error";
import { tokenRepository } from "#/repository";
import type { CreateToken, TokenPurpose, TokenReferenceTable } from "#/schema";

export const tokenService = {
    create: async function(tx: DatabaseOrTransaction, data: CreateToken & { minutes: number }) {
        return tokenRepository.create(tx, {
            token: randomBytes(32).toString("hex"),
            purpose: data.purpose,
            referenceTable: data.referenceTable,
            referenceId: data.referenceId,
            expires_at: new Date(Date.now() + data.minutes * 60 * 1000),
        });
    },

    verify: async function(token: string, purpose: TokenPurpose, tx: DatabaseOrTransaction = db) {
        const existingToken = await tokenRepository.findByToken(tx, token);
        if (!existingToken) throw AppError.notFound();
        if (existingToken.purpose !== purpose) throw AppError.badRequest("Purpose mistmatch");
        if (existingToken.expires_at <= new Date()) {
            await tokenRepository.deleteById(tx, existingToken.id);
            throw AppError.badRequest("Expired resources")
        };

        return existingToken;
    },

    getById: async function(id: number, tx: DatabaseOrTransaction = db) {
        return tokenRepository.findById(tx, id);
    },

    getByToken: async function(token: string, tx: DatabaseOrTransaction = db) {
        return tokenRepository.findByToken(tx, token);
    },

    getByPurpose: async function(purpose: TokenPurpose, tx: DatabaseOrTransaction = db) {
        return tokenRepository.findByPurpose(tx, purpose);
    },

    getByReferenceTable: async function(referenceTable: TokenReferenceTable, tx: DatabaseOrTransaction = db) {
        return tokenRepository.findByReferenceTable(tx, referenceTable);
    },

    getByReferenceId: async function(referenceId: number, tx: DatabaseOrTransaction = db) {
        return tokenRepository.findByReferenceId(tx, referenceId);
    },

    getExpired: async function(tx: DatabaseOrTransaction = db) {
        return tokenRepository.findExpired(tx);
    },

    deleteById: async function(id: number, tx: DatabaseOrTransaction = db) {
        return tokenRepository.deleteById(tx, id);
    },

    deleteExpired: async function(tx: DatabaseOrTransaction = db) {
        return tokenRepository.deleteExpired(tx);
    },
};
