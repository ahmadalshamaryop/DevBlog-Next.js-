"use client";

import { useRouter, useSearchParams } from "next/navigation";
import "./postFilters.css";
import SearchInput from "@/components/ui/searchInput/searchInput";
import Select from "@/components/ui/select/select";
import { Category, Author } from "@/core/utils/mock-data";
import { CategoryI } from "@/core/interfaces/category.interface";

type Props = {
  categories: CategoryI[];
  authors: Author[];
};

export default function PostFilters({ categories, authors }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const author = searchParams.get("author") || "";

  function updateUrl(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    params.delete("page");
    router.push(`/posts?${params.toString()}`);
  }

  return (
    <div className="post-filters">
      <div className="post-filters-search">
        <SearchInput value={q} onSearch={(value) => updateUrl("q", value)} />
      </div>
      <div className="post-filters-select">
        <Select
          label="Filter by category"
          placeholder="All categories"
          value={category}
          options={categories.map((category) => ({
            value: category.name,
            label: category.name,
          }))}
          onChange={(value) => updateUrl("category", value)}
        />
      </div>
      <div className="post-filters-select">
        <Select
          label="Filter by author"
          placeholder="All authors"
          value={author}
          options={authors.map((author) => ({
            value: String(author.id),
            label: author.name,
          }))}
          onChange={(value) => updateUrl("author", value)}
        />
      </div>
      {(q || category || author) && (
        <button
          className="post-filters-clear"
          onClick={() => router.push("/posts")}
        >
          ✕ Clear filters
        </button>
      )}
    </div>
  );
}
