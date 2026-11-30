"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export function Footer() {
    const [currentYear, setCurrentYear] = useState<number>(2026);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="mt-10 border-t border-[#E6E6EA] bg-[#FFFFFF]">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[#777777] sm:flex-row sm:px-6">
                <div className="flex items-center gap-2">
                    <Link
                        href="/"
                        className="font-semibold text-[#25213B] transition-colors hover:text-[#6C63FF]"
                    >
                        Furvel
                    </Link>
                    <span>&middot;</span>
                    <span>&copy; {currentYear} Furvel. All rights reserved.</span>
                </div>

                <nav aria-label="Footer Navigation" className="flex items-center gap-5">
                    <Link
                        href="/about"
                        className="transition-colors hover:text-[#25213B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                    >
                        About
                    </Link>
                    <Link
                        href="/about#privacy"
                        className="transition-colors hover:text-[#25213B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                    >
                        Privacy
                    </Link>
                    <Link
                        href="/about#terms"
                        className="transition-colors hover:text-[#25213B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                    >
                        Terms
                    </Link>
                </nav>
            </div>
        </footer>
    );
}