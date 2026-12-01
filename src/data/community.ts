import { CommunityPost } from "@/types/community";
import { NOVELS } from "@/data/novels";

export const initialCommunityPosts: CommunityPost[] = [
    {
        id: "post-1",
        authorName: "Nearby",
        authorUsername: "@nearby",
        authorRole: "Author",
        category: "Discussions",
        title: "How do you pace mystery clues without giving away the twist too early?",
        content:
            "While outlining the later chapters of The Hollow Moon, I noticed readers either catch the foreshadowing immediately or miss it completely. Curious how other writers and mystery fans balance subtle clues with satisfying reveals.",
        linkedNovelId: NOVELS[1]?.id ?? NOVELS[0]?.id,
        likes: 24,
        isLiked: false,
        isBookmarked: false,
        createdAt: "2h ago",
        comments: [
            {
                id: "c-101",
                authorName: "Alya Putri",
                authorUsername: "@alyareads",
                content:
                    "I love when a clue feels like normal character behavior on the first read, then clicks completely once the twist lands!",
                createdAt: "1h ago",
            },
            {
                id: "c-102",
                authorName: "Raka Pratama",
                authorUsername: "@rakawrites",
                content:
                    "Rule of three usually works great—one tiny detail early, one red herring, and one clear connection right before the climax.",
                createdAt: "42m ago",
            },
        ],
    },
    {
        id: "post-2",
        authorName: "Alya Putri",
        authorUsername: "@alyareads",
        authorRole: "Reader",
        category: "Recommendations",
        title: "Looking for slow-burn Fantasy & Adventure novels with rich worldbuilding",
        content:
            "Just finished catching up on Crystal Claws and now I have a huge reading hangover. Drop your favorite stories on Furvel with deep lore, found family dynamics, and atmospheric settings.",
        linkedNovelId: NOVELS[0]?.id,
        likes: 31,
        isLiked: true,
        isBookmarked: true,
        createdAt: "5h ago",
        comments: [
            {
                id: "c-201",
                authorName: "Sora Lin",
                authorUsername: "@soralin",
                content:
                    "Check out the Fantasy and Adventure genre tabs—there are a few hidden gems with multi-arc worldbuilding.",
                createdAt: "3h ago",
            },
        ],
    },
    {
        id: "post-3",
        authorName: "Raka Pratama",
        authorUsername: "@rakawrites",
        authorRole: "Author",
        category: "Writing Tips",
        title: "Keeping chapter hooks sharp for serial novel readers",
        content:
            "Serial fiction thrives on momentum. Ending a chapter on an emotional decision rather than just an action cliffhanger tends to keep readers way more invested in the next update.",
        likes: 19,
        isLiked: false,
        isBookmarked: false,
        createdAt: "1d ago",
        comments: [],
    },
    {
        id: "post-4",
        authorName: "Sora Lin",
        authorUsername: "@soralin",
        authorRole: "Reader",
        category: "Book Clubs",
        title: "Weekend Readalong: Late-night Thriller & Horror picks",
        content:
            "Hosting an informal weekend readalong starting with After Midnight. Share your theories and favorite eerie moments in the replies below!",
        linkedNovelId: NOVELS[2]?.id ?? NOVELS[0]?.id,
        likes: 15,
        isLiked: false,
        isBookmarked: false,
        createdAt: "2d ago",
        comments: [
            {
                id: "c-401",
                authorName: "Nearby",
                authorUsername: "@nearby",
                content:
                    "Excited to see everyone's reactions to the train station sequence!",
                createdAt: "1d ago",
            },
        ],
    },
];