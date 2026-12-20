import { UserI } from "./user.interface";

export interface PostI {
  id: number;
  title: string;
  body: string;
  category: string;
  user_id: number;
  cover_image: string;
  user: UserI;
}
