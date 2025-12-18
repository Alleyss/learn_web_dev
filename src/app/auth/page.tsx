"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthPage() {
    const [isRegister, setIsRegister] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        if (isRegister) {
            data.isRegister = "true";
        }

        try {
            const res = await signIn("credentials", {
                ...data,
                redirect: false
            });

            if (res?.error) {
                setError(res.error);
            } else {
                router.push("/dashboard");
                router.refresh();
            }
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex items-center justify-center bg-background">
            <div className="w-full max-w-md p-8 rounded-xl border border-border bg-card shadow-lg">
                <h1 className="text-2xl font-bold mb-2 text-center">
                    {isRegister ? "Create Account" : "Welcome Back"}
                </h1>
                <p className="text-muted-foreground text-center mb-6">
                    {isRegister ? "Join the coding revolution" : "Continue your streak"}
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {isRegister && (
                        <input name="name" placeholder="Display Name" required className="p-3 rounded bg-secondary/10 border border-border outline-none focus:border-primary" />
                    )}
                    <input name="email" type="email" placeholder="Email" required className="p-3 rounded bg-secondary/10 border border-border outline-none focus:border-primary" />
                    <input name="password" type="password" placeholder="Password" required className="p-3 rounded bg-secondary/10 border border-border outline-none focus:border-primary" />

                    {error && <p className="text-error text-sm text-center">{error}</p>}

                    <button
                        disabled={isLoading}
                        className="bg-primary text-white p-3 rounded font-bold hover:opacity-90 disabled:opacity-50"
                    >
                        {isLoading ? "Loading..." : (isRegister ? "Sign Up" : "Login")}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    {isRegister ? "Already have an account? " : "New to TypeDev? "}
                    <button
                        onClick={() => setIsRegister(!isRegister)}
                        className="text-primary hover:underline font-bold"
                    >
                        {isRegister ? "Login" : "Register"}
                    </button>
                </div>
            </div>
        </div>
    );
}
