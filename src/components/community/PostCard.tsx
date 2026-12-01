"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Bookmark,
    CornerDownRight,
    Heart,
    MessageSquare,
    Send,
} from "lucide-react";
import { CommunityPost } from "@/types/community";
import { NOVELS } from "@/data/novels";
import { getGenreBySlug } from "@/data/genre";
import { useAuth } from "@/components/auth/AuthProvider";

interface PostCardProps {
    post: CommunityPost;
    onToggleLike: (postId: string) => void;
    onToggleBookmark: (postId: string) => void;
    onAddComment: (postId: string, content: string, authorName: string, authorUsername: string) => void;
}

export function PostCard({
    post,
    onToggleLike,
    onToggleBookmark,
    onAddComment,
}: PostCardProps) {
    const { user, isLoggedIn } = useAuth();
    const [showComments, setShowComments] = useState(false);
    const [replyText, setReplyText] = useState("");

    const linkedNovel = post.linkedNovelId
        ? NOVELS.find((n) => n.id === post.linkedNovelId)
        : undefined;

    const handleReplySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!replyText.trim()) return;

        const authorName = isLoggedIn && user ? user.name : "Guest Reader";
        const authorUsername =
            isLoggedIn && user ? user.username : "@guestreader";

        onAddComment(post.id, replyText.trim(), authorName, authorUsername);
        setReplyText("");
        setShowComments(true);
    };

    return (
        <article className="rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-4 transition-colors hover:border-[#6C63FF]/40 sm:p-5">
            {/* Author & Category Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25213B] text-xs font-semibold text-[#FFFFFF]">
                        {post.authorName.charAt(0).toUpperCase()}
                    </div>
                    <div className="leading-tight">
                        <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-[#25213B]">
                                {post.authorName}
                            </span>
                            <span className="rounded-md bg-[#F7F7FA] px-2 py-0.5 text-[11px] font-medium text-[#777777]">
                                {post.authorRole}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[#777777]">
                            <Link
                                href={`/search?q=${encodeURIComponent(post.authorUsername)}`}
                                className="font-medium text-[#6C63FF] hover:underline"
                            >
                                {post.authorUsername}
                            </Link>
                            <span>·</span>
                            <span>{post.createdAt}</span>
                        </div>
                    </div>
                </div>

                <span className="rounded-full bg-[#F7F7FA] px-3 py-1 text-xs font-medium text-[#25213B]">
                    {post.category}
                </span>
            </div>

            {/* Post Title & Content */}
            <div className="mt-3.5 space-y-1.5">
                <h3 className="text-base font-bold leading-snug text-[#25213B] sm:text-lg">
                    {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85">
                    {post.content}
                </p>
            </div>

            {/* Linked Novel Reference Card */}
            {linkedNovel && (
                <Link
                    href={`/genre/${linkedNovel.genres[0] ?? "fantasy"}`}
                    className="mt-3.5 flex items-center justify-between gap-3 rounded-lg border border-[#E6E6EA] bg-[#F7F7FA] p-3 transition-colors hover:border-[#6C63FF]"
                >
                    <div className="flex items-center gap-3 overflow-hidden">
                        <span
                            style={{ backgroundColor: linkedNovel.coverBg }}
                            className="flex h-10 w-8 shrink-0 items-end rounded p-1"
                        >
                            <span
                                style={{ backgroundColor: linkedNovel.coverAccent }}
                                className="h-1 w-full rounded-full"
                            />
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#25213B] sm:text-sm">
                                {linkedNovel.title}
                            </p>
                            <p className="truncate text-xs text-[#777777]">
                                {linkedNovel.genres
                                    .map((slug) => getGenreBySlug(slug)?.name ?? slug)
                                    .join(" · ")}{" "}
                                · {linkedNovel.authorUsername}
                            </p>
                        </div>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[#6C63FF]">
                        Explore →
                    </span>
                </Link>
            )}

            {/* Action Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-[#E6E6EA] pt-3">
                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => onToggleLike(post.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium transition-colors ${post.isLiked
                            ? "text-[#6C63FF]"
                            : "text-[#777777] hover:text-[#25213B]"
                            }`}
                    >
                        <Heart
                            className={`h-4 w-4 ${post.isLiked ? "fill-[#6C63FF]" : ""}`}
                        />
                        <span>{post.likes}</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setShowComments((prev) => !prev)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#777777] transition-colors hover:text-[#25213B]"
                    >
                        <MessageSquare className="h-4 w-4" />
                        <span>
                            {post.comments.length}{" "}
                            {post.comments.length === 1 ? "Reply" : "Replies"}
                        </span>
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => onToggleBookmark(post.id)}
                    aria-label="Save thread"
                    className={`cursor-pointer rounded-md p-1 transition-colors ${post.isBookmarked
                        ? "text-[#6C63FF]"
                        : "text-[#777777] hover:text-[#25213B]"
                        }`}
                >
                    <Bookmark
                        className={`h-4 w-4 ${post.isBookmarked ? "fill-[#6C63FF]" : ""}`}
                    />
                </button>
            </div>

            {/* Expandable Replies Section */}
            {showComments && (
                <div className="mt-3.5 space-y-3 rounded-lg bg-[#F7F7FA] p-3.5">
                    {post.comments.length > 0 ? (
                        <div className="space-y-2.5">
                            {post.comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] p-2.5 text-xs"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-1.5">
                                            <CornerDownRight className="h-3 w-3 text-[#6C63FF]" />
                                            <span className="font-semibold text-[#25213B]">
                                                {comment.authorName}
                                            </span>
                                            <span className="text-[#6C63FF]">
                                                {comment.authorUsername}
                                            </span>
                                        </div>
                                        <span className="text-[11px] text-[#777777]">
                                            {comment.createdAt}
                                        </span>
                                    </div>
                                    <p className="mt-1 pl-4 leading-relaxed text-[#252525]">
                                        {comment.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-[#777777]">
                            No replies yet. Be the first to join the discussion.
                        </p>
                    )}

                    <form onSubmit={handleReplySubmit} className="flex gap-2">
                        <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write a reply..."
                            className="flex-1 rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#252525] placeholder:text-[#777777] focus:border-[#6C63FF] focus:outline-none"
                        />
                        <button
                            type="submit"
                            aria-label="Send reply"
                            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#25213B] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#6C63FF]"
                        >
                            <Send className="h-3.5 w-3.5" />
                        </button>
                    </form>
                </div>
            )}
        </article>
    );
}