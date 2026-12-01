"use client";

import React from "react";
import Link from "next/link";
import { GENRES } from "@/data/genre";

export function GenreList() {
    // Duplikasi list 2x agar animasi marquee looping tanpa putus
    const loopingGenres = [...GENRES, ...GENRES];

    return (
        <section aria-label="Explore by Genre" className="mx-auto w-full max-w-4xl space-y-3">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E8E9E]">
                Explore by Genre
            </p>

            <div className="mask-marquee-edges relative w-full overflow-hidden py-1">
                <div className="animate-marquee-rtl flex items-center gap-3">
                    {loopingGenres.map((genre, idx) => (
                        <Link
                            key={`${genre.slug}-${idx}`}
                            href={`/genre/${genre.slug}`}
                            className="shrink-0 rounded-full bg-[#25213B] px-5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] sm:text-sm"
                        >
                            {genre.name}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}