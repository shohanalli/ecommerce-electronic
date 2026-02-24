import React from "react";

export default function CartComponent() {
  return (
    <main className="w-full bg-[rgb(var(--color-background-soft))]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Top stepper */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-[rgb(var(--color-text-muted))] mb-6 overflow-x-auto whitespace-nowrap">
          <span className="font-semibold text-[rgb(var(--color-text))]">Cart</span>
          <span className="text-[rgb(var(--color-border))]">›</span>
          <span>Checkout</span>
          <span className="text-[rgb(var(--color-border))]">›</span>
          <span>Shipping</span>
          <span className="text-[rgb(var(--color-border))]">›</span>
          <span>Payment</span>
        </nav>

        {/* Title row */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-[rgb(var(--color-text))]">
            Shopping Cart
          </h1>
          <span className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
            3 items
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Left: items */}
          <section className="lg:col-span-8 space-y-4">
            <CartItemCard
              title="iPhone 16 Pro"
              subtitle="Natural Titanium, 256GB"
              price="$1,099.00"
              image="/image/product1.png"
            />

            <CartItemCard
              title="MacBook Air M3"
              subtitle="Midnight, 16GB RAM, 512GB SSD"
              price="$1,299.00"
              image="/image/product2.png"
            />

            <CartItemCard
              title="Sony WH-1000XM5"
              subtitle="Silver, Wireless Over-ear"
              price="$348.00"
              image="/image/product3.png"
            />

            {/* Continue shopping */}
            <div className="pt-2">
              <a
                href="/all-product"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[rgb(var(--color-primary))] hover:gap-3 transition-all"
              >
                <span aria-hidden>←</span>
                Continue Shopping
              </a>
            </div>
          </section>

          {/* Right: summary */}
          <aside className="lg:col-span-4">
            <div
              className={[
                "rounded-2xl bg-white",
                "border border-[rgb(var(--color-border))]",
                "shadow-[0_18px_50px_rgba(0,0,0,0.08)]",
                "p-6 sm:p-7",
                "lg:sticky lg:top-24",
              ].join(" ")}
            >
              <h2 className="text-lg font-bold text-[rgb(var(--color-text))] mb-4">
                Order Summary
              </h2>

              <div className="space-y-3">
                <Row label="Subtotal" value="$2,746.00" />

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-[rgb(var(--color-text-muted))]">
                    <span>Shipping Estimate</span>
                    <span
                      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[rgb(var(--color-border))] text-[10px]"
                      title="Standard shipping rates apply"
                    >
                      i
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[rgb(var(--color-success))]">
                    FREE
                  </span>
                </div>

                <Row label="Estimated Tax" value="$219.68" />
              </div>

              <div className="my-5 h-px bg-[rgb(var(--color-border))]" />

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-bold text-[rgb(var(--color-text))]">Total</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[rgb(var(--color-text-muted))] mt-1">
                    Inc. VAT where applicable
                  </p>
                </div>
                <p className="text-2xl font-bold text-[rgb(var(--color-primary))]">
                  $2,965.68
                </p>
              </div>

              {/* Promo */}
              <details className="group mt-5">
                <summary className="cursor-pointer list-none select-none">
                  <div className="flex items-center justify-between rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] px-4 py-3">
                    <span className="text-sm font-bold text-[rgb(var(--color-primary))]">
                      Apply Promo Code
                    </span>
                    <span className="transition-transform group-open:rotate-180 text-[rgb(var(--color-text-muted))]">
                      ▾
                    </span>
                  </div>
                </summary>

                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className={[
                      "flex-1 rounded-xl px-4 py-2 text-sm",
                      "bg-white",
                      "border border-[rgb(var(--color-border))]",
                      "focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20",
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    className={[
                      "rounded-xl px-4 py-2 text-sm font-bold",
                      "bg-[rgb(var(--color-primary-light))]",
                      "text-[rgb(var(--color-primary))]",
                      "hover:opacity-90 transition",
                    ].join(" ")}
                  >
                    Apply
                  </button>
                </div>
              </details>

              {/* CTA */}
              <a href="/checkout"
                type="button"
                className={[
                  "mt-5 w-full rounded-xl py-4",
                  "bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))]",
                  "text-white font-bold",
                  "shadow-[0_14px_30px_rgba(45,111,109,0.25)]",
                  "transition active:scale-[0.99]",
                  "inline-flex items-center justify-center gap-2",
                ].join(" ")}
              >
                Proceed to Checkout <span aria-hidden>→</span>
              </a>

              {/* Trust icons */}
              <div className="mt-6">
                <div className="grid grid-cols-3 gap-3">
                  <TrustPill label="Secure" icon="🛡️" />
                  <TrustPill label="Fast" icon="🚚" />
                  <TrustPill label="30-Day" icon="🔄" />
                </div>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-[rgb(var(--color-text-muted))]">
                  By proceeding to checkout, you agree to our{" "}
                  <a href="#" className="underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function CartItemCard({ title, subtitle, price, image }) {
  return (
    <article
      className={[
        "rounded-2xl bg-white",
        "border border-[rgb(var(--color-border))]",
        "shadow-[0_10px_28px_rgba(0,0,0,0.06)]",
        "p-4 sm:p-5",
      ].join(" ")}
    >
      <div className="flex gap-4 sm:gap-5">
        {/* Image */}
        <div
          className={[
            "h-20 w-20 sm:h-24 sm:w-24",
            "rounded-xl",
            "bg-[rgb(var(--color-background-soft))]",
            "border border-[rgb(var(--color-border))]",
            "overflow-hidden",
            "flex items-center justify-center",
          ].join(" ")}
        >
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-bold text-[rgb(var(--color-text))] truncate">
                {title}
              </h3>
              <p className="text-sm text-[rgb(var(--color-text-muted))] truncate mt-0.5">
                {subtitle}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-[rgb(var(--color-primary))]">
                {price}
              </p>
            </div>
          </div>

          {/* Qty + remove */}
          <div className="mt-4 flex items-center justify-between">
            <div
              className={[
                "inline-flex items-center",
                "rounded-xl",
                "border border-[rgb(var(--color-border))]",
                "bg-[rgb(var(--color-background-soft))]",
                "overflow-hidden",
              ].join(" ")}
            >
              <button
                type="button"
                className="h-9 w-9 grid place-items-center text-[rgb(var(--color-text))] hover:bg-white transition"
              >
                −
              </button>
              <span className="h-9 w-10 grid place-items-center text-sm font-bold text-[rgb(var(--color-text))]">
                1
              </span>
              <button
                type="button"
                className="h-9 w-9 grid place-items-center text-[rgb(var(--color-text))] hover:bg-white transition"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="text-base font-semibold cursor-pointer tracking-widest text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-danger))] transition"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-[rgb(var(--color-text-muted))]">{label}</span>
      <span className="font-bold text-[rgb(var(--color-text))]">{value}</span>
    </div>
  );
}

function TrustPill({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={[
          "h-10 w-10 rounded-full",
          "bg-[rgb(var(--color-background-soft))]",
          "border border-[rgb(var(--color-border))]",
          "grid place-items-center",
        ].join(" ")}
      >
        <span aria-hidden>{icon}</span>
      </div>
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
    </div>
  );
}