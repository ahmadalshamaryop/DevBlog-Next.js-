import Pagination from "@/components/ui/pagination/pagination";
import "./posts.css";
import PostFilters from "@/components/posts/postFilters/postFilters";
import { Suspense } from "react";
import PostCard from "@/components/posts/postCard/postCard";
import type {
  CategoriesResponse,
  PostsResponse,
  UsersResponse,
} from "@/core/types/types";
import { getPostsData } from "./posts-api.service";
import { Metadata } from "next";
import { UserI } from "@/core/interfaces/user.interface";
import CreatePostDialog from "@/components/posts/createPost/createPostDialog";
import { Role } from "@/core/enums/user.enm";
import { getCurrentUserRole } from "../users/users-apis.service";

export const metadata: Metadata = {
  title: "posts - devblog",
  description: "posts page of devblog.",
};

type Props = {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    author_id?: string | string[];
    page?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}

async function PostsContent({ searchParams }: Props) {
  const isAdmin = (await getCurrentUserRole()) === Role.ADMIN;

  const params = await searchParams;

  const filters = {
    q: firstValue(params.q),
    category: firstValue(params.category),
    author_id: firstValue(params.author_id),
    page: firstValue(params.page) || "1",
  };

  const query = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value),
  );

  const data = await getPostsData(query);

  const categories: CategoriesResponse = data.categories;
  const postsData: PostsResponse = data.posts;
  const users: UserI[] | undefined = data.users;

  const totalPages = Math.ceil(postsData.total / postsData.page_size);

  return (
    <div className="container posts-page">
      <div className="posts-header">
        <h1 className="posts-title">Posts</h1>
        {isAdmin && <CreatePostDialog users={users} categories={categories} />}
      </div>

      <div className="posts-filters">
        <PostFilters categories={categories} users={users || undefined} />
      </div>

      {postsData.items.length === 0 ? (
        <p className="posts-empty">No posts found.</p>
      ) : (
        <>
          <div className="posts-list">
            {postsData.items.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <Pagination
            page={postsData.page}
            pageSize={postsData.page_size}
            totalPages={totalPages}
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
