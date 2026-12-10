import Pagination from "@/components/ui/pagination/pagination";
import "./posts.css";
import PostFilters from "@/components/posts/postFilters/postFilters";
import { Suspense } from "react";
import PostCard from "@/components/posts/postCard/postCard";
import type { PostsResponse } from "@/core/types/types";
import { getPostsData } from "./posts-api.service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "posts - devblog",
  description: "posts page of devblog.",
};

type Props = {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    author?: string | string[];
    page?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}

async function PostsContent({ searchParams }: Props) {
  const params = await searchParams;

  const filters = {
    q: firstValue(params.q),
    category: firstValue(params.category),
    author: firstValue(params.author),
    page: firstValue(params.page) || "1",
  };

  const query = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value),
  );

  const data = await getPostsData(query);
  const authors = data.authors;
  const categories = data.categories;
  const postsData: PostsResponse = data.data;

  return (
    <div className="container posts-page">
      <h1 className="posts-title">Posts</h1>

      <div className="posts-filters">
        <PostFilters categories={categories} authors={authors} />
      </div>

      {postsData.posts.length === 0 ? (
        <p className="posts-empty">No posts found.</p>
      ) : (
        <>
          <div className="posts-list">
            {postsData.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <Pagination
            page={postsData.page}
            totalPages={postsData.totalPages}
            total={postsData.total}
          />
        </>
      )}
    </div>
  );
}

export default function PostsPage(props: Props) {
  return (
    <Suspense fallback={<>Loading...</>}>
      <PostsContent {...props} />
    </Suspense>
  );
}
