import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/db"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google"
import AzureAD from "next-auth/providers/azure-ad"
import bcrypt from "bcryptjs"
import { UserRole } from "@/types/role"
import { authConfig } from "@/auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    Google,
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        })

        if (!user || !user.password) {
          return null
        }

        const isCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (!isCorrect) {
          return null
        }

        return user
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.role = (user as any).role
        token.organizationId = (user as any).organizationId
      }

      if (trigger === "update" && session) {
        token = { ...token, ...session }
      }

      return token
    },
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub
        session.user.role = token.role as UserRole
        (session.user as any).organizationId = token.organizationId as string | null | undefined
      }
      return session
    }
  },
  events: {
    async createUser({ user }) {
      if (user.email) {
        const domain = user.email.split('@')[1]
        const org = await prisma.organization.findUnique({
          where: { domain }
        })
        if (org) {
          await prisma.user.update({
            where: { id: user.id },
            data: {
              organizationId: org.id,
              role: 'USER'
            }
          })
        }
      }
    }
  },
  pages: {
    signIn: "/login",
  }
})