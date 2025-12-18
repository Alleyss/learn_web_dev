"use client";

import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { FaCode, FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
    const { data: session } = useSession();
    const { theme, setTheme } = useTheme();

    return (
        <nav className="h-16 border-b border-border bg-card flex items-center justify-between px-6 shrink-0">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-80">
                <FaCode className="text-primary" />
                <span>Type<span className="text-primary">Dev</span></span>
            </Link>

            <div className="flex items-center gap-6">
                <Link href="/learn" className="text-muted-foreground hover:text-foreground transition">Lessons</Link>
                {session && (
                    <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition">Dashboard</Link>
                )}

                <div className="flex items-center gap-3 border-l pl-4 border-border/50">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-full hover:bg-accent transition"
                    >
                        {theme === 'dark' ? <FaSun /> : <FaMoon />}
                    </button>

                    {session ? (
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col items-end leading-tight">
                                <span className="font-semibold text-sm">{session.user?.name}</span>
                                <span className="text-xs text-muted-foreground">Lvl 1</span>
                            </div>
                            <button onClick={() => signOut()} className="text-xs text-error hover:underline">
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link href="/api/auth/signin" className="bg-primary text-white px-4 py-2 rounded-md font-medium text-sm hover:opacity-90">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
