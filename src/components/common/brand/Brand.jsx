import React, { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function BrandPartners({ brands }) {
  const items = useMemo(() => brands ?? [], [brands]);

  return (
    <section className="w-full bg-gradient-to-b from-[rgb(var(--color-background))] to-[rgb(var(--color-primary-light))]/30">
      <div className="mx-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        {/* Premium Glass Container */}
        <div className="relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.08)]">

          {/* soft ambient glow */}
          <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[rgb(var(--color-primary-light))] blur-3xl opacity-60" />
          <div className="pointer-events-none absolute -right-32 -bottom-32 h-72 w-72 rounded-full bg-[rgb(var(--color-secondary))]/20 blur-3xl opacity-60" />

          <div className="relative px-6 py-8">

            <Swiper
              modules={[Autoplay]}
              loop={true}
              speed={5200}
              slidesPerView={2}
              spaceBetween={24}
              allowTouchMove={false}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                480: { slidesPerView: 3 },
                640: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
              }}
            >
              {items.map((b, idx) => (
                <SwiperSlide key={b.id ?? idx}>
                  <a
                    href={b.href ?? "#"}
                    className="group flex items-center justify-center h-20 rounded-2xl transition-all duration-500"
                  >
                    <div className="flex items-center justify-center w-full h-full rounded-2xl bg-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.05)] group-hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition-all duration-300">
                      <img
                        src={b.logo}
                        alt={b.name ?? "Brand"}
                        className="h-8 w-auto object-contain opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-105"
                      />
                    </div>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Soft edge fade */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[rgb(var(--color-background))] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[rgb(var(--color-background))] to-transparent" />

          </div>
        </div>
      </div>
    </section>
  );
}