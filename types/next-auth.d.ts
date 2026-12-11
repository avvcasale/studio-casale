import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    role: "admin";
  }

  interface Session {
    user: {
      id: string;
      role: "admin";
    } & NonNullable<Session["user"]>;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "admin";
  }
}
