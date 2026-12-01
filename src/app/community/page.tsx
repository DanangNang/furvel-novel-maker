"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Compass, MessageSquare, Search, ShieldCheck, Users } from "lucide-react";
import { initialCommunityPosts } from "@/data/community";
import { CommunityCategory, CommunityPost } from "@/types/community";
import { CreatePostBox } from "@/components/community/CreatePostBox";
import { PostCard } from "@/components/community/PostCard";

const FILTER_TABS: ("All" | CommunityCategory)[] = [
    "All",
    "Discussions",
    "Recommendations",
    "Writing Tips",
    "Book Clubs",
];

export default function CommunityPage() {
    const [posts, setPosts] = useState<CommunityPost[]>(initialCommunityPosts);
    const [activeCategory, setActiveCategory] = useState<
        "All" | CommunityCategory
    >("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesCategory =
                activeCategory === "All" || post.category === activeCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !q ||
                post.title.toLowerCase().includes(q) ||
                post.content.toLowerCase().includes(q) ||
                post.authorUsername.toLowerCase().includes(q);

            return matchesCategory && matchesSearch;
        });
    }, [posts, activeCategory, searchQuery]);

    const handleCreatePost = (newPost: CommunityPost) => {
        setPosts((prev) => [newPost, ...prev]);
        setActiveCategory("All");
    };

    const handleToggleLike = (postId: string) => {
        setPosts((prev) =>
            prev.map((post) => {
                if (post.id !== postId) return post;
                const nextLiked = !post.isLiked;
                return {
                    ...post,
                    isLiked: nextLiked,
                    likes: nextLiked ? post.likes + 1 : post.likes - 1,
                };
            })
        );
    };

    const handleToggleBookmark = (postId: string) => {
        setPosts((prev) =>
            prev.map((post) =>
                post.id === postId
                    ? { ...post, isBookmarked: !post.isBookmarked }
                    : post
            )
        );
    };

    const handleAddComment = (
        postId: string,
        content: string,
        authorName: string,
        authorUsername: string
    ) => {
        setPosts((prev) =>
            prev.map((post) => {
                if (post.id !== postId) return post;
                return {
                    ...post,
                    comments: [
                        ...post.comments,
                        {
                            id: `c-${Date.now()}`,
                            authorName,
                            authorUsername,
                            content,
                            createdAt: "Just now",
                        },
                    ],
                };
            })
        );
    };

    return (
        <div className="space-y-8 pb-16">
            {/* Page Header */}
            <header className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E6EA] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#6C63FF]">
                    <Users className="h-3.5 w-3.5" />
                    <span>Furvel Community</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-[#25213B] sm:text-3xl">
                    Reader & Writer Hub
                </h1>
                <p className="max-w-2xl text-sm text-[#777777] sm:text-base">
                    Discuss plot twists, swap novel recommendations, and connect with fellow storytellers on Furvel.
                </p>
            </header>

            {/* Main 2-Column Layout */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Left / Main Feed (2 cols) */}
                <div className="space-y-5 lg:col-span-2">
                    <CreatePostBox onCreatePost={handleCreatePost} />

                    {/* Filter Tabs & Search */}
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            {FILTER_TABS.map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveCategory(tab)}
                                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${activeCategory === tab
                                            ? "bg-[#25213B] text-[#FFFFFF]"
                                            : "border border-[#E6E6EA] bg-[#FFFFFF] text-[#25213B] hover:border-[#6C63FF] hover:text-[#6C63FF]"
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search community discussions or @username..."
                                className="w-full rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] py-2.5 pl-10 pr-4 text-sm text-[#252525] placeholder:text-[#777777] focus:border-[#6C63FF] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Threads List */}
                    {filteredPosts.length > 0 ? (
                        <div className="space-y-4">
                            {filteredPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    onToggleLike={handleToggleLike}
                                    onToggleBookmark={handleToggleBookmark}
                                    onAddComment={handleAddComment}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E6E6EA] bg-[#F7F7FA] px-6 py-12 text-center">
                            <p className="text-base font-semibold text-[#25213B]">
                                No matching threads found
                            </p>
                            <p className="mt-1 text-sm text-[#777777]">
                                Try clearing your search filter or start a new discussion above.
                            </p>
                        </div>
                    )}
                </div>

                {/* Right Sidebar (1 col) */}
                <aside className="space-y-4">
                    <div className="rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#25213B]">
                            <MessageSquare className="h-4 w-4 text-[#6C63FF]" />
                            <span>Community Pulse</span>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                            <div className="rounded-lg bg-[#F7F7FA] p-3">
                                <p className="text-lg font-bold text-[#25213B]">
                                    {posts.length}
                                </p>
                                <p className="text-xs text-[#777777]">Active Threads</p>
                            </div>
                            <div className="rounded-lg bg-[#F7F7FA] p-3">
                                <p className="text-lg font-bold text-[#6C63FF]">
                                    {posts.reduce((acc, item) => acc + item.comments.length, 0)}
                                </p>
                                <p className="text-xs text-[#777777]">Total Replies</p>
                            </div>
                        </div>
                        <Link
                            href="/"
                            className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#25213B] transition-colors hover:border-[#6C63FF] hover:text-[#6C63FF]"
                        >
                            <Compass className="h-3.5 w-3.5" />
                            Browse Featured Novels
                        </Link>
                    </div>

                    <div className="rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#25213B]">
                            <ShieldCheck className="h-4 w-4 text-[#6C63FF]" />
                            <span>Space Guidelines</span>
                        </div>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#777777]">
                            <li>• Mark major plot twists clearly when discussing endings.</li>
                            <li>• Keep feedback constructive and respectful for fellow writers.</li>
                            <li>• Tag relevant Furvel titles so readers can discover them easily.</li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}