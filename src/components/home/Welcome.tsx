"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

export function Welcome() {
    const { user, isLoggedIn } = useAuth();

    const phrases = useMemo(() => {
        if (isLoggedIn && user) {
            const displayName =
                user.name.length > 14 ? `${user.name.slice(0, 14)}…` : user.name;
            return [
                `Welcome back, ${displayName}.`,
                "Continue your journey.",
                "Discover your next story.",
                "Find your favorite novel.",
            ];
        }

        return [
            "Discover your next story.",
            "Explore endless worlds.",
            "Find your favorite novel.",
            "Read beyond imagination.",
        ];
    }, [isLoggedIn, user]);

    const subText =
        isLoggedIn && user
            ? "Ready to continue your next chapter on Furvel?"
            : "Search novels by title, explore genres, or find writers on Furvel.";

    const [phraseIndex, setPhraseIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const lastFrameTimeRef = useRef<number>(0);

    useEffect(() => {
        setPhraseIndex(0);
        setDisplayedText("");
        setIsDeleting(false);
        lastFrameTimeRef.current = 0;
    }, [phrases]);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex % phrases.length];
        let animationFrameId: number;

        const tick = (now: number) => {
            if (!lastFrameTimeRef.current) {
                lastFrameTimeRef.current = now;
            }

            const elapsed = now - lastFrameTimeRef.current;

            let delay = 52;
            if (!isDeleting && displayedText.length === currentPhrase.length) {
                delay = 2200;
            } else if (isDeleting && displayedText.length > 0) {
                delay = 28;
            } else if (isDeleting && displayedText.length === 0) {
                delay = 320;
            }

            if (elapsed >= delay) {
                lastFrameTimeRef.current = now;

                if (!isDeleting && displayedText.length < currentPhrase.length) {
                    setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
                } else if (
                    !isDeleting &&
                    displayedText.length === currentPhrase.length
                ) {
                    setIsDeleting(true);
                } else if (isDeleting && displayedText.length > 0) {
                    setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
                } else if (isDeleting && displayedText.length === 0) {
                    setIsDeleting(false);
                    setPhraseIndex((prev) => (prev + 1) % phrases.length);
                }
            }

            animationFrameId = window.requestAnimationFrame(tick);
        };

        animationFrameId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(animationFrameId);
    }, [displayedText, isDeleting, phraseIndex, phrases]);

    const currentFullPhrase = phrases[phraseIndex % phrases.length];

    return (
        <section
            aria-label="Welcome"
            className="mx-auto w-full max-w-5xl px-2 text-center"
        >
            <div className="space-y-3 sm:space-y-4">
                <h1
                    aria-label={currentFullPhrase}
                    className="flex h-[1.35em] items-center justify-center whitespace-nowrap text-[clamp(1.4rem,4.6vw,3.85rem)] font-bold leading-[1.35] tracking-tight text-[#25213B]"
                >
                    <span>{displayedText || "\u200B"}</span>
                    <span
                        aria-hidden="true"
                        className={`animate-cursor-blink inline-block h-[0.8em] w-[3px] shrink-0 bg-[#6C63FF] sm:w-[4px] ${displayedText.length > 0 ? "ml-1.5 sm:ml-2" : "ml-0"
                            }`}
                    />
                </h1>
                <p className="text-sm font-medium text-[#777777] sm:text-lg lg:text-xl">
                    {subText}
                </p>
            </div>
        </section>
    );
}