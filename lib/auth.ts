import { sendCustomEmail } from "@/app/auth/utils/send-custom-email";
import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins"
import { Pool } from "pg";

export const auth = betterAuth({
    appName: "JulioAuth",
    plugins: [
        twoFactor()
    ],
    database: new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: false
    }),
    // Email Provider
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        autoSignIn: false
    },
    emailVerification: {
        sendOnSignIn: true,
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url }) => {
            await sendCustomEmail(user, url);
        }
    },
    // Social Providers
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string
        },
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            overrideUserInfoOnSignIn: true
        }
    },
});