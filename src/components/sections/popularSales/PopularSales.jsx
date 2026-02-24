// src/components/PopularSalesSection.jsx
import React, { useEffect, useMemo, useState } from "react";
import popularSalesData from "../../../data/popularSales";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useCart } from "../../common/cartContext/CartContext";
import { useQuickView } from "../quickViewModal/QuickViewContext";

function StarRow({ value = 5 }) {
  const stars = Array.from({ length: 5 }).map((_, i) => i < value);
  return (
    <div className="flex items-center gap-1">
      {stars.map((on, i) => (
        <span
          key={i}
          className={
            on ? "text-[rgb(var(--color-accent))]" : "text-[rgb(var(--color-border))]"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

function IconButton({ children, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="w-9 h-9 rounded-lg bg-white shadow-sm border border-[rgb(var(--color-border))] grid place-items-center
                 text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-primary))] transition cursor-pointer"
    >
      {children}
    </button>
  );
}

function ProductCard({ p, isTouch, isOpen, onToggle }) {
  const { openQuickView } = useQuickView();
  const { addItem } = useCart();
  return (
    <div
      className="group relative bg-white border border-[rgb(var(--color-border))] rounded-2xl overflow-hidden
                 shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
      onClick={(e) => {
        if (isTouch) {
          e.stopPropagation();   // ✅ prevent window close
          onToggle?.();
        }
      }}
    >
      {/* Badge */}
      {p.badge ? (
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-[rgb(var(--color-accent))] text-white">
            {p.badge}
          </span>
        </div>
      ) : null}

      {/* Top row */}
      {(p.topLabel || p.topValue !== "" || p.topValue !== undefined) && (
        <div className="px-5 pt-5 flex items-center justify-between text-xs">
          <span className="text-[rgb(var(--color-text-muted))]">{p.topLabel || ""}</span>
          <span className="font-semibold text-[rgb(var(--color-text))]">
            {p.topValue !== "" && p.topValue !== undefined ? p.topValue : ""}
          </span>
        </div>
      )}

      {/* Image */}
      <a className="px-5 pt-4 cursor-pointer" href="product-details">
        <div className="bg-[rgb(var(--color-background-soft))] rounded-xl h-44 grid place-items-center overflow-hidden">
          <img
            src={p.image}
            alt={p.title}
            className="h-full w-full object-contain p-3"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>
      </a>

      {/* Content */}
      <div className="px-5 py-5">
        <StarRow value={p.rating || 5} />

        <a href="product-details" className="mt-3 text-sm font-semibold text-[rgb(var(--color-text))] leading-snug line-clamp-2">
          {p.title}
        </a>

        <a href="product-details" className="mt-3 flex items-center gap-2">
          {typeof p.oldPrice === "number" && (
            <span className="text-sm text-[rgb(var(--color-text-muted))] line-through">
              ${p.oldPrice.toFixed(2)}
            </span>
          )}
          <span className="text-sm font-bold text-[rgb(var(--color-danger))]">
            ${Number(p.price).toFixed(2)}
          </span>
        </a>
      </div>

      {/* Overlay (hover / tap) - height/width unchanged */}
      <div
        className={[
          "absolute inset-0 pointer-events-none",
          "bg-white/70 backdrop-blur-[2px]",
          "opacity-0 transition-opacity duration-200",

        ].join(" ")}
      />

      {/* Right icons */}
      <div
        className={[
          "absolute right-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-3",
          "opacity-0 translate-x-2 transition-all duration-200",
          "group-hover:opacity-100 group-hover:translate-x-0",
          isOpen ? "opacity-100 translate-x-0" : "",
        ].join(" ")}
        // mobile: allow clicks when open
        style={{ pointerEvents: isTouch ? (isOpen ? "auto" : "none") : "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openQuickView(p);
          }}
        >
          <IconButton label="Quick view">
            {/* expand */}
            <span>👁️‍🗨️</span>
          </IconButton>
        </button>


        <IconButton label="Wishlist">
          {/* heart */}
          <span>🖤 </span>
        </IconButton>

        <IconButton label="compare">
          {/* refresh */}
          <span>📊</span>
        </IconButton>
      </div>

      {/* Bottom button */}
      <div
        className={[
          "absolute left-0 right-0 bottom-4 z-10 px-5",
          "opacity-0 translate-y-2 transition-all duration-200",
          "group-hover:opacity-100 group-hover:translate-y-0",
          isOpen ? "opacity-100 translate-y-0" : "",
        ].join(" ")}
        style={{ pointerEvents: isTouch ? (isOpen ? "auto" : "none") : "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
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
          className="w-full h-11 rounded-xl font-semibold text-sm
                     bg-[rgb(var(--color-accent))] text-white
                     hover:bg-[rgb(var(--color-primary))] transition cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function PopularSalesSection() {
  const data = popularSalesData;
  const [isTouch, setIsTouch] = useState(false);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const mql = window.matchMedia("(hover: none)");
    const update = () => setIsTouch(!!mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, []);

  // close overlay on outside click (mobile)
  useEffect(() => {
    if (!isTouch) return;
    const close = () => setOpenId(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [isTouch]);

  const products = useMemo(() => data.products || [], [data.products]);

  return (
    <section className="w-full bg-[rgb(var(--color-background))]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[rgb(var(--color-text))]">
            {data.sectionTitle}
          </h2>

          <a
            href={data.viewMoreHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgb(var(--color-text))]
                       hover:text-[rgb(var(--color-primary))] transition"
          >
            View More
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Content */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5">
          {/* Category card: mobile hidden */}
          <div className="hidden md:block">
            <div className="relative h-full rounded-2xl overflow-hidden border border-[rgb(var(--color-border))]
                            bg-[rgb(var(--color-primary-light))] shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              {/* vertical text */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 select-none pointer-events-none">
                <div className="text-[42px] font-extrabold tracking-widest text-white/35 rotate-90">
                  {data.categoryCard?.verticalText || ""}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-[rgb(var(--color-text))]">
                  {data.categoryCard?.title}
                </h3>

                <ul className="mt-3 space-y-2 text-sm text-[rgb(var(--color-text-muted))]">
                  {(data.categoryCard?.links || []).map((t, i) => (
                    <li key={i} className="hover:text-[rgb(var(--color-primary))] transition">
                      {t}
                    </li>
                  ))}
                </ul>

                <a
                  href={data.categoryCard?.ctaHref || "#"}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold
                             text-[rgb(var(--color-text))] hover:text-[rgb(var(--color-primary))] transition"
                >
                  {data.categoryCard?.ctaText || "Shop Now"} <span aria-hidden>›</span>
                </a>

                <div className="mt-5 bg-white/60 rounded-xl p-3">
                  <img
                    src={data.categoryCard?.image}
                    alt={data.categoryCard?.title}
                    className="w-full h-36 object-contain"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Swiper: product cards */}
          <div className="min-w-0">
            <div className="relative">
              {/* navigation buttons */}
              <button
                className="popularSalesPrev grid place-items-center absolute -left-3 top-1/2 -translate-y-1/2 z-20
                           w-10 h-10 rounded-full bg-white border border-[rgb(var(--color-border))]
                           shadow-sm hover:text-[rgb(var(--color-primary))] transition cursor-pointer"
                aria-label="Previous"
                type="button"
              >
                ‹
              </button>
              <button
                className="popularSalesNext grid place-items-center absolute -right-3 top-1/2 -translate-y-1/2 z-20
                           w-10 h-10 rounded-full bg-white border border-[rgb(var(--color-border))]
                           shadow-sm hover:text-[rgb(var(--color-primary))] transition cursor-pointer"
                aria-label="Next"
                type="button"
              >
                ›
              </button>

              <Swiper
                modules={[Autoplay, Navigation]}
                navigation={{
                  prevEl: ".popularSalesPrev",
                  nextEl: ".popularSalesNext",
                }}
                onBeforeInit={(swiper) => {
                  // ✅ ensure navigation elements exist before init
                  swiper.params.navigation.prevEl = ".popularSalesPrev";
                  swiper.params.navigation.nextEl = ".popularSalesNext";
                }}
                loop={true}                       // ✅ infinity loop
                speed={600}
                watchSlidesProgress
                autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                spaceBetween={18}
                slidesPerView={1}
                breakpoints={{
                  640: { slidesPerView: 2 },      // ✅ sm = 2
                  1024: { slidesPerView: 4 },     // ✅ desktop = 4
                }}
              >
                {products.map((p) => (
                  <SwiperSlide key={p.id}>
                    <div className="pb-2">
                      <ProductCard
                        p={p}
                        isTouch={isTouch}
                        isOpen={openId === p.id}
                        onToggle={() => {
                          setOpenId((prev) => (prev === p.id ? null : p.id));
                        }}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}