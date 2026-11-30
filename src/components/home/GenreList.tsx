import React from "react";
import Link from "next/link";
import { GENRES } from "@/data/genre";

interface GenreListProps {
    activeSlug?: string;
    showHeading?: boolean;
    variant?: "marquee" | "pills";
}

export function GenreList({
    activeSlug,
    showHeading = true,
    variant = "marquee",
}: GenreListProps) {
    if (variant === "pills") {
        return (
            <section aria-label="Explore by Genre" className="space-y-3">
                {showHeading && (
                    <h2 className="text-base font-semibold tracking-tight text-[#25213B]">
                        Explore by Genre
                    </h2>
                )}

                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                    {GENRES.map((genre) => {
                        const isActive =
                            activeSlug?.toLowerCase() === genre.slug.toLowerCase();

                        return (
                            <Link
                                key={genre.id}
                                href={`/genre/${genre.slug}`}
                                aria-current={isActive ? "page" : undefined}
                                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] ${isActive
                                        ? "border-[#6C63FF] bg-[#6C63FF] text-[#FFFFFF]"
                                        : "border-[#E6E6EA] bg-[#FFFFFF] text-[#252525] hover:border-[#6C63FF] hover:bg-[#F7F7FA] hover:text-[#6C63FF]"
                                    }`}
                            >
                                {genre.name}
                            </Link>
                        );
                    })}
                </div>
            </section>
        );
    }

    // Duplikasi daftar agar looping dari kanan ke kiri menyambung tanpa putus
    const loopingGenres = [...GENRES, ...GENRES];

    return (
        <section
            aria-label="Explore by Genre"
            className="mx-auto w-full max-w-2xl space-y-3 text-center"
        >
            {showHeading && (
                <h2 className="text-xs font-medium uppercase tracking-wider text-[#777777]">
                    Explore by Genre
                </h2>
            )}

            <div className="w-full overflow-hidden py-1">
                <div className="animate-marquee-rtl">
                    {loopingGenres.map((genre, idx) => {
                        const isDuplicate = idx >= GENRES.length;
                        const isActive =
                            activeSlug?.toLowerCase() === genre.slug.toLowerCase();

                        return (
                            <Link
                                key={`${genre.id}-${idx}`}
                                href={`/genre/${genre.slug}`}
                                tabIndex={isDuplicate ? -1 : undefined}
                                aria-hidden={isDuplicate ? true : undefined}
                                className={`mr-2.5 shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] ${isActive
                                        ? "border-[#6C63FF] bg-[#6C63FF] text-[#FFFFFF]"
                                        : "border-[#E6E6EA] bg-[#FFFFFF] text-[#252525] hover:border-[#6C63FF] hover:bg-[#F7F7FA] hover:text-[#6C63FF]"
                                    }`}
                            >
                                {genre.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}