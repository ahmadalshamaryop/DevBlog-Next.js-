import { UserI } from "../interfaces/user.interface";
import { CategoryI } from "../interfaces/category.interface";
import { PostI } from "../interfaces/post.interface";

export type PostsResponse = {
  items: PostI[];
  total: number;
  page: number;
  page_size: number;
};

export type CategoriesResponse = CategoryI[];

export type UsersResponse = {
  users: UserI[];
};

export interface PostCreate {
  title: string;
  category: string;
  author_id: number;
  cover_image: string;
  body: string;
}
