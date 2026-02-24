// src/components/PromotionalBanners.jsx
import React from "react";

export default function PromotionalBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1 md:py-15">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        {/* Banner 1 */}
        <article className="relative overflow-hidden rounded-2xl bg-[rgb(253,226,226)] 
                            min-h-[240px] sm:min-h-[260px] md:min-h-[300px]
                            flex items-center p-6 sm:p-8 lg:p-12 group">

          {/* Text */}
          <div className="z-10 w-full md:w-3/5 space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase opacity-80">
              Headset
            </p>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                           font-extrabold leading-tight">
              Best wireless <br /> Headphones
            </h2>

            <div className="pt-3 sm:pt-4">
              <a
                href="#"
                className="inline-flex items-center justify-center 
                           px-6 sm:px-8 py-2.5 sm:py-3 
                           bg-[rgb(45,111,109)] text-white 
                           font-semibold rounded-md
                           hover:bg-[rgb(36,91,89)]
                           shadow-lg hover:shadow-xl 
                           transition-all duration-300 
                           hover:-translate-y-0.5"
              >
                Shop Now
                <svg
                  className="h-4 w-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="absolute right-0 bottom-0 w-1/2 md:w-1/2 
                          h-full flex items-end md:items-center 
                          justify-end pr-3 sm:pr-6 md:pr-8 pointer-events-none">

            <img
              src="/image/offerbanner1.png"
              alt="Headphones"
              className="object-contain 
                         max-h-[90%] sm:max-h-[95%] md:max-h-[85%]
                         drop-shadow-2xl 
                         transition-transform duration-500
                         group-hover:scale-105 group-hover:translate-x-2"
            />
          </div>
        </article>

        {/* Banner 2 */}
        <article className="relative overflow-hidden rounded-2xl bg-[rgb(209,229,240)] 
                            min-h-[240px] sm:min-h-[260px] md:min-h-[300px]
                            flex items-center p-6 sm:p-8 lg:p-12 group">

          {/* Text */}
          <div className="z-10 w-full md:w-3/5 space-y-3 sm:space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase opacity-80">
              Smart Watch
            </p>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 
                           font-extrabold leading-tight">
              Smart Watch <br /> Series 7
            </h2>

            <div className="pt-3 sm:pt-4">
              <a
                href="#"
                className="inline-flex items-center justify-center 
                           px-6 sm:px-8 py-2.5 sm:py-3 
                           bg-[rgb(199,161,74)] text-white 
                           font-semibold rounded-md
                           hover:bg-[rgb(179,141,54)]
                           shadow-lg hover:shadow-xl 
                           transition-all duration-300 
                           hover:-translate-y-0.5"
              >
                Shop Now
                <svg
                  className="h-4 w-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="absolute right-0 bottom-0 w-1/2 md:w-1/2 
                          h-full flex items-end md:items-center 
                          justify-end pr-3 sm:pr-6 md:pr-8 pointer-events-none">

            <img
              src="/image/offerbanner2.png"
              alt="Smart Watch"
              className="object-contain 
                         max-h-[90%] sm:max-h-[95%] md:max-h-[85%]
                         drop-shadow-2xl 
                         transition-transform duration-500
                         group-hover:scale-105 group-hover:translate-x-2"
            />
          </div>
        </article>

      </div>
    </section>
  );
}