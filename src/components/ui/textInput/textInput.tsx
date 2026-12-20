"use client";

import type { InputHTMLAttributes } from "react";
import "./textInput.css";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
}

export default function TextInput({
  label,
  error,
  helperText,
  id,
  className = "",
  ...props
}: TextInputProps) {
  const inputId =
    id ??
    label?.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-|-$/g, "");
  const errorId = inputId ? `${inputId}-error` : undefined;
  const helperId = inputId ? `${inputId}-helper` : undefined;

  return (
    <div className={`wrapper ${className}`}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={
          error ? errorId : helperText ? helperId : undefined
        }
        className={`input ${error ? "invalid" : ""}`}
      />

      {error && (
        <span id={errorId} className={"error"}>
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id={helperId} className={"helper"}>
          {helperText}
        </span>
      )}
    </div>
  );
}
