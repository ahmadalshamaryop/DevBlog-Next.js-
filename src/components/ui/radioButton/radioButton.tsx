"use client";

import { Theme, useTheme } from "@/app/context/themeContext";
import "./radioButton.css";

export default function RadioButton() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher">
      <div className="theme-options">
        {(["light", "dark"] as Theme[]).map((option) => (
          <label
            key={option}
            className={`theme-option ${theme === option ? "active" : ""}`}
          >
            <input
              type="radio"
              name="theme"
              value={option}
              checked={theme === option}
              onChange={() => setTheme(option)}
            />

            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
