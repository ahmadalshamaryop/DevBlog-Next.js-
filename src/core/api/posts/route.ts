import { authors, posts } from "@/core/utils/mock-data";
import { NextRequest, NextResponse } from "next/server";

const LIMIT = 6;

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = (searchParams.get("q") || "").toLowerCase();
  const category = searchParams.get("category") || "";
  const author = searchParams.get("author") || "";
  const page = Number(searchParams.get("page")) || 1;

  const filtered = posts.filter((post) => {
    if (q && !post.title.toLowerCase().includes(q)) return false;
    if (category && post.category !== category) return false;
    if (author && post.authorId !== Number(author)) return false;
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / LIMIT));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * LIMIT;

  const list = filtered.slice(start, start + LIMIT).map((post) => ({
    ...post,
    author: authors.find((a) => a.id === post.authorId)!,
  }));

  return NextResponse.json({
    posts: list,
    total,
    page: currentPage,
    totalPages,
  });
}
