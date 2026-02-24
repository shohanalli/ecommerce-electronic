// src/components/FeaturesPremium.jsx
import React from "react";

const FeatureItem = ({ icon, title, description }) => {
  return (
    <div className="group flex items-center gap-5 p-6 md:p-8 transition-all duration-300 hover:bg-white/60">
      {/* Icon */}
      <div className="flex-shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-[rgb(var(--color-primary-light))]/60 
                        border border-[rgb(var(--color-border))] 
                        flex items-center justify-center 
                        text-[rgb(var(--color-accent))] 
                        group-hover:bg-[rgb(var(--color-primary))] 
                        group-hover:text-white 
                        transition-all duration-300 shadow-sm">
          {icon}
        </div>
      </div>

      {/* Text */}
      <div>
        <h3 className="text-[rgb(var(--color-text))] font-bold text-base md:text-lg leading-tight">
          {title}
        </h3>
        <p className="text-[rgb(var(--color-text-muted))] text-sm mt-1">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Features() {
  return (
    <section className="py-8 md:py-15  bg-[rgb(var(--color-background-soft))]">
      <div className=" max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
        <div
          className="relative bg-white/80 backdrop-blur-xl 
                     border border-[rgb(var(--color-border))] 
                     shadow-[0_20px_60px_rgba(0,0,0,0.06)] 
                     rounded-sm overflow-hidden"
        >
          {/* Premium background glow */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[rgb(var(--color-accent))]/10 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[rgb(var(--color-primary))]/10 blur-3xl rounded-full"></div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[rgb(var(--color-border))]">
            
            <FeatureItem
              title="Free Shipping"
              description="When ordering over $100"
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
              }
            />

            <FeatureItem
              title="Free Return"
              description="Get Return within 30 days"
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              }
            />

            <FeatureItem
              title="Secure Payment"
              description="100% Secure Online Payment"
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            <FeatureItem
              title="Best Quality"
              description="Original Product Guaranteed"
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              }
            />

          </div>
        </div>
      </div>
    </section>
  );
}