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
                    // Looping: muncul saat masuk viewport, menutup kembali ke bawah saat keluar
                    setIsVisible(entry.isIntersecting);
                });
            },
            { threshold: 0.08 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const formattedGenres = novel.genres
        .map((slug) => getGenreBySlug(slug)?.name ?? slug)
        .join(" · ");

    const staggerDelay = `${(index % 3) * 110}ms`;

    return (
        <article
            ref={cardRef}
            style={{ transitionDelay: isVisible ? staggerDelay : "0ms" }}
            className={`group flex flex-col overflow-hidden rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-[#6C63FF]/60 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
        >
            {/* Cover Area (Judul & Subjudul cukup di sini) */}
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
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FFFFFF]/75">
                        Furvel
                    </span>
                </div>

                <div className="space-y-1">
                    <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight text-[#FFFFFF] transition-colors group-hover:text-[#FFFFFF]">
                        {novel.title}
                    </h3>
                    <p className="line-clamp-1 text-xs text-[#FFFFFF]/75">
                        {novel.subtitle}
                    </p>
                </div>
            </div>

            {/* Bottom Metadata: Genre & Author */}
            <div className="space-y-1 px-4 py-3.5">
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
        </article>
    );
}