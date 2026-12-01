"use client";

import React, { useState } from "react";
import { BookOpen, PenSquare, Send } from "lucide-react";
import { CommunityCategory, CommunityPost } from "@/types/community";
import { NOVELS } from "@/data/novels";
import { useAuth } from "@/components/auth/AuthProvider";

interface CreatePostBoxProps {
    onCreatePost: (newPost: CommunityPost) => void;
}

const CATEGORIES: CommunityCategory[] = [
    "Discussions",
    "Recommendations",
    "Writing Tips",
    "Book Clubs",
];

export function CreatePostBox({ onCreatePost }: CreatePostBoxProps) {
    const { user, isLoggedIn, loginAsDemoUser } = useAuth();
    const [isExpanded, setIsExpanded] = useState(false);
    const [category, setCategory] = useState<CommunityCategory>("Discussions");
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [linkedNovelId, setLinkedNovelId] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;

        const authorName = isLoggedIn && user ? user.name : "Guest Reader";
        const authorUsername =
            isLoggedIn && user ? user.username : "@guestreader";

        const newPost: CommunityPost = {
            id: `post-${Date.now()}`,
            authorName,
            authorUsername,
            authorRole: "Reader",
            category,
            title: title.trim(),
            content: content.trim(),
            linkedNovelId: linkedNovelId || undefined,
            likes: 1,
            isLiked: true,
            isBookmarked: false,
            createdAt: "Just now",
            comments: [],
        };

        onCreatePost(newPost);
        setTitle("");
        setContent("");
        setLinkedNovelId("");
        setIsExpanded(false);
    };

    if (!isExpanded) {
        return (
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F7FA] text-[#6C63FF]">
                        <PenSquare className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-[#25213B]">
                            Start a discussion with the Furvel community
                        </p>
                        <p className="text-xs text-[#777777]">
                            Ask for novel recommendations, share writing tips, or host a readalong.
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setIsExpanded(true)}
                    className="shrink-0 cursor-pointer rounded-lg bg-[#25213B] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] sm:text-sm"
                >
                    New Thread
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-[#6C63FF]/50 bg-[#FFFFFF] p-4 sm:p-5"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#25213B]">
                    Create Community Thread
                </h2>
                {!isLoggedIn && (
                    <button
                        type="button"
                        onClick={loginAsDemoUser}
                        className="cursor-pointer text-xs font-medium text-[#6C63FF] hover:underline"
                    >
                        Posting as Guest · Switch to Demo Account
                    </button>
                )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${category === cat
                                ? "bg-[#6C63FF] text-[#FFFFFF]"
                                : "bg-[#F7F7FA] text-[#25213B] hover:bg-[#E6E6EA]"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="space-y-3">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Thread title (e.g., Best mystery novels to read this weekend?)"
                    required
                    className="w-full rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] focus:border-[#6C63FF] focus:outline-none"
                />

                <textarea
                    rows={3}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Share your thoughts, questions, or story insights..."
                    required
                    className="w-full resize-none rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#777777] focus:border-[#6C63FF] focus:outline-none"
                />

                {/* Optional Novel Tagging */}
                <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 shrink-0 text-[#777777]" />
                    <select
                        value={linkedNovelId}
                        onChange={(e) => setLinkedNovelId(e.target.value)}
                        aria-label="Tag a novel"
                        className="w-full rounded-lg border border-[#E6E6EA] bg-[#F7F7FA] px-3 py-2 text-xs text-[#252525] focus:border-[#6C63FF] focus:outline-none sm:text-sm"
                    >
                        <option value="">Optional: Tag a novel from Furvel...</option>
                        {NOVELS.map((novel) => (
                            <option key={novel.id} value={novel.id}>
                                {novel.title} — {novel.authorUsername}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
                <button
                    type="button"
                    onClick={() => setIsExpanded(false)}
                    className="cursor-pointer rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#777777] transition-colors hover:text-[#25213B]"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#25213B] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF]"
                >
                    <Send className="h-3.5 w-3.5" />
                    Publish Thread
                </button>
            </div>
        </form>
    );
}