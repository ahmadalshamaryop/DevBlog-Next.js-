import { PostI } from "@/core/interfaces/post.interface";
import type {
  CategoriesResponse,
  PostCreate,
  PostsResponse,
} from "@/core/types/types";
import { getUsers } from "../users/users-apis.service";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getPostsData(query: URLSearchParams) {
  const [postsResponse, categoriesResponse] = await Promise.all([
    fetch(`${BASE_URL}/posts?${query.toString()}`),
    fetch(`${BASE_URL}/categories`),
  ]);
  const { users, error, status: usersStatus } = await getUsers();

  if (!postsResponse.ok) {
    throw new Error("Failed to fetch posts");
  }

  if (error && usersStatus !== 403) {
    throw new Error("Failed to fetch users");
  }

  if (!categoriesResponse.ok) {
    throw new Error("Failed to fetch categories");
  }

  const [posts, categories] = await Promise.all([
    postsResponse.json() as Promise<PostsResponse>,
    categoriesResponse.json() as Promise<CategoriesResponse>,
  ]);

  return { posts, users: usersStatus === 403 ? undefined : users, categories };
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
