import { PostsResponse, PostWithAuthor } from "../types/types";
import { Author, Category } from "../utils/mock-data";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function getPosts(query: string): Promise<PostsResponse> {
  const res = await fetch(`${BASE_URL}/api/posts?${query}`, {
    cache: "no-store",
  });
  return res.json();
}

export async function getPost(id: string): Promise<PostWithAuthor | null> {
  const res = await fetch(`${BASE_URL}/api/posts/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export async function getAuthors(): Promise<Author[]> {
  const res = await fetch(`${BASE_URL}/api/authors`, { cache: "no-store" });
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/api/categories`, { cache: "no-store" });
  return res.json();
}
