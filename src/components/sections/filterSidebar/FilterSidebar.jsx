import React, { useState } from "react";
import { categories } from "../../../data/category"; // আপনার categories array file

export default function FilterSidebar() {
  const [openParent, setOpenParent] = useState(categories?.[0]?.name ?? null);
  const [price, setPrice] = useState(120);

  return (
    <div className="rounded-xl bg-white border border-[rgb(var(--color-border))] p-4">
      {/* Categories */}
      <Block title="Categories">
        <div className="space-y-2">
          {categories.map((cat) => {
            const isOpen = openParent === cat.name;
            return (
              <div
                key={cat.name}
                className="rounded-lg border border-[rgb(var(--color-border))] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenParent((p) => (p === cat.name ? null : cat.name))}
                  className="w-full flex items-center justify-between px-3 py-2 bg-[rgb(var(--color-background-soft))] hover:bg-white transition cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{cat.icon}</span>
                    <span className="text-sm font-semibold text-[rgb(var(--color-text))]">
                      {cat.name}
                    </span>
                  </div>
                  <span className="text-[rgb(var(--color-text-muted))]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-3 py-2 bg-white">
                    <div className="space-y-2">
                      {cat.children.map((child) => (
                        <label
                          key={child.name}
                          className="flex items-center gap-2 cursor-pointer text-xs text-[rgb(var(--color-text-muted))]"
                        >
                          <input type="checkbox" className="accent-[rgb(var(--color-primary))]" />
                          <span className="flex-1">{child.name}</span>
                          <span className="text-[10px] text-[rgb(var(--color-text-muted))]">
                            {child.count}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Block>

      {/* Brands (demo list) */}
      <Block title="Brands">
        <div className="max-h-44 overflow-y-auto pr-1 space-y-2 text-xs text-[rgb(var(--color-text-muted))]">
          {["Apple", "Samsung", "Xiaomi", "OnePlus", "Sony", "HP", "Dell"].map((b) => (
            <label key={b} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-[rgb(var(--color-primary))]" />
              <span className="flex-1">{b}</span>
            </label>
          ))}
        </div>
      </Block>

      {/* Tags */}
      <Block title="Tags">
        <div className="flex flex-wrap gap-2">
          {["New", "Trending", "Best", "Sale", "Hot"].map((t) => (
            <button
              key={t}
              type="button"
              className="rounded-full border border-[rgb(var(--color-border))] px-3 py-1 text-[11px] text-[rgb(var(--color-text-muted))] hover:border-[rgb(var(--color-primary))] hover:text-[rgb(var(--color-primary))] transition"
            >
              {t}
            </button>
          ))}
        </div>
      </Block>

      {/* Price */}
      <Block title="Price">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={200}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-[rgb(var(--color-accent))]"
          />
          <div className="flex items-center justify-between text-xs text-[rgb(var(--color-text-muted))]">
            <span>$0</span>
            <span className="font-semibold text-[rgb(var(--color-text))]">${price}</span>
            <span>$200</span>
          </div>
        </div>
      </Block>

      {/* On Sale */}
      <Block title="On Sale">
        <label className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-muted))] cursor-pointer">
          <input type="checkbox" className="accent-[rgb(var(--color-primary))]" />
          <span>Show only discounted</span>
        </label>
      </Block>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <div className="pb-4 mb-4 border-b border-[rgb(var(--color-border))] last:mb-0 last:pb-0 last:border-b-0">
      <div className="text-sm font-semibold text-[rgb(var(--color-text))] mb-3">
        {title}
      </div>
      {children}
    </div>
  );
}