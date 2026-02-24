// src/components/common/QuickViewModal.jsx
import React, { useEffect, useMemo, useState } from "react";


export default function QuickViewModal({
  open,
  onClose,
  product,
  onAddToCart,
}) {
  const images = useMemo(() => product?.images ?? [], [product]);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  // reset when open/product changes
  useEffect(() => {
    if (!open) return;
    setActive(0);
    setQty(1);
  }, [open, product?.id]);

  // ESC close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active, images.length]);

  if (!open || !product) return null;

  const hasCompare = Number(product.compareAtPrice) > Number(product.price);

  const formatMoney = (n) => {
    const v = Number(n ?? 0);
    return `$${v.toFixed(2)}`;
  };

  const prev = () => {
    if (!images.length) return;
    setActive((i) => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    if (!images.length) return;
    setActive((i) => (i + 1) % images.length);
  };

  const rating = Math.max(0, Math.min(5, Number(product.rating ?? 4.5)));
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;

  return (
    <div className="fixed inset-0 z-[999]">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />

      {/* Modal */}
      <div className="relative mx-auto h-full w-full max-w-6xl px-2 py-3 sm:px-6 sm:py-10 sm:px-6 sm:py-10">
        <div
          role="dialog"
          aria-modal="true"
          className={[
            "relative max-h-[95svh] overflow-hidden",
            "rounded-2xl bg-white",
            "shadow-[0_25px_60px_rgba(0,0,0,0.25)]",
            "border border-[rgb(var(--color-border))]",
          ].join(" ")}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={[
              "absolute right-3 top-3 z-20",
              "h-9 w-9 rounded-md",
              "bg-[rgb(var(--color-background-soft))]",
              "border border-[rgb(var(--color-border))]",
              "grid place-items-center",
              "hover:bg-white transition",
            ].join(" ")}
          >
            <XIcon />
          </button>

          <div className="grid h-full grid-cols-1 md:grid-cols-12">
            {/* LEFT: Gallery */}
            <div className="md:col-span-6 lg:col-span-7 bg-[rgb(var(--color-background-soft))]">
              <div className="relative h-[220px] sm:h-[360px] lg:h-[520px]">
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  {images[active] ? (
                    <img
                      src={images[active]}
                      alt={product.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="text-sm text-[rgb(var(--color-text-muted))]">
                      No image
                    </div>
                  )}
                </div>

                {/* Prev */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous image"
                  className={[
                    "absolute left-4 top-1/2 -translate-y-1/2",
                    "h-10 w-10 rounded-full",
                    "bg-white/95",
                    "border border-[rgb(var(--color-border))]",
                    "shadow",
                    "grid place-items-center",
                    "hover:bg-white transition",
                  ].join(" ")}
                >
                  <ChevronLeft />
                </button>

                {/* Next */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next image"
                  className={[
                    "absolute right-4 top-1/2 -translate-y-1/2",
                    "h-10 w-10 rounded-full",
                    "bg-white/95",
                    "border border-[rgb(var(--color-border))]",
                    "shadow",
                    "grid place-items-center",
                    "hover:bg-white transition",
                  ].join(" ")}
                >
                  <ChevronRight />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="border-t border-[rgb(var(--color-border))] bg-white">
                <div className="flex gap-2 overflow-x-auto p-3 sm:p-4">
                  {images.map((src, idx) => {
                    const isActive = idx === active;
                    return (
                      <button
                        key={`${src}-${idx}`}
                        type="button"
                        onClick={() => setActive(idx)}
                        className={[
                          "h-20 w-28 flex-shrink-0",
                          "rounded-xl overflow-hidden",
                          "bg-[rgb(var(--color-background-soft))]",
                          "border transition",
                          isActive
                            ? "border-[rgb(var(--color-primary))] ring-2 ring-[rgb(var(--color-primary-light))]"
                            : "border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]",
                        ].join(" ")}
                        aria-label={`Select thumbnail ${idx + 1}`}
                      >
                        <img
                          src={src}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-contain p-2"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Info */}
            <div className="md:col-span-6 lg:col-span-5">
              <div className="h-full overflow-y-auto p-5 sm:p-7">
                {/* Store label */}
                {product.storeLabel ? (
                  <a
                    href="#"
                    className="text-xs font-semibold text-[rgb(var(--color-accent))] hover:opacity-80"
                  >
                    {product.storeLabel}
                  </a>
                ) : null}

                <h2 className="mt-2 text-xl sm:text-2xl font-black text-[rgb(var(--color-text))] leading-snug">
                  {product.title}
                </h2>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-lg sm:text-xl font-black text-[rgb(var(--color-primary))]">
                    {formatMoney(product.price)}
                  </span>

                  {hasCompare ? (
                    <span className="text-sm text-[rgb(var(--color-text-muted))] line-through">
                      {formatMoney(product.compareAtPrice)}
                    </span>
                  ) : null}
                </div>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2 text-xs text-[rgb(var(--color-text-muted))]">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const filled = i < full || (i === full && half);
                      return (
                        <Star
                          key={i}
                          filled={filled}
                          half={i === full && half}
                        />
                      );
                    })}
                  </div>

                  <span>
                    {product.ratingsCount ?? 3} Ratings •{" "}
                    {product.reviewsCount ?? 0} Reviews
                  </span>
                </div>

                {/* Description */}
                {product.description ? (
                  <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--color-text-muted))]">
                    {product.description}
                  </p>
                ) : null}

                {/* Qty + CTA */}
                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    {/* Qty */}
                    <div
                      className={[
                        "inline-flex items-center",
                        "rounded-md",
                        "border border-[rgb(var(--color-border))]",
                        "bg-white",
                        "overflow-hidden",
                      ].join(" ")}
                    >
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="h-10 w-10 grid place-items-center hover:bg-[rgb(var(--color-background-soft))] transition"
                        aria-label="Decrease quantity"
                      >
                        <span className="text-lg leading-none">−</span>
                      </button>

                      <div className="h-10 w-12 grid place-items-center text-sm font-bold text-[rgb(var(--color-text))]">
                        {qty}
                      </div>

                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(99, q + 1))}
                        className="h-10 w-10 grid place-items-center hover:bg-[rgb(var(--color-background-soft))] transition"
                        aria-label="Increase quantity"
                      >
                        <span className="text-lg leading-none">+</span>
                      </button>
                    </div>

                    {/* Add to bag */}
                    <button
                      type="button"
                      onClick={() => onAddToCart?.({ product, qty })}
                      className={[
                        "flex-1 h-10",
                        "rounded-md",
                        "bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))]",
                        "text-white text-sm font-semibold",
                        "inline-flex items-center justify-center gap-2",
                        "transition",
                      ].join(" ")}
                    >
                      <BagIcon />
                      Add to bag
                    </button>
                  </div>

                  {/* small note line */}
                  <div className="text-xs text-[rgb(var(--color-text-muted))]">
                    Tip: press <span className="font-semibold">Esc</span> to
                    close • use{" "}
                    <span className="font-semibold">←</span>/<span className="font-semibold">→</span>{" "}
                    to change image
                  </div>
                </div>

                {/* bottom divider */}
                <div className="mt-7 border-t border-[rgb(var(--color-border))] pt-5 text-xs text-[rgb(var(--color-text-muted))]">
                  Secure checkout • Fast delivery • Easy returns
                </div>
              </div>
            </div>
          </div>

          {/* subtle premium top line */}
          <div className="pointer-events-none absolute left-8 right-8 top-0 h-[2px] bg-[rgb(var(--color-accent))] opacity-60" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Icons (no libs) ---------------- */

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="rgb(var(--color-text))"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M15 6l-6 6 6 6"
        stroke="rgb(var(--color-text))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M9 6l6 6-6 6"
        stroke="rgb(var(--color-text))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagIcon() {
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

function Star({ filled }) {
  // half is optional visual; keeping simple: filled vs empty using accent
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      aria-hidden="true"
      fill={filled ? "rgb(var(--color-accent))" : "rgba(0,0,0,0.10)"}
    >
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      {/* (Optional) you can implement true half-star, but keeping premium clean */}
    </svg>
  );
}