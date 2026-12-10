import { NextRequest, NextResponse } from "next/server";
import { authors, posts } from "@/core/utils/mock-data";
import type { PostsResponse, PostWithAuthor } from "@/core/types/types";

const POSTS_PER_PAGE = 6;

const authorsById = new Map(authors.map((author) => [author.id, author]));

//dont ask me about it
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const q = (searchParams.get("q") ?? "").trim().toLowerCase();
    const category = searchParams.get("category") ?? "";

    const authorParam = searchParams.get("author");
    const parsedAuthor = authorParam ? Number(authorParam) : NaN;
    const authorId = Number.isInteger(parsedAuthor) ? parsedAuthor : undefined;

    const parsedPage = Number.parseInt(searchParams.get("page") ?? "", 10);
    const requestedPage = Number.isNaN(parsedPage) ? 1 : parsedPage;

    const filtered = posts.filter((post) => {
      if (q && !post.title.toLowerCase().includes(q)) return false;
      if (category && post.category !== category) return false;
      if (authorId !== undefined && post.authorId !== authorId) return false;
      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
    const page = Math.min(Math.max(requestedPage, 1), totalPages);

    const start = (page - 1) * POSTS_PER_PAGE;
    const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

    const postsWithAuthors: PostWithAuthor[] = [];
    for (const post of pagePosts) {
      const author = authorsById.get(post.authorId);
      if (!author) {
        console.error(`Missing author ${post.authorId} for post ${post.id}`);
        continue;
      }
      postsWithAuthors.push({ ...post, author });
    }

    const data: PostsResponse = {
      posts: postsWithAuthors,
      page,
      totalPages,
      total,
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/posts failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
