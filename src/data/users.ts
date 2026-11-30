import { UserAccount } from "@/types/user";

export const MOCK_USERS: UserAccount[] = [
    {
        id: "user-1",
        name: "Nearby",
        username: "@nearby",
        email: "nearby@furvel.example",
        bio: "Writing quiet fantasy worlds and midnight mysteries.",
        novelsCount: 3,
    },
    {
        id: "user-2",
        name: "Clara Vance",
        username: "@claravance",
        email: "clara@furvel.example",
        bio: "Sci-fi storyteller obsessed with distant horizons and orbital stations.",
        novelsCount: 2,
    },
    {
        id: "user-3",
        name: "Julian Mercer",
        username: "@jmercer",
        email: "julian@furvel.example",
        bio: "Crafting slow-burn drama, winter letters, and grounded characters.",
        novelsCount: 2,
    },
    {
        id: "user-4",
        name: "Sora Takahashi",
        username: "@sorat",
        email: "sora@furvel.example",
        bio: "Action, lighthearted comedy, and chaotic academy adventures.",
        novelsCount: 3,
    },
];

export const DEFAULT_SIMULATED_USER: UserAccount = {
    id: "user-session",
    name: "User",
    username: "@user",
    email: "user@furvel.example",
    bio: "Avid reader exploring new worlds on Furvel.",
    novelsCount: 0,
};