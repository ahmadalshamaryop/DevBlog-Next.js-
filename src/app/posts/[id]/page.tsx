import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "./post.css";
import Badge from "@/components/ui/badge/badge";
import { getPost } from "../posts-api.service";

type Props = {
  params: Promise<{ id: string }>;
};

async function PostContent({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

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
