import Pagination from "@/components/ui/pagination/pagination";
import { getPosts, getAuthors, getCategories } from "@/core/apis/api";
import "./posts.css";
import PostFilters from "@/components/posts/postFilters/postFilters";
import { Suspense } from "react";

type Props = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    author?: string;
    page?: string;
  }>;
};

export default async function PostsPage({ searchParams }: Props) {
  const { q = "", category = "", author = "", page = "1" } = await searchParams;

  const query = new URLSearchParams({ q, category, author, page }).toString();
  // const data = await getPosts(query);
  const authors = await getAuthors();
  const categories = await getCategories();

  return (
    <Suspense fallback={<>Loading...</>}>
      <div className="container posts-page">
        <h1 className="posts-title">Posts</h1>

        <div className="posts-filters">
          <PostFilters categories={categories} authors={authors} />
        </div>

        <p className="posts-empty">No posts found.</p>
      </div>
    </Suspense>
  );
}

//  {data.posts.length === 0 ? (
//       <p className="posts-empty">No posts found.</p>
//     ) : (
//       <>
//         {/* <PostGrid posts={data.posts} /> */}
//         <Pagination
//           page={data.page}
//           totalPages={data.totalPages}
//           total={data.total}
//         />
//       </>
//     )}
