"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export default function Hero() {
  const slides = useMemo(
    () => [
      {
        badge: "NEW RELEASED",
        titleTop: "Apple Wireless",
        titleMain: "Samsung",
        titleSub: "S10+",
        cta: "Shop Now",
        href: "#",
        // ✅ Premium soft bg (instead of hard color blocks)
        bg: "from-[#fdebea] via-[#fff7f7] to-white",
        image: "/image/offerbanner1.png",
      },
      {
        badge: "HOT DEAL",
        titleTop: "Smart Device",
        titleMain: "iPhone",
        titleSub: "15 Pro",
        cta: "Shop Now",
        href: "#",
        bg: "from-[#eef7ff] via-[#f7fbff] to-white",
        image: "/image/offerbanner2.png",
      },
    ],
    []
  );

  const sideCards = useMemo(
    () => [
      {
        tag: "GAMING",
        title: "Apple\nSmart Watch",
        cta: "Shop Now",
        href: "#",
        bg: "from-[#dff1ff] via-[#f2fbff] to-white",
        image: "/image/hero3.png",
      },
      {
        tag: "GAMING",
        title: "Xbox\n5th Version",
        cta: "Shop Now",
        href: "#",
        bg: "from-[#f4f4f5] via-[#fafafa] to-white",
        image: "/image/hero4.png",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const hoverPauseRef = useRef(false);
  const total = slides.length;

  const next = () => setActive((p) => (p + 1) % total);
  const prev = () => setActive((p) => (p - 1 + total) % total);
  const go = (i) => setActive(i);

  useEffect(() => {
    const t = setInterval(() => {
      if (!hoverPauseRef.current) next();
    }, 3000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return (
    <section className="w-full mt-5 md:mt-10">
      <div className="grid gap-4 lg:gap-5 md:grid-cols-3 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ✅ LEFT SLIDER */}
        <div
          className="md:col-span-2 relative overflow-hidden rounded-3xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] shadow-sm"
          onMouseEnter={() => (hoverPauseRef.current = true)}
          onMouseLeave={() => (hoverPauseRef.current = false)}
        >
          {/* Slides Track */}
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {slides.map((s, idx) => (
              <a
                key={idx}
                href={s.href}
                className={[
                  "min-w-full relative overflow-hidden",
                  "bg-gradient-to-br",
                  s.bg,
                ].join(" ")}
              >
                {/* subtle pattern/glow */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/60 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-[rgba(var(--color-primary),0.12)] blur-2xl" />

                <div className="relative p-5 sm:p-7 md:p-10 lg:p-12">
                  <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 md:gap-10 min-h-[240px] sm:min-h-[280px] md:min-h-[330px]">
                    {/* Text */}
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/75 border border-white/60 text-[10px] font-extrabold tracking-[0.18em] text-[rgb(var(--color-text-muted))]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-accent))]" />
                        {s.badge}
                      </div>

                      <p className="mt-4 text-sm sm:text-base font-semibold text-[rgb(var(--color-text-muted))]">
                        {s.titleTop}
                      </p>

                      <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] text-[rgb(var(--color-text))]">
                        {s.titleMain}
                      </h2>

                      <p className="mt-1 text-2xl sm:text-3xl md:text-4xl font-light text-[rgba(var(--color-text),0.82)]">
                        {s.titleSub}
                      </p>

                      <div className="mt-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgb(var(--color-primary))] text-white text-sm font-bold shadow-sm hover:opacity-95 transition">
                          {s.cta}
                          <span aria-hidden className="translate-y-[1px]">
                            →
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Image */}
                    <div className="relative flex justify-center sm:justify-end">
                      <div className="relative w-full max-w-[320px] md:max-w-[380px]">
                        <img
                          src={s.image}
                          alt={s.titleMain}
                          className="w-full h-[180px] sm:h-[220px] md:h-[260px] lg:h-[290px] object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.12)]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* ✅ Prev/Next (premium) */}
          <button
            type="button"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 backdrop-blur border border-white/60 text-[rgb(var(--color-text))] hidden md:flex items-center justify-center shadow-sm hover:bg-white transition"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 backdrop-blur border border-white/60 text-[rgb(var(--color-text))] hidden md:flex items-center justify-center shadow-sm hover:bg-white transition"
            aria-label="Next slide"
          >
            ›
          </button>

          {/* ✅ Dots (premium) */}
          <div className="absolute left-6 bottom-5 flex items-center gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                className={[
                  "h-2.5 rounded-full transition-all",
                  i === active
                    ? "w-8 bg-[rgb(var(--color-primary))]"
                    : "w-2.5 bg-black/20 hover:bg-black/30",
                ].join(" ")}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ✅ RIGHT SIDE CARDS */}
        <div className="grid gap-4 lg:gap-5">
          {sideCards.map((c, idx) => (
            <a
              key={idx}
              href={c.href}
              className={[
                "relative overflow-hidden rounded-3xl",
                "border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))]",
                "shadow-sm hover:shadow-md transition",
                "p-5 sm:p-6",
                "bg-gradient-to-br",
                c.bg,
                "min-h-[150px] sm:min-h-[165px]",
                "flex items-center justify-between",
              ].join(" ")}
            >
              <div className="pointer-events-none absolute -top-20 -right-24 h-52 w-52 rounded-full bg-white/60 blur-2xl" />

              <div className="relative pr-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/75 border border-white/60 text-[10px] font-extrabold tracking-[0.18em] text-[rgb(var(--color-text-muted))]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-accent))]" />
                  {c.tag}
                </span>

                <p className="mt-3 whitespace-pre-line text-lg sm:text-xl leading-snug text-[rgb(var(--color-text))] font-bold">
                  {c.title}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[rgb(var(--color-primary))]">
                  <span>{c.cta}</span>
                  <span aria-hidden className="translate-y-[1px]">
                    →
                  </span>
                </div>
              </div>

              <div className="relative w-[110px] sm:w-[130px]">
                <img
                  src={c.image}
                  alt={c.title.replace("\n", " ")}
                  className="w-full h-[95px] sm:h-[110px] object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.10)]"
                  loading="lazy"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}