// src/pages/CheckoutPage.jsx
import React from "react";
import Features from "../components/sections/features/Features";

/**
 * CheckoutPage (static UI)
 * - Uses your CSS variables: rgb(var(--color-...))
 * - Responsive: 1 column on mobile, 2 columns on lg
 * - No dynamic/cart logic (as you requested)
 */
export default function CheckoutPage() {
  return (
    <main className="w-full bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))]">
      {/* Page Header / Banner */}
      <section className="bg-[rgb(var(--color-background-soft))] border-b border-[rgb(var(--color-border))]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <p className="text-xs font-semibold tracking-widest text-[rgb(var(--color-text-muted))] uppercase">
              Secure checkout
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Check Out
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[rgb(var(--color-text-muted))]">
              <span className="font-medium">Cart</span>
              <span className="opacity-60">›</span>
              <span className="font-medium">Checkout</span>
              <span className="opacity-60">›</span>
              <span className="font-medium">Payment</span>
            </div>

            <div className="mt-6 h-[2px] w-24 rounded-full bg-[rgb(var(--color-accent))] opacity-70" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Billing Details */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white p-6 sm:p-8 shadow-[0_10px_26px_rgba(0,0,0,0.05)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black">Billing details</h2>
                  <p className="mt-1 text-sm text-[rgb(var(--color-text-muted))]">
                    Please fill in the information below to complete your order.
                  </p>
                </div>

                <span className="inline-flex items-center rounded-full bg-[rgb(var(--color-primary-light))] px-3 py-1 text-xs font-bold text-[rgb(var(--color-primary))]">
                  Protected
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="First Name *" placeholder="Your first name" />
                <Field label="Last Name *" placeholder="Your last name" />
              </div>

              <div className="mt-5">
                <SelectField
                  label="Country/Region *"
                  options={["Select country", "Bangladesh", "United States", "United Kingdom", "Canada"]}
                />
              </div>

              <div className="mt-5">
                <Field label="Town/City *" placeholder="City" />
              </div>

              <div className="mt-5">
                <Field label="Address *" placeholder="House, street, area" />
              </div>

              <div className="mt-5">
                <Field label="Phone Number *" placeholder="01XXXXXXXXX" />
              </div>

              <div className="mt-5">
                <Field label="Email *" placeholder="you@example.com" />
              </div>

              <div className="mt-5">
                <TextArea
                  label="Order notes (optional)"
                  placeholder="Notes about your order, e.g. special delivery instruction"
                />
              </div>

              {/* subtle bottom hint */}
              <div className="mt-8 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] p-4">
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[rgb(var(--color-border))] text-[rgb(var(--color-primary))]">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-bold">Fast & secure checkout</p>
                    <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">
                      Your information is encrypted and used only to process your order.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white p-6 sm:p-8 shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
                <h2 className="text-xl sm:text-2xl font-black">Your order</h2>

                {/* Items */}
                <div className="mt-6 space-y-4">
                  <OrderItem
                    img="/image/product4.png"
                    title="Ribbed modal T-shirt"
                    meta="Brown / M"
                    price="$25.00"
                    qty={1}
                  />
                  <OrderItem
                    img="/image/product3.png"
                    title="Vanilla White"
                    meta="Off white"
                    price="$35.00"
                    qty={1}
                  />
                  <OrderItem
                    img="/image/product2.png"
                    title="Cotton jersey top"
                    meta="Beige / S"
                    price="$8.00"
                    qty={1}
                  />
                  <OrderItem
                    img="/image/product1.png"
                    title="Ribbed Tank Top"
                    meta="Orange / S"
                    price="$54.00"
                    qty={1}
                  />
                </div>

                {/* Discount */}
                <div className="mt-6 flex gap-2">
                  <input
                    type="text"
                    placeholder="Discount code"
                    className={[
                      "h-11 w-full rounded-xl px-4 text-sm",
                      "border border-[rgb(var(--color-border))] bg-white",
                      "placeholder:text-[rgb(var(--color-text-muted))]",
                      "focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    className={[
                      "h-11 shrink-0 rounded-xl px-4 text-sm font-bold",
                      "bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] text-white",
                      "transition shadow-[0_10px_20px_rgba(0,0,0,0.12)]",
                    ].join(" ")}
                  >
                    Apply
                  </button>
                </div>

                {/* Total */}
                <div className="mt-6 border-t border-[rgb(var(--color-border))] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[rgb(var(--color-text-muted))]">
                      Total
                    </span>
                    <span className="text-2xl font-black text-[rgb(var(--color-text))]">
                      $122.00
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-[rgb(var(--color-text-muted))]">
                    Includes VAT where applicable
                  </p>
                </div>

                {/* Payment methods */}
                <div className="mt-6 space-y-3">
                  <RadioRow
                    defaultChecked
                    label="Direct bank transfer"
                    desc="Make your payment directly into our bank account. Use your Order ID as the payment reference."
                  />
                  <RadioRow label="Cash on delivery" desc="Pay with cash upon delivery." />
                </div>

                {/* Privacy */}
                <p className="mt-5 text-xs text-[rgb(var(--color-text-muted))] leading-relaxed">
                  Your personal data will be used to process your order, support your experience
                  throughout this website, and for other purposes described in our{" "}
                  <a
                    href="#"
                    className="font-semibold text-[rgb(var(--color-primary))] hover:underline"
                  >
                    privacy policy
                  </a>
                  .
                </p>

                {/* Terms */}
                <label className="mt-4 flex items-start gap-3 text-xs text-[rgb(var(--color-text-muted))]">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-[rgb(var(--color-border))] text-[rgb(var(--color-primary))] focus:ring-[rgb(var(--color-primary))]/20"
                  />
                  <span>
                    I have read and agree to the website{" "}
                    <a
                      href="#"
                      className="font-semibold text-[rgb(var(--color-primary))] hover:underline"
                    >
                      terms and conditions
                    </a>
                    .
                  </span>
                </label>

                {/* CTA */}
                <button
                  type="button"
                  className={[
                    "mt-6 w-full h-12 rounded-xl font-black",
                    "bg-[rgb(var(--color-text))] text-white",
                    "hover:bg-[rgb(var(--color-primary))] transition",
                    "shadow-[0_14px_30px_rgba(0,0,0,0.14)]",
                  ].join(" ")}
                >
                  Place order
                </button>
              </div>

              {/* little helper pill (like RTL button area vibe) */}
              <div className="mt-4 flex justify-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--color-border))] bg-white px-3 py-1 text-xs font-semibold text-[rgb(var(--color-text-muted))] shadow-sm">
                  <span className="inline-block h-2 w-2 rounded-full bg-[rgb(var(--color-secondary))]" />
                  Support 24/7
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Features />
    </main>
  );
}

/* ---------- small UI parts ---------- */

function Field({ label, placeholder }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className={[
          "mt-2 h-11 w-full rounded-xl px-4 text-sm",
          "border border-[rgb(var(--color-border))] bg-white",
          "placeholder:text-[rgb(var(--color-text-muted))]",
          "focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
        ].join(" ")}
      />
    </label>
  );
}

function SelectField({ label, options }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <select
        className={[
          "mt-2 h-11 w-full rounded-xl px-4 text-sm",
          "border border-[rgb(var(--color-border))] bg-white",
          "text-[rgb(var(--color-text))]",
          "focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
        ].join(" ")}
        defaultValue={options?.[0]}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ label, placeholder }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold uppercase tracking-wider text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <textarea
        placeholder={placeholder}
        rows={4}
        className={[
          "mt-2 w-full rounded-xl px-4 py-3 text-sm",
          "border border-[rgb(var(--color-border))] bg-white",
          "placeholder:text-[rgb(var(--color-text-muted))]",
          "focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
          "resize-none",
        ].join(" ")}
      />
    </label>
  );
}

function OrderItem({ img, title, meta, price, qty }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] p-3">
      <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-white border border-[rgb(var(--color-border))]">
        <img src={img} alt={title} className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[rgb(var(--color-text))] text-[10px] font-bold text-white">
          {qty}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{title}</p>
        <p className="truncate text-xs text-[rgb(var(--color-text-muted))] mt-0.5">{meta}</p>
      </div>
      <div className="text-sm font-bold">{price}</div>
    </div>
  );
}

function RadioRow({ label, desc, defaultChecked }) {
  return (
    <label className="flex items-start gap-3 rounded-xl border border-[rgb(var(--color-border))] bg-white p-4 hover:border-[rgb(var(--color-primary))]/30 transition">
      <input
        type="radio"
        name="payment"
        defaultChecked={defaultChecked}
        className="mt-1 h-4 w-4 text-[rgb(var(--color-primary))] focus:ring-[rgb(var(--color-primary))]/20"
      />
      <div className="min-w-0">
        <p className="text-sm font-bold">{label}</p>
        <p className="mt-1 text-xs text-[rgb(var(--color-text-muted))] leading-relaxed">{desc}</p>
      </div>
    </label>
  );
}

