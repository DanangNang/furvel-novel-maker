import { GenreSlug } from "./genre";

export interface Novel {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    genres: GenreSlug[];
    authorName: string;
    authorUsername: string;
    coverBg: string;
    coverAccent: string;
    chaptersCount: number;
}