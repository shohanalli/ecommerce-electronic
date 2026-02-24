// src/components/NewsletterSection.jsx
import React, { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    // your submit logic here
    // alert("Subscribed!");
    setEmail("");
  };

  return (
    <section
      id="newsletter-subscription"
      data-purpose="subscription-section"
      className="relative min-h-[450px] mt-5 flex items-center justify-center p-6 md:p-12 overflow-hidden"
      style={{
        backgroundImage:
          "url(/image/newslater.png)", // premium electronic product photo
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Premium overlays */}
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[rgb(var(--color-accent))]/20 blur-3xl" />
      <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-[rgb(var(--color-primary))]/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 ">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="font-extrabold tracking-[-0.02em] text-3xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
              Get{" "}
              <span className="text-[rgb(var(--color-accent))]">20% Off</span>{" "}
              Discount Coupon
            </h2>

            <p className="text-gray-300 text-xl md:text-2xl font-light">
              by Subscribe our Newsletter
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs text-gray-300/90 bg-white/10 border border-white/15 px-4 py-2 rounded-full backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[rgb(var(--color-secondary))]" />
              Weekly deals • New arrivals • Early access
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-1/2 max-w-xl">
            <form
              onSubmit={onSubmit}
              id="subscribe-form"
              className="flex flex-col sm:flex-row shadow-2xl rounded-sm overflow-hidden border border-white/10 backdrop-blur-sm"
            >
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                <input
                  id="email-address"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL ADDRESS"
                  className="block w-full pl-12 pr-4 py-4 md:py-5 border-none outline-none
                             focus:ring-2 focus:ring-[rgb(var(--color-primary))]
                             text-gray-900 bg-white placeholder-gray-500
                             uppercase tracking-widest text-sm"
                />
              </div>

              <button
                type="submit"
                data-purpose="submit-button"
                className="bg-[rgb(var(--color-primary))] hover:opacity-90 transition-colors
                           text-white font-bold py-4 px-8 md:px-10 uppercase tracking-wider text-sm whitespace-nowrap"
              >
                Get the Coupon
              </button>
            </form>

            <p
              className="mt-4 text-gray-300/80 text-xs text-center lg:text-left italic"
              data-purpose="privacy-note"
            >
              * Valid for first-time subscribers only. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}