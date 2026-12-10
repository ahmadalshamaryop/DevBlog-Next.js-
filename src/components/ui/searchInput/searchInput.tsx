"use client";

import { useEffect, useState } from "react";
import "./searchInput.css";

type Props = {
  value: string;
  onSearch: (value: string) => void;
};

export default function SearchInput({ value, onSearch }: Props) {
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text.trim() !== value) onSearch(text.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div className="search-input">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search posts by title..."
        aria-label="Search posts by title"
      />
    </div>
  );
}
