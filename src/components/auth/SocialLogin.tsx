"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

interface SocialLoginProps {
    disabled?: boolean;
}

export function SocialLogin({ disabled = false }: SocialLoginProps) {
    const router = useRouter();
    const { loginWithSocial } = useAuth();

    const handleSocial = (provider: "Google" | "Facebook") => {
        loginWithSocial(provider);
        router.push("/");
    };

    return (
        <div className="space-y-2.5">
            <button
                type="button"
                disabled={disabled}
                onClick={() => handleSocial("Google")}
                className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#252525] transition-colors hover:border-[#25213B] hover:bg-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span
                    aria-hidden="true"
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#25213B] text-[10px] font-bold text-[#FFFFFF]"
                >
                    G
                </span>
                Continue with Google
            </button>

            <button
                type="button"
                disabled={disabled}
                onClick={() => handleSocial("Facebook")}
                className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#252525] transition-colors hover:border-[#25213B] hover:bg-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span
                    aria-hidden="true"
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#6C63FF] text-[10px] font-bold text-[#FFFFFF]"
                >
                    f
                </span>
                Continue with Facebook
            </button>
        </div>
    );
}