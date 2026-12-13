import { AuthorI } from "./author.interface";

export interface PostI {
  id: number;
  title: string;
  body: string;
  category: string;
  author_id: number;
  cover_image: string;
  author: AuthorI;
}
