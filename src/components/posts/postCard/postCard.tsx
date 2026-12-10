"use client";
import Badge from "@/components/ui/badge/badge";
import { PostWithAuthor } from "@/core/types/types";
import { formatDate } from "@/core/utils/utils";
import "./postCard.css";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function PostCard({ post }: { post: PostWithAuthor }) {
  const router = useRouter();

  const initials = post.author.name
    .split(" ")
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function navigateToDetails() {
    router.push(`/posts/${post.id}`);
  }

  return (
    <div onClick={navigateToDetails} className="posts-card">
      <div className="posts-card-cover">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="posts-card-image"
        />
      </div>

      <div className="posts-card-content">
        <Badge>{post.category}</Badge>

        <h2>{post.title}</h2>

        <div className="posts-meta">
          <div className="posts-avatar">{initials}</div>

          <span>{post.author.name}</span>
          <span className="posts-meta-separator">·</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </div>
    </div>
  );
}
