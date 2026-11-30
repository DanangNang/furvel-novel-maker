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
      <div className="flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center space-y-7 pb-10 sm:min-h-[calc(100dvh-6.5rem)] sm:pb-12">
        <Welcome />
        <SearchBar centered />
        <GenreList variant="marquee" />
      </div>

      {/* Novel Discovery Grid (Muncul saat di-scroll ke bawah) */}
      <section
        aria-label="Novel Discovery"
        className="space-y-5 border-t border-[#E6E6EA] pt-10"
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