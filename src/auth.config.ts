import Credentials from "next-auth/providers/credentials";

import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    providers: [
        Credentials({
            async authorize(credentials) {
                return null;
            }
        })
    ],
    session: { strategy: "jwt" },
} satisfies NextAuthConfig;
