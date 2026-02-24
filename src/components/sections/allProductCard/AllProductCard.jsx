import React, { useMemo, useState } from "react";
import { useCart } from "../../common/cartContext/CartContext";
import { useQuickView } from "../quickViewModal/QuickViewContext";

export default function AllProductCard({ data }) {
  const [activeId, setActiveId] = useState(null);

  const sectionTitle = data?.sectionTitle ?? "All Product";
  const allProducts = data?.products ?? [];
  const { openQuickView } = useQuickView();
  // ✅ Pagination
  const PAGE_SIZE = 16;
  const [page, setPage] = useState(1);
const {addItem} = useCart();
  const totalPages = Math.max(1, Math.ceil(allProducts.length / PAGE_SIZE));

  const products = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return allProducts.slice(start, start + PAGE_SIZE);
  }, [allProducts, page]);

  const goTo = (p) => {
    const next = Math.min(Math.max(1, p), totalPages);
    setPage(next);
    // page change হলে top এ আনার জন্য (optional)
    window?.scrollTo?.({ top: 0, behavior: "smooth" });
  };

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
    if (isTouch()) setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[rgb(var(--color-background))]">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[rgb(var(--color-text))]">
            {sectionTitle}
          </h2>

          <div className="text-xs text-[rgb(var(--color-text-muted))]">
            Page {page} of {totalPages}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => {
            const id = p.id ?? p.title;
            const expanded = activeId === id;

            const rating = Math.max(0, Math.min(5, Number(p.rating ?? 3)));
            const price = formatMoney(p.price ?? 27.27);
            const sale = formatMoney(p.salePrice ?? 18.73);
            const available = p.available ?? 20;
            const badge = p.badge;

            return (
              <article
                key={id}
                onClick={() => onCardToggle(id)}
                className={[
                  "group relative overflow-hidden rounded-xl",
                  "border border-[rgb(var(--color-border))] bg-white",
                  "shadow-[0_6px_18px_rgba(0,0,0,0.06)]",
                  "transition",
                  "h-[320px] lg:h-[350px]",
                  "cursor-pointer",
                ].join(" ")}
              >
                {/* Compact */}
                <div
                  className={[
                    "absolute inset-0 p-4 transition-all duration-300",
                    expanded ? "opacity-0 pointer-events-none" : "opacity-100",
                    "group-hover:opacity-0 group-hover:pointer-events-none",
                  ].join(" ")}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-medium text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))] px-2 py-1 rounded-md">
                      Products Available
                    </span>
                    <span className="text-xs font-semibold text-[rgb(var(--color-text))]">
                      {available}
                    </span>
                  </div>

                  <a href="product-details" className="mb-3 flex h-[160px] items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  <Stars value={rating} />

                  <a href="product-details" className="mt-2 line-clamp-2 text-sm font-semibold text-[rgb(var(--color-text))]">
                    {p.title}
                  </a>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm font-semibold text-[rgb(var(--color-text))]">
                      {price}
                    </span>
                    <span className="text-sm font-semibold text-[rgb(var(--color-danger))]">
                      {sale}
                    </span>
                  </div>
                </div>

                {/* Expanded */}
                <div
                  className={[
                    "absolute inset-0 p-4 transition-all duration-300",
                    expanded ? "opacity-100" : "opacity-0 pointer-events-none",
                    "group-hover:opacity-100 group-hover:pointer-events-auto",
                  ].join(" ")}
                >
                  {!!badge && (
                    <div className="absolute left-4 top-4 z-10">
                      <span className="rounded-full bg-[rgb(var(--color-success))] px-2 py-1 text-[10px] font-bold text-white">
                        {badge}
                      </span>
                    </div>
                  )}

                  <div className="absolute right-4 top-16 z-10 flex flex-col gap-2">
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
                    <IconBtn title="compare">
                      <IconRefresh />
                    </IconBtn>
                  </div>

                  <a href="product-details" className="mb-3 flex h-[170px] items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-contain transition-all duration-900"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  <Stars value={rating} />

                  <a href="product-details" className="mt-2 line-clamp-2 text-sm font-semibold text-[rgb(var(--color-text))]">
                    {p.title}
                  </a>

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
                      "py-3 transition",
                      "inline-flex items-center justify-center gap-2",
                      "cursor-pointer"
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

        {/* ✅ Pagination UI */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPrev={() => goTo(page - 1)}
              onNext={() => goTo(page + 1)}
              onPage={goTo}
            />
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Pagination Component (Design) ---------- */
function Pagination({ page, totalPages, onPrev, onNext, onPage }) {
  // show around current page
  const pages = useMemo(() => {
    const arr = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) arr.push(i);
    return arr;
  }, [page, totalPages]);

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onPrev}
        disabled={page <= 1}
        className="h-10 px-3 rounded-md border border-[rgb(var(--color-border))] bg-white text-sm font-medium text-[rgb(var(--color-text))] disabled:opacity-40 hover:bg-[rgb(var(--color-background-soft))] transition"
      >
        Prev
      </button>

      {/* first + dots (desktop) */}
      {page > 3 && (
        <div className="hidden sm:flex items-center gap-2">
          <PageBtn num={1} active={page === 1} onClick={() => onPage(1)} />
          <span className="px-1 text-[rgb(var(--color-text-muted))]">…</span>
        </div>
      )}

      {/* main pages */}
      {pages.map((p) => (
        <PageBtn key={p} num={p} active={p === page} onClick={() => onPage(p)} />
      ))}

      {/* last + dots (desktop) */}
      {page < totalPages - 2 && (
        <div className="hidden sm:flex items-center gap-2">
          <span className="px-1 text-[rgb(var(--color-text-muted))]">…</span>
          <PageBtn
            num={totalPages}
            active={page === totalPages}
            onClick={() => onPage(totalPages)}
          />
        </div>
      )}

      <button
        type="button"
        onClick={onNext}
        disabled={page >= totalPages}
        className="h-10 px-3 rounded-md border border-[rgb(var(--color-border))] bg-white text-sm font-medium text-[rgb(var(--color-text))] disabled:opacity-40 hover:bg-[rgb(var(--color-background-soft))] transition"
      >
        Next
      </button>
    </div>
  );
}

function PageBtn({ num, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-10 w-10 rounded-md border text-sm font-semibold transition",
        active
          ? "border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary-dark))]"
          : "border-[rgb(var(--color-border))] bg-white text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))]",
      ].join(" ")}
    >
      {num}
    </button>
  );
}

/* ---------- Small UI parts ---------- */
function Stars({ value = 0 }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4"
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
      className="h-9 w-9 rounded-md bg-white/90 hover:bg-white border border-[rgb(var(--color-border))] shadow-sm grid place-items-center transition"
    >
      {children}
    </button>
  );
}

function IconExpand() {
  return (
    <span className="cursor-pointer">👁️‍🗨️</span>
  );
}
function IconHeart() {
  return (
<span className="cursor-pointer">🖤</span>
  );
}
function IconRefresh() {
  return (
<span className="cursor-pointer">📊</span>
  );
}
function IconBag() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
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