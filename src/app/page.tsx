import React from "react";
import { Welcome } from "@/components/home/Welcome";
import { SearchBar } from "@/components/home/SearchBar";
import { GenreList } from "@/components/home/GenreList";
import { NovelCard } from "@/components/home/NovelCard";
import { NOVELS } from "@/data/novels";

export default function HomePage() {
  return (
    <div>
      {/* Full-Viewport Centered Hero Area */}
      <div className="relative flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center space-y-9 pb-10 sm:min-h-[calc(100dvh-6.5rem)] sm:space-y-11 sm:pb-12">
        {/* Minimal Corner Editorial Accents (Solid Colors Only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 hidden justify-between sm:flex"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#6C63FF]" />
            <span className="h-px w-14 bg-[#E6E6EA]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-px w-14 bg-[#E6E6EA]" />
            <span className="h-2 w-2 rounded-full bg-[#25213B]" />
          </div>
        </div>

        <Welcome />
        <SearchBar centered />
        <GenreList variant="marquee" />

        {/* Subtle Bottom Scroll Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-widest text-[#777777] uppercase"
        >
          <span>Scroll to explore</span>
          <span className="h-4 w-px bg-[#E6E6EA]" />
        </div>
      </div>

      {/* Novel Discovery Grid */}
      <section
        aria-label="Novel Discovery"
        className="space-y-5 border-t border-[#E6E6EA] bg-[#FFFFFF]/90 pt-10"
      >
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold tracking-tight text-[#25213B]">
            Featured Stories
          </h2>
          <span className="text-xs text-[#777777]">
            {NOVELS.length} novels available
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NOVELS.map((novel, index) => (
            <NovelCard key={novel.id} novel={novel} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}