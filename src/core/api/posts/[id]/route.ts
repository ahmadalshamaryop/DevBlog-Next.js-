import { posts, authors } from "@/core/utils/mock-data";
import { NextResponse } from "next/server";
 
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return NextResponse.json({ message: "Post not found" }, { status: 404 });
  }

  const author = authors.find((a) => a.id === post.authorId);
  return NextResponse.json({ ...post, author });
}
