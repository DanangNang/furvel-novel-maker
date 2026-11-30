import React from "react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-2xl space-y-10 py-2">
            <section className="space-y-4">
                <h1 className="text-2xl font-semibold tracking-tight text-[#25213B] sm:text-3xl">
                    About Furvel
                </h1>
                <p className="text-base leading-relaxed text-[#252525]">
                    Furvel is a place to discover stories, explore different genres, and
                    find your next favorite novel.
                </p>
                <p className="text-sm leading-relaxed text-[#777777]">
                    Designed with clarity and comfort in mind, Furvel keeps the focus on
                    stories and the writers behind them—whether you are searching by
                    title, browsing by genre, or looking up a creator.
                </p>
                <div className="pt-2">
                    <Link
                        href="/"
                        className="inline-flex items-center rounded-lg bg-[#25213B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                    >
                        Explore Novels
                    </Link>
                </div>
            </section>

            <div className="h-px bg-[#E6E6EA]" />

            <section id="privacy" className="space-y-2 scroll-mt-24">
                <h2 className="text-base font-semibold text-[#25213B]">Privacy</h2>
                <p className="text-sm leading-relaxed text-[#777777]">
                    Furvel respects reader and writer privacy. During this frontend
                    preview stage, all account interactions run locally in your browser
                    without external tracking or backend data storage.
                </p>
            </section>

            <section id="terms" className="space-y-2 scroll-mt-24">
                <h2 className="text-base font-semibold text-[#25213B]">Terms</h2>
                <p className="text-sm leading-relaxed text-[#777777]">
                    All sample titles, author handles, and story descriptions shown on
                    Furvel are original placeholder entries created for discovery
                    browsing.
                </p>
            </section>
        </div>
    );
}