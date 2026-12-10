import { Author, authors, categories, Category } from "../utils/mock-data";

export async function getAuthors(): Promise<Author[]> {
  return authors;
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}
