export type GenreSlug =
    | "fantasy"
    | "romance"
    | "horror"
    | "mystery"
    | "adventure"
    | "sci-fi"
    | "drama"
    | "comedy"
    | "action"
    | "thriller";

export interface Genre {
    id: string;
    name: string;
    slug: GenreSlug;
    description: string;
}