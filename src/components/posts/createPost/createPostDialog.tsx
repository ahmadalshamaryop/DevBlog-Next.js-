"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { PostCreate } from "@/core/types/types";
import { createPost } from "@/app/posts/posts-api.service";
import "./createPostDialog.css";
import { CategoryI } from "@/core/interfaces/category.interface";

interface Author {
  id: number;
  name: string;
  role: string;
}

interface Props {
  authors: Author[];
  categories: CategoryI[];
}

const initialForm: PostCreate = {
  title: "",
  category: "",
  author_id: 0,
  cover_image: "",
  body: "",
};

export default function CreatePostDialog({ authors, categories }: Props) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<PostCreate>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "author_id" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await createPost(formData);

      setFormData(initialForm);
      setIsOpen(false);

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="create-post-btn"
        onClick={() => setIsOpen(true)}
      >
        + Create Post
      </button>

      {isOpen && (
        <div
          className="dialog-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              setIsOpen(false);
            }
          }}
        >
          <div
            className="create-post-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-post-title"
          >
            <div className="dialog-header">
              <div>
                <h2 id="create-post-title">Create a post</h2>
                <p>Share something interesting with your readers.</p>
              </div>

              <button
                type="button"
                className="dialog-close"
                onClick={() => setIsOpen(false)}
                disabled={loading}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="dialog-form">
                <div className="form-group">
                  <label htmlFor="title">Title</label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="Enter post title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select category</option>

                      {categories.map((category) => (
                        <option key={category.name} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="author_id">Author</label>
                    <select
                      id="author_id"
                      name="author_id"
                      value={formData.author_id || ""}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select author</option>

                      {authors.map((author) => (
                        <option key={author.id} value={author.id}>
                          {author.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="cover_image">Cover image URL</label>
                  <input
                    id="cover_image"
                    name="cover_image"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={formData.cover_image}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="body">Content</label>
                  <textarea
                    id="body"
                    name="body"
                    placeholder="Write your post..."
                    rows={6}
                    value={formData.body}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="dialog-error" role="alert">
                  {error}
                </p>
              )}

              <div className="dialog-actions">
                <button
                  type="button"
                  className="dialog-cancel"
                  onClick={() => setIsOpen(false)}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="dialog-submit"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
