import { PostsResponse, PostWithAuthor } from "../types/types";
import {
  Author,
  authors,
  categories,
  Category,
  posts,
} from "../utils/mock-data";

export async function getPosts(_query: string): Promise<PostsResponse> {
  const res = await posts;

  return {
    posts: res as PostWithAuthor[],
    page: 1,
    totalPages: 1,
    total: res.length,
  };
}

export async function getPost(id: string): Promise<PostWithAuthor | null> {
  const res = await posts.find((post) => post.id === parseInt(id));

  return res ? (res as PostWithAuthor) : null;
}

export async function getAuthors(): Promise<Author[]> {
  const res = await authors;
  return res as Author[];
}

export async function getCategories(): Promise<Category[]> {
  const res = await categories;
  return res as Category[];
}
