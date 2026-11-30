"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { SocialLogin } from "./SocialLogin";

export function LoginForm() {
    const router = useRouter();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        const trimmedEmail = email.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmedEmail || !password) {
            setError("Please fill in both email and password.");
            return;
        }

        if (!emailPattern.test(trimmedEmail)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            login(trimmedEmail);
            setIsSubmitting(false);
            router.push("/");
        }, 300);
    };

    return (
        <div className="mx-auto w-full max-w-md rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight text-[#25213B]">
                    Welcome Back
                </h1>
                <p className="mt-1.5 text-sm text-[#777777]">
                    Sign in to continue exploring stories on Furvel.
                </p>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                    <label
                        htmlFor="login-email"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Email
                    </label>
                    <input
                        id="login-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA] disabled:opacity-60"
                    />
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="login-password"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Password
                    </label>
                    <input
                        id="login-password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA] disabled:opacity-60"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25213B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isSubmitting ? "Logging in..." : "Login"}
                </button>
            </form>

            <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#E6E6EA]" />
                <span className="text-xs font-medium uppercase tracking-wider text-[#777777]">
                    OR
                </span>
                <div className="h-px flex-1 bg-[#E6E6EA]" />
            </div>

            <SocialLogin disabled={isSubmitting} />

            <p className="mt-6 text-center text-sm text-[#777777]">
                Don&apos;t have an account?{" "}
                <Link
                    href="/signup"
                    className="font-medium text-[#6C63FF] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                >
                    Sign Up
                </Link>
            </p>
        </div>
    );
}