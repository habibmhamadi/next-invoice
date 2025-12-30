"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2 font-medium rounded-lg
      transition-all duration-200 cursor-pointer
      disabled:opacity-50 disabled:cursor-not-allowed
      focus:outline-none focus:ring-2 focus:ring-offset-2
    `;

    const variants = {
      primary: `
        bg-gradient-to-r from-amber-500 to-orange-500 text-white
        hover:from-amber-600 hover:to-orange-600
        focus:ring-amber-500 shadow-md hover:shadow-lg
      `,
      secondary: `
        bg-slate-100 text-slate-700 border border-slate-200
        hover:bg-slate-200 focus:ring-slate-400
      `,
      ghost: `
        bg-transparent text-slate-600
        hover:bg-slate-100 focus:ring-slate-400
      `,
      danger: `
        bg-red-500 text-white
        hover:bg-red-600 focus:ring-red-500
      `,
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

