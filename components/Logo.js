"use client";

export default function Logo({ size = "default", className = "" }) {
  const sizes = {
    small: "w-8 h-8 text-sm",
    default: "w-10 h-10 text-base",
    large: "w-14 h-14 text-xl",
  };
  const s = sizes[size] || sizes.default;

  return (
    <div
      className={`${s} rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white shrink-0 ${className}`}
      aria-hidden
    >
      HP
    </div>
  );
}
