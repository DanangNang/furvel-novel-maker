export type CommunityCategory =
    | "Recommendations"
    | "Discussions"
    | "Writing Tips"
    | "Book Clubs";

export interface CommunityComment {
    id: string;
    authorName: string;
    authorUsername: string;
    content: string;
    createdAt: string;
}

export interface CommunityPost {
    id: string;
    authorName: string;
    authorUsername: string;
    authorRole: "Author" | "Reader";
    category: CommunityCategory;
    title: string;
    content: string;
    linkedNovelId?: string;
    likes: number;
    isLiked?: boolean;
    isBookmarked?: boolean;
    createdAt: string;
    comments: CommunityComment[];
}