import { PostI } from "@/core/interfaces/post.interface";
import type {
  CategoriesResponse,
  PostCreate,
  PostsResponse,
} from "@/core/types/types";
import { getUsers } from "../users/users-apis.service";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

async function fetchJson<T>(url: string, errorMessage: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function getPostsData(query: URLSearchParams) {
  const [posts, categories, usersResult] = await Promise.all([
    fetchJson<PostsResponse>(
      `${BASE_URL}/posts?${query.toString()}`,
      "Failed to fetch posts",
    ),
    fetchJson<CategoriesResponse>(
      `${BASE_URL}/categories`,
      "Failed to fetch categories",
    ),
    getUsers(2),
  ]);

  const { users, error, status } = usersResult;

  if (error && status !== 403) {
    throw new Error("Failed to fetch users");
  }

  return {
    posts,
    categories,
    users: status === 403 ? undefined : users,
  };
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
