import React from "react";
import { iconChar } from "./iconChar";

export default function IconBtn({ badge, label }) {
  return (
    <button
      className="relative w-10 h-10 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] hover:bg-[rgb(var(--color-background-soft))] text-[rgb(var(--color-text))]"
      aria-label={label}
      title={label}
      type="button"
    >
      <span className="text-sm">{iconChar(label)}</span>
      {typeof badge === "number" && badge > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[rgb(var(--color-primary))] text-white text-[10px] font-bold flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}