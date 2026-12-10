import type { PostsResponse, PostWithAuthor } from "../types/types";
import {
  Author,
  authors,
  categories,
  Category,
  Post,
  posts,
} from "../utils/mock-data";

const POSTS_PER_PAGE = 6;

export async function getPosts(
  query: string | URLSearchParams,
): Promise<PostsResponse> {
  const searchParams =
    typeof query === "string" ? new URLSearchParams(query) : query;
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";
  const author = Number(searchParams.get("author"));
  const requestedPage = Number(searchParams.get("page")) || 1;

  const filtered = posts.filter((post) => {
    if (q && !post.title.toLowerCase().includes(q)) return false;
    if (category && post.category !== category) return false;
    if (author && post.authorId !== author) return false;
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
  const page = Math.min(Math.max(Math.floor(requestedPage), 1), totalPages);
  const start = (page - 1) * POSTS_PER_PAGE;
  const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  return {
    posts: pagePosts.map((post): PostWithAuthor => {
      const author = authors.find((item) => item.id === post.authorId);
      if (!author) {
        throw new Error(`Missing author ${post.authorId} for post ${post.id}`);
      }

      return { ...post, author };
    }),
    page,
    totalPages,
    total,
  };
}

export async function getPost(id: string): Promise<PostWithAuthor | null> {
  const res = await posts.find((post) => post.id === parseInt(id));

  if (!res) return null;

  const author = authors.find((item) => item.id === res.authorId);
  return author ? { ...res, author } : null;
}

export async function getAuthors(): Promise<Author[]> {
  return authors;
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export type PostsQueryParams = {
  q?: string;
  category?: string;
  author?: string;
  page?: string;
  pageSize?: number;
};

export type PostsQueryResult = {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function queryPosts(params: PostsQueryParams): PostsQueryResult {
  const pageSize = params.pageSize ?? 6;
  const requestedPage = parsePositiveInt(params.page, 1);

  let filtered: Post[] = posts;

  // 1. Search by title (case-insensitive)
  const searchTerm = (params.q ?? "").trim().toLowerCase();
  if (searchTerm.length > 0) {
    filtered = filtered.filter((post) =>
      post.title.toLowerCase().includes(searchTerm),
    );
  }

  // 2. Filter by category if a specific one is chosen
  const category = (params.category ?? "").trim();
  if (category.length > 0 && category.toLowerCase() !== "all") {
    filtered = filtered.filter((post) => post.category === category);
  }

  // 3. Filter by author id if a specific one is chosen
  const author = (params.author ?? "").trim();
  if (author.length > 0 && author.toLowerCase() !== "all") {
    const authorId = Number(author);
    if (Number.isInteger(authorId) && authorId > 0) {
      filtered = filtered.filter((post) => post.authorId === authorId);
    }
  }

  // 4. Calculate total items, total pages, and safe current page
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(requestedPage, totalPages);

  // 5. Slice only the posts belonging to currentPage
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedPosts = filtered.slice(startIndex, startIndex + pageSize);

  return {
    posts: paginatedPosts,
    total,
    page: currentPage,
    pageSize,
    totalPages,
  };
}
