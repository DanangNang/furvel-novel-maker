"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getGenreBySlug } from "@/data/genre";
import { NOVELS } from "@/data/novels";
import { GenreList } from "@/components/home/GenreList";
import { NovelCard } from "@/components/home/NovelCard";

export default function GenrePage() {
    const params = useParams<{ genre: string }>();
    const slug = params?.genre ?? "";
    const genre = getGenreBySlug(slug);

    if (!genre) {
        return (
            <div className="space-y-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] transition-colors hover:text-[#25213B]"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Discover
                </Link>

                <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] px-6 py-12 text-center">
                    <h1 className="text-xl font-semibold text-[#25213B]">
                        Genre not found.
                    </h1>
                    <p className="mt-1.5 text-sm text-[#777777]">
                        Choose one of the available genres below to explore stories.
                    </p>
                </div>

                <GenreList showHeading={false} />
            </div>
        );
    }

    const filteredNovels = NOVELS.filter((novel) =>
        novel.genres.includes(genre.slug)
    );

    return (
        <div className="space-y-8">
            <div>
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#777777] transition-colors hover:text-[#25213B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Discover
                </Link>
            </div>

            <header className="space-y-1.5">
                <h1 className="text-2xl font-semibold tracking-tight text-[#25213B] sm:text-3xl">
                    {genre.name} Novels
                </h1>
                <p className="text-sm text-[#777777]">{genre.description}</p>
            </header>

            <GenreList activeSlug={genre.slug} showHeading={false} />

            {filteredNovels.length === 0 ? (
                <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] px-6 py-12 text-center">
                    <p className="text-base font-semibold text-[#25213B]">
                        No novels in {genre.name} yet.
                    </p>
                    <p className="mt-1 text-sm text-[#777777]">
                        Check back soon or browse another genre above.
                    </p>
                </div>
            ) : (
                <section aria-label={`${genre.name} novels list`} className="space-y-4">
                    <p className="text-xs font-medium text-[#777777]">
                        Showing {filteredNovels.length}{" "}
                        {filteredNovels.length === 1 ? "novel" : "novels"}
                    </p>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredNovels.map((novel) => (
                            <NovelCard key={novel.id} novel={novel} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}