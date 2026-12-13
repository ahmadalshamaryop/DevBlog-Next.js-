import { PostI } from "@/core/interfaces/post.interface";
import type {
  AuthorsResponse,
  CategoriesResponse,
  PostCreate,
  PostsResponse,
} from "@/core/types/types";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getPostsData(query: URLSearchParams) {
  const [postsResponse, authorsResponse, categoriesResponse] =
    await Promise.all([
      fetch(`${BASE_URL}/posts?${query.toString()}`),
      fetch(`${BASE_URL}/authors`),
      fetch(`${BASE_URL}/categories`),
    ]);

  if (!postsResponse.ok) {
    throw new Error("Failed to fetch posts");
  }

  if (!authorsResponse.ok) {
    throw new Error("Failed to fetch authors");
  }

  if (!categoriesResponse.ok) {
    throw new Error("Failed to fetch categories");
  }

  const [posts, authors, categories] = await Promise.all([
    postsResponse.json() as Promise<PostsResponse>,
    authorsResponse.json() as Promise<AuthorsResponse>,
    categoriesResponse.json() as Promise<CategoriesResponse>,
  ]);

  return { posts, authors, categories };
}

export async function getPost(id: string): Promise<PostI> {
  const response = await fetch(`${BASE_URL}/posts/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Post not found");
    }

    throw new Error("Failed to fetch post");
  }

  return response.json();
}

export async function createPost(post: PostCreate) {
  const response = await fetch(`${BASE_URL}/posts/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(error?.detail || "Failed to create post");
  }

  return response.json();
}
