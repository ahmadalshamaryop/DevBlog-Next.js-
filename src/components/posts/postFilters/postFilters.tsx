"use client";

import { useRouter, useSearchParams } from "next/navigation";
import "./postFilters.css";
import SearchInput from "@/components/ui/searchInput/searchInput";
import Select from "@/components/ui/select/select";
import { CategoryI } from "@/core/interfaces/category.interface";
import { UserI } from "@/core/interfaces/user.interface";

type Props = {
  categories: CategoryI[];
  users: UserI[] | undefined;
};

export default function PostFilters({ categories, users }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const user = searchParams.get("user") || "";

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
      {users && (
        <div className="post-filters-select">
          <Select
            label="Filter by user"
            placeholder="All users"
            value={user}
            options={users.map((user) => ({
              value: String(user.id),
              label: user.name,
            }))}
            onChange={(value) => updateUrl("user", value)}
          />
        </div>
      )}
      {(q || category || user) && (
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
