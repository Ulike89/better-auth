import { twoFactorClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.BETTER_AUTH_URL,
    plugins: [
        twoFactorClient({
            onTwoFactorRedirect({ twoFactorMethods }) {
                window.location.href = "/auth/two-factor"
            },
            // twoFactorPage: "/auth/two-factor"
        })
    ]
})