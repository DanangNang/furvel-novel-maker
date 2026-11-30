"use client";

import React from "react";
import { useAuth } from "@/components/auth/AuthProvider";

export function Welcome() {
    const { user, isLoggedIn } = useAuth();

    return (
        <section aria-label="Welcome" className="mx-auto max-w-2xl text-center">
            {isLoggedIn && user ? (
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight text-[#25213B] sm:text-5xl">
                        Welcome back, {user.name}
                    </h1>
                    <p className="text-sm font-medium text-[#777777] sm:text-base">
                        Ready to continue your next chapter on Furvel?
                    </p>
                </div>
            ) : (
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight text-[#25213B] sm:text-5xl">
                        Discover your next story.
                    </h1>
                    <p className="text-sm font-medium text-[#777777] sm:text-base">
                        Search novels by title, explore genres, or find writers on Furvel.
                    </p>
                </div>
            )}
        </section>
    );
}