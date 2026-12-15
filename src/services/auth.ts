import { auth } from "#/lib/auth";


export const authService = {
    async getSession(headers: Headers) {
        return auth.api.getSession({ headers })
    },
}
