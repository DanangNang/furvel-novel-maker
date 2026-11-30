import { Genre } from "@/types/genre";

export const GENRES: Genre[] = [
    {
        id: "genre-fantasy",
        name: "Fantasy",
        slug: "fantasy",
        description: "Explore stories from the Fantasy genre.",
    },
    {
        id: "genre-romance",
        name: "Romance",
        slug: "romance",
        description: "Explore stories from the Romance genre.",
    },
    {
        id: "genre-horror",
        name: "Horror",
        slug: "horror",
        description: "Explore stories from the Horror genre.",
    },
    {
        id: "genre-mystery",
        name: "Mystery",
        slug: "mystery",
        description: "Explore stories from the Mystery genre.",
    },
    {
        id: "genre-adventure",
        name: "Adventure",
        slug: "adventure",
        description: "Explore stories from the Adventure genre.",
    },
    {
        id: "genre-sci-fi",
        name: "Sci-Fi",
        slug: "sci-fi",
        description: "Explore stories from the Sci-Fi genre.",
    },
    {
        id: "genre-drama",
        name: "Drama",
        slug: "drama",
        description: "Explore stories from the Drama genre.",
    },
    {
        id: "genre-comedy",
        name: "Comedy",
        slug: "comedy",
        description: "Explore stories from the Comedy genre.",
    },
    {
        id: "genre-action",
        name: "Action",
        slug: "action",
        description: "Explore stories from the Action genre.",
    },
    {
        id: "genre-thriller",
        name: "Thriller",
        slug: "thriller",
        description: "Explore stories from the Thriller genre.",
    },
];

export function getGenreBySlug(slug: string): Genre | undefined {
    return GENRES.find((genre) => genre.slug.toLowerCase() === slug.toLowerCase());
}