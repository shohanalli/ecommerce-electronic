// src/pages/ProductPage.jsx
import React, { useMemo, useState } from "react";
import { productData } from "../../../data/product-details";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function formatUSD(value) {
  return `$${Number(value).toFixed(2)}`;
}

function getStars(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  return { full, half: hasHalf ? 1 : 0, empty: 5 - full - (hasHalf ? 1 : 0) };
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  );
}

export default function ProductPage() {
  const { breadcrumbs, product } = productData;

  const mainImage = useMemo(() => {
    const m = product.images.find((i) => i.isMain);
    return m || product.images[0];
  }, [product.images]);

  const thumbnails = useMemo(
    () => product.images.filter((i) => !i.isMain),
    [product.images]
  );

  const [activeImageSrc, setActiveImageSrc] = useState(mainImage.src);
  const [qty, setQty] = useState(1);
  const stars = getStars(product.rating);
  const [tab, setTab] = useState("description");
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 bg-[rgb(var(--color-background))]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-muted))] mb-8 overflow-x-auto whitespace-nowrap">
        {breadcrumbs.map((b, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <React.Fragment key={`${b.label}-${idx}`}>
              {b.href && !isLast ? (
                <a
                  className="hover:text-[rgb(var(--color-primary))] transition"
                  href={b.href}
                >
                  {b.label}
                </a>
              ) : (
                <span className="text-[rgb(var(--color-text))] font-medium">
                  {b.label}
                </span>
              )}
              {!isLast && (
                <span className="text-xs text-[rgb(var(--color-text-muted))]">
                  ›
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-square bg-white rounded-xl overflow-hidden border border-[rgb(var(--color-border))]">
            <img
              alt={mainImage.alt}
              data-alt={mainImage.dataAlt}
              src={activeImageSrc}
              className="w-full h-full object-contain p-8"
            />
          </div>

          <div className="relative">
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: ".thumb-next",
                prevEl: ".thumb-prev",
              }}
              spaceBetween={12}
              slidesPerView={4}
              breakpoints={{
                0: { slidesPerView: 3, spaceBetween: 10 },
                480: { slidesPerView: 4, spaceBetween: 12 },
              }}
              className="!pb-1"
            >
              {thumbnails.map((t, idx) => {
                const isActive = activeImageSrc === t.src;

                return (
                  <SwiperSlide key={t.id || idx}>
                    <button
                      type="button"
                      onClick={() => setActiveImageSrc(t.src)}
                      className={[
                        "w-full aspect-square rounded-lg overflow-hidden bg-white transition-colors",
                        isActive
                          ? "border-2 border-[rgb(var(--color-primary))]"
                          : "border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]",
                        "focus:outline-none",
                      ].join(" ")}
                      aria-label={`Select image ${idx + 1}`}
                    >
                      <img
                        alt={t.alt}
                        data-alt={t.dataAlt}
                        src={t.src}
                        className="w-full h-full object-contain p-2"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Prev / Next buttons */}
            <button
              type="button"
              className={[
                "thumb-prev absolute left-0 top-1/2 -translate-y-1/2 z-10",
                "h-9 w-9 rounded-full grid place-items-center",
                "bg-white border border-[rgb(var(--color-border))]",
                "shadow-[0_10px_25px_rgba(0,0,0,0.10)]",
                "text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-primary))] transition",
              ].join(" ")}
              aria-label="Previous thumbnails"
            >
              ‹
            </button>

            <button
              type="button"
              className={[
                "thumb-next absolute right-0 top-1/2 -translate-y-1/2 z-10",
                "h-9 w-9 rounded-full grid place-items-center",
                "bg-white border border-[rgb(var(--color-border))]",
                "shadow-[0_10px_25px_rgba(0,0,0,0.10)]",
                "text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-primary))] transition",
              ].join(" ")}
              aria-label="Next thumbnails"
            >
              ›
            </button>

            {/* Premium fade edges (optional, looks nice) */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent rounded-l-xl" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent rounded-r-xl" />
          </div>
        </div>

        {/* Right Column: Product Info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <h2 className="text-3xl font-black text-[rgb(var(--color-text))] leading-tight">
              {product.title}
            </h2>

            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1 text-[rgb(var(--color-accent))]">
                {Array.from({ length: stars.full }).map((_, i) => (
                  <span key={`full-${i}`} className="text-lg leading-none">★</span>
                ))}
                {stars.half ? <span className="text-lg leading-none">☆</span> : null}
                {Array.from({ length: stars.empty }).map((_, i) => (
                  <span key={`empty-${i}`} className="text-lg leading-none opacity-30">★</span>
                ))}
                <span className="ml-1 font-bold text-[rgb(var(--color-text))]">
                  {product.rating}
                </span>
              </div>

              <span className="text-[rgb(var(--color-text-muted))]">|</span>
              <span className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
                {product.ratingsCount} Ratings
              </span>
              <span className="text-[rgb(var(--color-text-muted))]">|</span>
              <span className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
                {product.reviewsCount} Reviews
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-black text-[rgb(var(--color-primary))]">
              {formatUSD(product.price)}
            </span>

            <span className="text-xl text-[rgb(var(--color-text-muted))] line-through font-medium">
              {formatUSD(product.compareAtPrice)}
            </span>

            <span className="bg-[rgb(var(--color-primary))]/10 text-[rgb(var(--color-primary))] text-xs font-bold px-2 py-1 rounded">
              {product.saveLabel}
            </span>
          </div>

          <div className="p-4 bg-[rgb(var(--color-primary))]/5 rounded-xl border border-[rgb(var(--color-primary))]/20">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-bold text-[rgb(var(--color-text))] italic">
                {product.stockLeftText}
              </p>
              <span className="text-xs font-black text-[rgb(var(--color-primary))] uppercase">
                {product.stockBadge}
              </span>
            </div>
            <div className="w-full bg-[rgb(var(--color-border))] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[rgb(var(--color-primary))] h-full rounded-full"
                style={{ width: `${product.stockProgressPercent}%` }}
              />
            </div>
          </div>

          {/* Product Options */}


          {/* Quantity & Actions */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex items-center bg-[rgb(var(--color-background-soft))] rounded-lg p-1 border border-[rgb(var(--color-border))]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                >
                  <span className="text-sm">−</span>
                </button>

                <span className="w-12 text-center font-bold text-[rgb(var(--color-text))]">
                  {qty}
                </span>

                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                >
                  <span className="text-sm">+</span>
                </button>
              </div>

              <a
                href="/cart"
                type="button"
                className="flex-1 block text-center py-3 px-6 border-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))] font-bold rounded-lg hover:bg-[rgb(var(--color-primary))]/5 transition-colors uppercase text-sm tracking-widest"
              >
                Add to Cart
              </a>
            </div>

            <a
            href="/checkout"
              type="button"
              className="w-full block text-center py-4 px-6 bg-[rgb(var(--color-primary))] text-white font-black rounded-lg hover:bg-[rgb(var(--color-primary-dark))] transition-shadow shadow-lg shadow-[rgb(var(--color-primary))]/20 uppercase tracking-widest"
            >
              Buy Now
            </a>
          </div>

          {/* Secondary Info */}
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-[rgb(var(--color-text-muted))] uppercase tracking-tight py-4">
            <div className="flex flex-col gap-1">
              <span className="opacity-70">SKU</span>
              <span className="text-[rgb(var(--color-text))]">{product.sku}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="opacity-70">Weight</span>
              <span className="text-[rgb(var(--color-text))]">{product.weight}</span>
            </div>
          </div>

          {/* Delivery & Trust */}
          <div className="space-y-4 p-4 rounded-xl border border-[rgb(var(--color-border))] bg-white/50">
            <div className="flex items-center gap-3">
              <span className="text-[rgb(var(--color-primary))] text-xl">🚚</span>
              <div>
                <p className="text-sm font-bold text-[rgb(var(--color-text))]">
                  {product.deliveryTitle}
                </p>
                <p className="text-xs text-[rgb(var(--color-text-muted))]">
                  {product.deliverySubtitle}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgb(var(--color-border))]">
              <p className="text-[10px] font-black uppercase text-[rgb(var(--color-text-muted))] mb-3 text-center">
                Guaranteed safe checkout
              </p>
              <div className="flex justify-center gap-4 flex-wrap opacity-60 text-[rgb(var(--color-text-muted))]">
                <span className="text-3xl">💳</span>
                <span className="text-3xl">👛</span>
                <span className="text-3xl">📶</span>
                <span className="text-3xl">🪙</span>
              </div>
            </div>
          </div>

          {/* Sharing */}
          <div className="flex items-center justify-center gap-6 pt-2">
            <span className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase tracking-widest">
              Share this:
            </span>

            <div className="flex gap-4">
              {product.socialLinks.map((s) => (
                <a
                  key={s.id}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[rgb(var(--color-background-soft))] text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-primary))] hover:text-white transition-all"
                  href={s.href}
                  aria-label={s.type}
                >
                  {s.type === "facebook" ? (
                    <FacebookIcon />
                  ) : s.type === "twitter" ? (
                    <TwitterIcon />
                  ) : (
                    <span className="text-sm">↗</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs (Simplified) */}
      {/* ✅ Product Details Tabs */}
      <div className="mt-16">
        <div className="flex border-b border-[rgb(var(--color-border))] mb-8 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab("description")}
            className={[
              "px-8 py-4 text-sm whitespace-nowrap transition-colors",
              tab === "description"
                ? "font-bold border-b-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]"
                : "font-medium text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))]",
            ].join(" ")}
          >
            Description
          </button>

          <button
            type="button"
            onClick={() => setTab("specs")}
            className={[
              "px-8 py-4 text-sm whitespace-nowrap transition-colors",
              tab === "specs"
                ? "font-bold border-b-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]"
                : "font-medium text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))]",
            ].join(" ")}
          >
            Specifications
          </button>

          <button
            type="button"
            onClick={() => setTab("reviews")}
            className={[
              "px-8 py-4 text-sm whitespace-nowrap transition-colors",
              tab === "reviews"
                ? "font-bold border-b-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]"
                : "font-medium text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))]",
            ].join(" ")}
          >
            Reviews ({product.reviewsCount})
          </button>
        </div>

        {/* ✅ Content Switch */}
        {tab === "description" && (
          <div className="max-w-3xl space-y-4 text-[rgb(var(--color-text-muted))] leading-relaxed">
            <p>{product.description.paragraph}</p>
            <ul className="list-disc pl-5 space-y-2">
              {product.description.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        {tab === "specs" && (
          <div className="max-w-3xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(product.specifications ?? []).map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[rgb(var(--color-border))] bg-white p-4"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[rgb(var(--color-text-muted))]">
                    {s.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[rgb(var(--color-text))]">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="max-w-3xl space-y-4">
            {(product.reviews ?? []).length ? (
              product.reviews.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-[rgb(var(--color-border))] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[rgb(var(--color-text))]">
                        {r.name}
                      </div>
                      <div className="text-xs text-[rgb(var(--color-text-muted))]">
                        {r.date}
                      </div>
                    </div>
                    <div className="text-xs font-bold text-[rgb(var(--color-accent))]">
                      {r.rating} ★
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
                    {r.text}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-[rgb(var(--color-border))] bg-white p-6 text-sm text-[rgb(var(--color-text-muted))]">
                No reviews yet.
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}