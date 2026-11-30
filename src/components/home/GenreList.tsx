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
    const pillBaseClass =
        "rounded-full border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]";
    const activeClass = "border-[#6C63FF] bg-[#6C63FF] text-[#FFFFFF]";
    const inactiveClass =
        "border-[#E6E6EA] bg-[#FFFFFF] text-[#252525] hover:border-[#6C63FF] hover:bg-[#F7F7FA] hover:text-[#6C63FF] dark:border-[#2E2A47] dark:bg-[#1C192E] dark:text-[#E4E3EC] dark:hover:border-[#6C63FF] dark:hover:bg-[#25213B] dark:hover:text-[#FFFFFF]";

    if (variant === "pills") {
        return (
            <section aria-label="Explore by Genre" className="space-y-3">
                {showHeading && (
                    <h2 className="text-base font-semibold tracking-tight text-[#25213B] dark:text-[#F4F4F7]">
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
                                className={`shrink-0 px-4 py-1.5 text-sm ${pillBaseClass} ${isActive ? activeClass : inactiveClass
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

    const loopingGenres = [...GENRES, ...GENRES];

    return (
        <section
            aria-label="Explore by Genre"
            className="mx-auto w-full max-w-4xl space-y-4 text-center"
        >
            {showHeading && (
                <h2 className="text-xs font-medium uppercase tracking-wider text-[#777777] sm:text-sm dark:text-[#9D9BB0]">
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
                                className={`mr-3 shrink-0 px-5 py-2.5 text-sm sm:text-base ${pillBaseClass} ${isActive ? activeClass : inactiveClass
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