import React from "react";
import categories from "../../../data/categories.json"; 

export default function MarketCategorySection({
  title = "My Market Category",
  items = categories,
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
   
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-[rgb(var(--color-text))]">
          {title}
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-y-10 gap-x-4">
        {items.map((cat, idx) => (
          <a
            key={`${cat.name}-${idx}`}
            href={cat.href || "#"}
            className="category-item flex flex-col items-center text-center group"
          >
            <div
              className={[
                "icon-container w-24 h-24 md:w-28 md:h-28 rounded-full",
                "bg-[rgba(var(--color-primary))]/10",
                "border-2 border-transparent",
                "flex items-center justify-center mb-3 transition-all",
              ].join(" ")}
            >
              <img
                src={cat.image}
                alt={`${cat.name} Icon`}
                className="w-15 h-15 rounded-sm object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>

            <span className="category-title text-sm md:text-base text-[rgba(var(--color-text),0.82)] transition-colors">
              {cat.name}
            </span>
          </a>
        ))}
      </div>

      {/* ✅ Theme-based hover CSS */}
      <style>{`
        .category-item {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .category-item:hover .icon-container {
          transform: translateY(-5px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.08),
                      0 12px 24px rgba(var(--color-primary), 0.18);
          border-color: rgb(var(--color-primary));
        }

        .category-item:hover .category-title {
          color: rgb(var(--color-primary));
          font-weight: 600;
        }
      `}</style>
    </section>
  );
}