import { NextRequest, NextResponse } from "next/server";
import { authors, posts } from "@/core/utils/mock-data";
import type { PostsResponse, PostWithAuthor } from "@/core/types/types";

const POSTS_PER_PAGE = 6;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";
  const authorId = Number(searchParams.get("author"));
  const requestedPage = Number(searchParams.get("page")) || 1;

  const filtered = posts.filter((post) => {
    if (q && !post.title.toLowerCase().includes(q)) return false;

    if (category && post.category !== category) return false;

    if (authorId && post.authorId !== authorId) return false;

    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

  const page = Math.min(Math.max(Math.floor(requestedPage), 1), totalPages);

  const start = (page - 1) * POSTS_PER_PAGE;
  const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  const postsWithAuthors: PostWithAuthor[] = pagePosts.map((post) => {
    const author = authors.find((item) => item.id === post.authorId);

    if (!author) {
      throw new Error(`Missing author ${post.authorId} for post ${post.id}`);
    }

    return {
      ...post,
      author,
    };
  });

  const data: PostsResponse = {
    posts: postsWithAuthors,
    page,
    totalPages,
    total,
  };

  return NextResponse.json(data);
}
