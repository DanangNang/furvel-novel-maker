"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

interface SearchBarProps {
    initialQuery?: string;
    centered?: boolean;
}

export function SearchBar({
    initialQuery = "",
    centered = false,
}: SearchBarProps) {
    const router = useRouter();
    const [query, setQuery] = useState(initialQuery);

    useEffect(() => {
        setQuery(initialQuery);
    }, [initialQuery]);

    const executeSearch = (rawValue: string) => {
        const trimmed = rawValue.trim();
        if (!trimmed) return;
        router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        executeSearch(query);
    };

    return (
        <section
            aria-label="Search novels or accounts"
            className={centered ? "mx-auto w-full max-w-3xl" : "w-full"}
        >
            <form onSubmit={handleSubmit} className="relative w-full">
                <label htmlFor="furvel-main-search" className="sr-only">
                    Search novels or accounts
                </label>

                <input
                    id="furvel-main-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search novels or accounts..."
                    className={`w-full rounded-2xl border border-[#E6E6EA] bg-[#FFFFFF] text-[#252525] placeholder:text-[#777777] transition-colors hover:border-[#25213B]/40 focus:border-[#6C63FF] focus:outline-none focus:ring-2 focus:ring-[#6C63FF]/20 dark:border-[#2E2A47] dark:bg-[#1C192E] dark:text-[#F4F4F7] dark:placeholder:text-[#9D9BB0] dark:hover:border-[#6C63FF]/50 dark:focus:border-[#6C63FF] ${centered
                            ? "h-14 pl-6 pr-24 text-base sm:h-16 sm:text-lg"
                            : "h-12 pl-5 pr-20 text-sm sm:h-14 sm:text-base"
                        }`}
                />

                {query.length > 0 && (
                    <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear search input"
                        className={`absolute top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#777777] transition-colors hover:bg-[#F7F7FA] hover:text-[#252525] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] dark:text-[#9D9BB0] dark:hover:bg-[#25213B] dark:hover:text-[#F4F4F7] ${centered ? "right-14 sm:right-16" : "right-12"
                            }`}
                    >
                        <X className={centered ? "h-5 w-5" : "h-4 w-4"} />
                    </button>
                )}

                <button
                    type="submit"
                    aria-label="Submit search"
                    className={`absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-xl bg-[#25213B] text-[#FFFFFF] transition-colors hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] dark:bg-[#6C63FF] dark:hover:bg-[#5A51E8] ${centered
                            ? "right-3 h-10 w-10 sm:h-11 sm:w-11"
                            : "right-2.5 h-9 w-9 sm:h-10 sm:w-10"
                        }`}
                >
                    <Search className={centered ? "h-5 w-5" : "h-4 w-4"} />
                </button>
            </form>
        </section>
    );
}