import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authConfig = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const secret = process.env.AUTH_SECRET;
        if (!secret) {
          throw new Error("AUTH_SECRET non è impostata nell'ambiente.");
        }

        const [
          { getClientIp, hashClientIp },
          { clearAdminLoginAttempts, reserveAdminLoginAttempt },
        ] = await Promise.all([
          import("@/lib/admin-login-policy"),
          import("@/lib/admin-login-rate-limit"),
        ]);
        const rateLimitKey = hashClientIp(
          getClientIp(request.headers),
          secret,
        );
        const rateLimit = await reserveAdminLoginAttempt(rateLimitKey);
        if (!rateLimit.allowed) return null;

        const email = credentials?.email;
        const password = credentials?.password;
        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        const { authenticateAdmin } = await import("@/lib/authenticate-admin");
        const admin = await authenticateAdmin(email, password);
        if (admin) await clearAdminLoginAttempts(rateLimitKey);
        return admin;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = "role" in user && user.role === "admin" ? "admin" : undefined;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as "admin";
      }
      return session;
    },
    authorized({ auth, request }) {
      if (
        request.nextUrl.pathname.startsWith("/admin") &&
        request.nextUrl.pathname !== "/admin/login"
      ) {
        return Boolean(auth?.user && auth.user.role === "admin");
      }
      return true;
    },
  },
} satisfies NextAuthConfig;
