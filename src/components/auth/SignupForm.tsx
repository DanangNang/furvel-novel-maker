"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { SocialLogin } from "./SocialLogin";

interface FormErrors {
    accountName?: string;
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

export function SignupForm() {
    const router = useRouter();
    const { signup } = useAuth();

    const [accountName, setAccountName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = (): FormErrors => {
        const nextErrors: FormErrors = {};
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const cleanUsername = username.trim().replace(/^@/, "");

        if (!accountName.trim()) {
            nextErrors.accountName = "Account name is required.";
        }

        if (!cleanUsername) {
            nextErrors.username = "Username is required.";
        } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanUsername)) {
            nextErrors.username =
                "Username must be 3–20 characters (letters, numbers, or underscores).";
        }

        if (!email.trim()) {
            nextErrors.email = "Email is required.";
        } else if (!emailPattern.test(email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            nextErrors.password = "Password is required.";
        } else if (password.length < 8) {
            nextErrors.password = "Password must be at least 8 characters.";
        }

        if (!confirmPassword) {
            nextErrors.confirmPassword = "Please confirm your password.";
        } else if (confirmPassword !== password) {
            nextErrors.confirmPassword = "Passwords do not match.";
        }

        return nextErrors;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            signup({
                name: accountName,
                username,
                email,
            });
            setIsSubmitting(false);
            router.push("/");
        }, 300);
    };

    return (
        <div className="mx-auto w-full max-w-md rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight text-[#25213B]">
                    Create Your Account
                </h1>
                <p className="mt-1.5 text-sm text-[#777777]">
                    Join Furvel to discover stories and follow your favorite writers.
                </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                    <label
                        htmlFor="signup-name"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Account Name
                    </label>
                    <input
                        id="signup-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Nearby"
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.accountName)}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA]"
                    />
                    {errors.accountName && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.accountName}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="signup-username"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Username
                    </label>
                    <input
                        id="signup-username"
                        type="text"
                        autoComplete="username"
                        placeholder="@nearby"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.username)}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA]"
                    />
                    {errors.username && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.username}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="signup-email"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Email
                    </label>
                    <input
                        id="signup-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA]"
                    />
                    {errors.email && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.email}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="signup-password"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Password
                    </label>
                    <input
                        id="signup-password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.password)}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA]"
                    />
                    {errors.password && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.password}
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label
                        htmlFor="signup-confirm-password"
                        className="block text-sm font-medium text-[#252525]"
                    >
                        Confirm Password
                    </label>
                    <input
                        id="signup-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Re-enter your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.confirmPassword)}
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] transition-colors focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 disabled:bg-[#F7F7FA]"
                    />
                    {errors.confirmPassword && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.confirmPassword}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25213B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isSubmitting ? "Creating Account..." : "Create Account"}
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
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-medium text-[#6C63FF] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                >
                    Login
                </Link>
            </p>
        </div>
    );
}