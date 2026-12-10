import Pagination from "@/components/ui/pagination/pagination";
import { getPosts, getAuthors, getCategories } from "@/core/apis/api";
import "./posts.css";
import PostFilters from "@/components/posts/postFilters/postFilters";
import { Suspense } from "react";
import Badge from "@/components/ui/badge/badge";
import { formatDate } from "@/core/utils/utils";
import PostCard from "@/components/posts/postCard/postCard";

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

  const query = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });

  const [data, authors, categories] = await Promise.all([
    getPosts(query),
    getAuthors(),
    getCategories(),
  ]);

  return (
    <div className="container posts-page">
      <h1 className="posts-title">Posts</h1>

      <div className="posts-filters">
        <PostFilters categories={categories} authors={authors} />
      </div>

      {data.posts.length === 0 ? (
        <p className="posts-empty">No posts found.</p>
      ) : (
        <>
          <div className="posts-list">
            {data.posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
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
