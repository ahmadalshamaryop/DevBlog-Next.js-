import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import "./post.css";
import Badge from "@/components/ui/badge/badge";
import { getPost } from "@/core/apis/api";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
      {/* <PostMeta author={post.author} date={post.createdAt} big by /> */}
      <p className="post-body">{post.body}</p>
    </div>
  );
}
