import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
      },
      async authorize(credentials) {
        if (!credentials?.email || typeof credentials.email !== "string") return null;
        return { id: credentials.email, email: credentials.email, name: credentials.email.split("@")[0] };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {},
});
