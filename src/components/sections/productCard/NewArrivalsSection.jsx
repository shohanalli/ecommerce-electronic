import React, { useState } from "react";
import { useCart } from "../../common/cartContext/CartContext";
import { useQuickView } from "../quickViewModal/QuickViewContext";


export default function NewArrivalsSection({ data }) {
  const [activeId, setActiveId] = useState(null);
  const { addItem } = useCart(); // <-- get addItem from context
  const sectionTitle = data?.sectionTitle ?? "New Arrivals";
  const viewMoreHref = data?.viewMoreHref ?? "all-product";
  const products = data?.products ?? [];
  const { openQuickView } = useQuickView();
  // helpers
  const formatMoney = (v) => {
    if (v === undefined || v === null || v === "") return "";
    const n = Number(v);
    if (!Number.isNaN(n)) return `$${n.toFixed(2)}`;
    return String(v);
  };

  const isTouch = () =>
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: coarse)")?.matches ||
      "ontouchstart" in window);

  const onCardToggle = (id) => {
    // mobile / touch: tap toggles
    if (isTouch()) setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[rgb(var(--color-background))]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">
            {sectionTitle}
          </h2>

          <a
            href={viewMoreHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition"
          >
            View More
            <span aria-hidden className="text-base leading-none">
              →
            </span>
          </a>
        </div>

        {/* Grid: mobile 1, sm 2, lg 4 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => {
            const id = p.id ?? p.title;
            const expanded = activeId === id;

            const rating = Math.max(0, Math.min(5, Number(p.rating ?? 3)));
            const price = formatMoney(p.price ?? 27.27);
            const sale = formatMoney(p.salePrice ?? 18.73);
            const available = p.available ?? 20;
            const badge = p.badge; // optional

            return (
              <article
                key={id}
                onClick={() => onCardToggle(id)}
                className={[
                  "group relative overflow-hidden rounded-xl",
                  "border border-[rgb(var(--color-border))] bg-white",
                  "shadow-[0_6px_18px_rgba(0,0,0,0.06)]",
                  "transition",
                  "h-[320px] lg:h-[350px]", // <-- fixed height to keep same like screenshot
                  "cursor-pointer", // desktop hover, mobile tap
                ].join(" ")}
              >
                {/* ===== Compact (default) ===== */}
                <div
                  className={[
                    "absolute inset-0",
                    "p-4",
                    "transition-all duration-300",
                    // show when NOT expanded; hide on hover or when mobile-expanded
                    expanded
                      ? "opacity-0 pointer-events-none"
                      : "opacity-100",
                    "group-hover:opacity-0 group-hover:pointer-events-none",
                  ].join(" ")}
                >
                  {/* Top meta */}
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-medium text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))] px-2 py-1 rounded-md">
                      Products Available
                    </span>
                    <span className="text-xs font-semibold text-[rgb(var(--color-text))]">
                      {available}
                    </span>
                  </div>

                  {/* Image */}
                  <a href="product-details" className="mb-3 flex h-[160px] items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  {/* Rating */}
                  <Stars value={rating} />

                  {/* Title */}
                  <a className="mt-2 line-clamp-2 text-sm font-semibold text-[rgb(var(--color-text))]" href="product-details">
                    {p.title}
                  </a>

                  {/* Price row */}
                  <a href="product-details" className="mt-3 flex items-center gap-2">
                    <span className="text-sm font-semibold text-[rgb(var(--color-text))]">
                      {price}
                    </span>
                    <span className="text-sm font-semibold text-[rgb(var(--color-danger))]">
                      {sale}
                    </span>
                  </a>
                </div>

                {/* ===== Expanded (hover / tap) ===== */}
                <div
                  className={[
                    "absolute inset-0",
                    "p-4",
                    "transition-all duration-300",
                    // show on hover or when mobile-expanded
                    expanded ? "opacity-100" : "opacity-0 pointer-events-none",
                    "group-hover:opacity-100 group-hover:pointer-events-auto",
                  ].join(" ")}
                >
                  {/* Badge */}
                  {!!badge && (
                    <div className="absolute left-4 top-4 z-10">
                      <span className="rounded-full bg-[rgb(var(--color-success))] px-2 py-1 text-[10px] font-bold text-white">
                        {badge}
                      </span>
                    </div>
                  )}

                  {/* Right icons */}
                  <div className="absolute right-4 cursor-pointer top-16 z-10 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openQuickView(p);
                      }}
                    >
                      <IconBtn title="Details">
                        <IconExpand />
                      </IconBtn>
                    </button>
                    <IconBtn title="Wishlist">
                      <IconHeart />
                    </IconBtn>
                    <IconBtn title="Compare">
                      <IconRefresh />
                    </IconBtn>
                  </div>

                  {/* Big image */}
                  <a href="product-details" className="mb-3 flex h-[170px] items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-contain transition-all duration-900"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  {/* Rating */}
                  <Stars value={rating} />

                  {/* Title */}
                  <a href="product-details" className="mt-2 line-clamp-2 text-sm font-semibold text-[rgb(var(--color-text))]">
                    {p.title}
                  </a>

                  {/* Button */}
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: p.id,
                        title: p.title,
                        price: p.salePrice ?? p.price,
                        image: p.image,
                        qty: 1,
                        variant: p.colorName ?? "",
                      })
                    }
                    className={[
                      "mt-4 w-full rounded-md",
                      "bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))]",
                      "text-white text-xs font-semibold",
                      "py-3",
                      "transition",
                      "inline-flex items-center justify-center gap-2", "cursor-pointer",
                    ].join(" ")}
                  >
                    <IconBag />
                    Add To Cart
                  </button>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Small UI parts (no external libs) ---------- */

function Stars({ value = 0 }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4 "
          fill={i < full ? "rgb(var(--color-accent))" : "rgba(0,0,0,0.10)"}
          aria-hidden="true"
        >
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

function IconBtn({ children, title }) {
  return (
    <button
      type="button"
      title={title}
      className={[
        "h-9 w-9 rounded-md",
        "bg-white/90 hover:bg-white",
        "border border-[rgb(var(--color-border))]",
        "shadow-sm",
        "grid place-items-center",
        "transition", "cursor-pointer",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

/* ---------- Icons (inline SVG) ---------- */

function IconExpand() {
  return (
    <span>👁️‍🗨️</span>
  );
}
function IconHeart() {
  return (
    <span>🖤</span>
  );
}
function IconRefresh() {
  return (
    <span>📊</span>
  );
}
function IconBag() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 cursor-pointer" fill="none">
      <path
        d="M7 9V7a5 5 0 0 1 10 0v2"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 9h12l-1 12H7L6 9Z"
        stroke="white"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}