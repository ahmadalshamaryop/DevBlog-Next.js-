import { Post, Author } from "../utils/mock-data";

export type PostWithAuthor = Post & { author: Author };

export type PostsResponse = {
  posts: PostWithAuthor[];
  total: number;
  page: number;
  totalPages: number;
};
