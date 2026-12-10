import { getAuthors, getCategories } from "@/core/apis/api";

export async function getPostsData(query: URLSearchParams) {
  Object.entries(query).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });

  const [postsResponse, authors, categories] = await Promise.all([
    fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/posts?${query.toString()}`,
    ),
    getAuthors(),
    getCategories(),
  ]);

  if (!postsResponse.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await postsResponse.json();

  return { data, authors, categories };
}

export async function getPost(id: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/posts/${id}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  return response.json();
}
