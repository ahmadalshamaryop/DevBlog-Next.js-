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
  className = "",
  ...props
}: TextInputProps) {
  return (
    <div className={`wrapper ${className}`}>
      {label && (
        <label htmlFor={label} className={label}>
          {label}
        </label>
      )}

      <input
        {...props}
        id={label}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${label}-error` : helperText ? `${label}-helper` : undefined
        }
        className={`input ${error ? "invalid" : ""}`}
      />

      {error && (
        <span id={`${label}-error`} className={"error"}>
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id={`${label}-helper`} className={"helper"}>
          {helperText}
        </span>
      )}
    </div>
  );
}
