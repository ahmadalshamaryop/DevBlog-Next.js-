"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import "./pagination.css";

type Props = {
  page: number;
  pageSize: number;
  totalPages: number;
  total: number;
};

export default function Pagination({
  page,
  pageSize,
  totalPages,
  total,
}: Props) {
  const searchParams = useSearchParams();

  function getHref(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (newPage > 1) {
      params.set("page", String(newPage));
    } else {
      params.delete("page");
    }

    const query = params.toString();

    return query ? `/posts?${query}` : "/posts";
  }

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination">
      <p className="pagination-info">
        Showing {start}–{end} of {total} posts
      </p>

      <div className="pagination-desktop">
        {page > 1 ? (
          <Link href={getHref(page - 1)} className="pagination-btn">
            ← Previous
          </Link>
        ) : (
          <span className="pagination-btn disabled">← Previous</span>
        )}

        {pages.map((p) => (
          <Link
            key={p}
            href={getHref(p)}
            className={p === page ? "pagination-btn current" : "pagination-btn"}
          >
            {p}
          </Link>
        ))}

        {page < totalPages ? (
          <Link href={getHref(page + 1)} className="pagination-btn">
            Next →
          </Link>
        ) : (
          <span className="pagination-btn disabled">Next →</span>
        )}
      </div>

      <div className="pagination-mobile">
        {page > 1 ? (
          <Link href={getHref(page - 1)} className="pagination-btn">
            ← Prev
          </Link>
        ) : (
          <span className="pagination-btn disabled">← Prev</span>
        )}

        <span className="pagination-page">
          Page {page} of {totalPages}
        </span>

        {page < totalPages ? (
          <Link href={getHref(page + 1)} className="pagination-btn">
            Next →
          </Link>
        ) : (
          <span className="pagination-btn disabled">Next →</span>
        )}
      </div>
    </div>
  );
}
