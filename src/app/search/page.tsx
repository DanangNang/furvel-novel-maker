"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, User } from "lucide-react";
import { SearchBar } from "@/components/home/SearchBar";
import { NovelCard } from "@/components/home/NovelCard";
import { NOVELS } from "@/data/novels";
import { MOCK_USERS } from "@/data/users";

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const rawQuery = searchParams.get("q") ?? "";
    const trimmedQuery = rawQuery.trim();

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!trimmedQuery) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 180);
        return () => clearTimeout(timer);
    }, [trimmedQuery]);

    const parsedSearch = useMemo(() => {
        if (!trimmedQuery) {
            return { mode: "empty-query" as const, term: "", novels: [], accounts: [] };
        }

        // Account search syntax: @username
        if (trimmedQuery.startsWith("@")) {
            const term = trimmedQuery.slice(1).trim().toLowerCase();
            const matchedAccounts = term
                ? MOCK_USERS.filter(
                    (u) =>
                        u.username.toLowerCase().includes(term) ||
                        u.name.toLowerCase().includes(term)
                )
                : [];
            return {
                mode: "account" as const,
                term,
                novels: [],
                accounts: matchedAccounts,
            };
        }

        // Novel title search syntax: = Novel Title
        if (trimmedQuery.startsWith("=")) {
            const term = trimmedQuery.slice(1).trim().toLowerCase();
            const matchedNovels = term
                ? NOVELS.filter(
                    (n) =>
                        n.title.toLowerCase().includes(term) ||
                        n.subtitle.toLowerCase().includes(term)
                )
                : [];
            return {
                mode: "novel" as const,
                term,
                novels: matchedNovels,
                accounts: [],
            };
        }

        // Fallback plain search across novels
        const term = trimmedQuery.toLowerCase();
        const matchedNovels = NOVELS.filter(
            (n) =>
                n.title.toLowerCase().includes(term) ||
                n.subtitle.toLowerCase().includes(term) ||
                n.genres.some((g) => g.toLowerCase().includes(term))
        );

        return {
            mode: "novel" as const,
            term,
            novels: matchedNovels,
            accounts: [],
        };
    }, [trimmedQuery]);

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

            <SearchBar initialQuery={rawQuery} />

            {!trimmedQuery ? (
                <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] p-8 text-center">
                    <p className="text-base font-medium text-[#25213B]">
                        Enter a query to search Furvel.
                    </p>
                    <p className="mt-1 text-sm text-[#777777]">
                        Use <span className="font-mono text-[#25213B]">=</span> for novel
                        titles or <span className="font-mono text-[#25213B]">@</span> for
                        accounts.
                    </p>
                </div>
            ) : isLoading ? (
                <div
                    aria-live="polite"
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="h-64 animate-pulse rounded-xl border border-[#E6E6EA] bg-[#F7F7FA]"
                        />
                    ))}
                </div>
            ) : parsedSearch.mode === "account" ? (
                <section aria-label="Account search results" className="space-y-5">
                    <div className="space-y-1">
                        <p className="text-sm text-[#777777]">Search results for</p>
                        <h1 className="text-xl font-semibold tracking-tight text-[#25213B] sm:text-2xl">
                            {trimmedQuery}
                        </h1>
                        <p className="text-sm font-medium text-[#6C63FF]">
                            {parsedSearch.accounts.length}{" "}
                            {parsedSearch.accounts.length === 1 ? "account" : "accounts"} found
                        </p>
                    </div>

                    {parsedSearch.accounts.length === 0 ? (
                        <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] px-6 py-12 text-center">
                            <p className="text-base font-semibold text-[#25213B]">
                                No results found.
                            </p>
                            <p className="mt-1 text-sm text-[#777777]">
                                Try searching with another title or username.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {parsedSearch.accounts.map((account) => (
                                <div
                                    key={account.id}
                                    className="flex items-start justify-between gap-4 rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#6C63FF]/60"
                                >
                                    <div className="flex items-start gap-3.5">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25213B] text-sm font-semibold text-[#FFFFFF]">
                                            {account.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h2 className="text-base font-semibold text-[#25213B]">
                                                {account.name}
                                            </h2>
                                            <p className="text-sm font-medium text-[#6C63FF]">
                                                {account.username}
                                            </p>
                                            <p className="mt-1.5 text-sm text-[#777777]">
                                                {account.bio}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F7F7FA] px-2.5 py-1 text-xs font-medium text-[#252525]">
                                        <User className="h-3 w-3 text-[#777777]" />
                                        {account.novelsCount} novels
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            ) : (
                <section aria-label="Novel search results" className="space-y-5">
                    <div className="space-y-1">
                        <p className="text-sm text-[#777777]">Search results for</p>
                        <h1 className="text-xl font-semibold tracking-tight text-[#25213B] sm:text-2xl">
                            {trimmedQuery}
                        </h1>
                        <p className="text-sm font-medium text-[#6C63FF]">
                            {parsedSearch.novels.length}{" "}
                            {parsedSearch.novels.length === 1 ? "novel" : "novels"} found
                        </p>
                    </div>

                    {parsedSearch.novels.length === 0 ? (
                        <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] px-6 py-12 text-center">
                            <p className="text-base font-semibold text-[#25213B]">
                                No results found.
                            </p>
                            <p className="mt-1 text-sm text-[#777777]">
                                Try searching with another title or username.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {parsedSearch.novels.map((novel) => (
                                <NovelCard key={novel.id} novel={novel} />
                            ))}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense
            fallback={
                <div className="space-y-4">
                    <div className="h-12 w-full animate-pulse rounded-xl bg-[#F7F7FA]" />
                    <div className="h-40 w-full animate-pulse rounded-xl bg-[#F7F7FA]" />
                </div>
            }
        >
            <SearchResultsContent />
        </Suspense>
    );
}