"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Novel } from "@/types/novel";
import { getGenreBySlug } from "@/data/genre";

interface NovelCardProps {
    novel: Novel;
    index?: number;
}

export function NovelCard({ novel, index = 0 }: NovelCardProps) {
    const cardRef = useRef<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = cardRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const formattedGenres = novel.genres
        .map((slug) => getGenreBySlug(slug)?.name ?? slug)
        .join(" · ");

    // Jeda muncul berurutan per kartu dalam setiap baris (0ms, 120ms, 240ms)
    const staggerDelay = `${(index % 3) * 120}ms`;

    return (
        <article
            ref={cardRef}
            style={{ transitionDelay: isVisible ? staggerDelay : "0ms" }}
            className={`group flex flex-col overflow-hidden rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-[#6C63FF]/60 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
        >
            {/* Solid-Color Minimal Editorial Cover */}
            <div
                role="img"
                aria-label={`Cover illustration for ${novel.title}`}
                style={{ backgroundColor: novel.coverBg }}
                className="relative flex aspect-[4/3] w-full flex-col justify-between p-4 text-[#FFFFFF]"
            >
                <div className="flex items-center justify-between">
                    <span
                        style={{ backgroundColor: novel.coverAccent }}
                        className="inline-block h-1.5 w-8 rounded-full"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#FFFFFF]/70">
                        Furvel
                    </span>
                </div>

                <div className="space-y-1">
                    <p className="line-clamp-2 text-base font-semibold leading-snug tracking-tight text-[#FFFFFF]">
                        {novel.title}
                    </p>
                    <p className="line-clamp-1 text-xs text-[#FFFFFF]/75">
                        {novel.subtitle}
                    </p>
                </div>
            </div>

            {/* Novel Metadata */}
            <div className="flex flex-1 flex-col justify-between p-4">
                <div className="space-y-1">
                    <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-[#25213B] transition-colors group-hover:text-[#6C63FF]">
                        {novel.title}
                    </h3>
                    <p className="line-clamp-1 text-sm text-[#777777]">{novel.subtitle}</p>
                </div>

                <div className="mt-4 space-y-1 border-t border-[#E6E6EA] pt-3">
                    <p className="text-xs font-medium text-[#252525]">{formattedGenres}</p>
                    <p className="text-xs text-[#777777]">
                        by{" "}
                        <Link
                            href={`/search?q=${encodeURIComponent(novel.authorUsername)}`}
                            className="font-medium text-[#6C63FF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                        >
                            {novel.authorUsername}
                        </Link>
                    </p>
                </div>
            </div>
        </article>
    );
}