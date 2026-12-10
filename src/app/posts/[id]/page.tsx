import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "./post.css";
import Badge from "@/components/ui/badge/badge";
import { getPost } from "../posts-api.service";
import { PostWithAuthor } from "@/core/types/types";
import { formatDate } from "@/core/utils/utils";
import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "post  - devblog",
  description: "post page of devblog.",
};

async function PostContent({ params }: Props) {
  const { id } = await params;
  const post: PostWithAuthor = await getPost(id);

  if (!post) {
    notFound();
  }

  const initials = post.author.name
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="container container-narrow post-page">
      <Link href="/posts" className="post-back">
        ← Back to posts
      </Link>

      <div className="post-cover">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(min-width: 800px) 760px, 100vw"
          priority
        />
      </div>

      <Badge>{post.category}</Badge>
      <h1 className="post-title">{post.title}</h1>
      <div className="posts-meta">
        <div className="posts-avatar">{initials}</div>

        <span>{post.author.name}</span>
        <span className="posts-meta-separator">·</span>
        <span>{formatDate(post.createdAt)}</span>
      </div>
      <p className="post-body">{post.body}</p>
    </div>
  );
}

export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading post...</p>}>
      <PostContent params={params} />
    </Suspense>
  );
}
