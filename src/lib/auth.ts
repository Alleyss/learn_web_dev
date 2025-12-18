import prismadb from "@/lib/prismadb";
import bcrypt from "bcryptjs";
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
                isRegister: { label: "Register", type: "hidden" },
                name: { label: "Name", type: "hidden" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Invalid credentials");
                }

                const isRegister = credentials?.isRegister === "true";

                if (isRegister) {
                    // Registration Logic
                    const existingUser = await prismadb.user.findUnique({
                        where: { email: credentials.email }
                    });

                    if (existingUser) {
                        throw new Error("Email already registered");
                    }

                    const hashedPassword = await bcrypt.hash(credentials.password, 12);

                    const user = await prismadb.user.create({
                        data: {
                            email: credentials.email,
                            name: credentials.name || "Coder",
                            password: hashedPassword,
                            xp: 0,
                            level: 1,
                            streak: 0
                        }
                    });
                    return user;
                } else {
                    // Login Logic
                    const user = await prismadb.user.findUnique({
                        where: { email: credentials.email }
                    });

                    if (!user || !user.password) {
                        throw new Error("Invalid credentials");
                    }

                    const isCorrectPassword = await bcrypt.compare(
                        credentials.password,
                        user.password
                    );

                    if (!isCorrectPassword) {
                        throw new Error("Invalid credentials");
                    }

                    return user;
                }
            },
        }),
    ],
    pages: {
        signIn: "/auth",
    },
    debug: process.env.NODE_ENV === "development",
    session: {
        strategy: "jwt",
    },
    secret: "secret-key-change-me", // In production use process.env.NEXTAUTH_SECRET
};
