// src/pages/WishlistPage.jsx
import React from "react";

/**
 * WishlistPage (static UI)
 * - Uses your CSS variables (rgb(var(--color-...)))
 * - No Color / Size columns (as requested)
 * - Responsive: table scrolls on small screens
 */

export default function Wishlist() {
  return (
    <main className="w-full bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))]">
      {/* Header */}
      <section className="bg-[rgb(var(--color-background-soft))] border-b border-[rgb(var(--color-border))]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-10">
          <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
            <p className="text-xs font-semibold tracking-widest text-[rgb(var(--color-text-muted))] uppercase">
              Home / Wishlist
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
              Wishlist
            </h1>
            <div className="mt-6 h-[2px] w-24 rounded-full bg-[rgb(var(--color-accent))] opacity-70" />
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:py-14">
        <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.06)] overflow-hidden">
          {/* top accent */}
          <div className="h-[2px] w-full bg-[rgb(var(--color-primary))] opacity-35" />

          <div className="p-4 sm:p-6">
            <div className="overflow-x-auto">
              <table className="min-w-[760px] w-full text-sm">
                <thead>
                  <tr className="bg-[rgb(var(--color-background-soft))] text-[rgb(var(--color-text-muted))] ">
                    <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-widest">
                      Product
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-widest">
                      Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-widest">
                      Quantity
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-black uppercase tracking-widest">
                      Total
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-black uppercase tracking-widest">
                      Remove
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[rgb(var(--color-border))]">
                  <WishlistRow
                    img="/image/product1.png"
                    title="iPhone 12 Pro Max 128GB"
                    price={38}
                    qty={1}
                  />
                  <WishlistRow
                    img="/image/product2.png"
                    title="iPhone 12 Pro Max 128GB"
                    price={38}
                    qty={1}
                  />
                  <WishlistRow
                    img="/image/product3.png"
                    title="iPhone 12 Pro Max 128GB"
                    price={38}
                    qty={1}
                  />
                </tbody>
              </table>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                className={[
                  "h-11 rounded-xl px-4 text-sm font-bold",
                  "border border-[rgb(var(--color-border))] bg-white",
                  "text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))]",
                  "hover:border-[rgb(var(--color-primary))]/40 transition",
                ].join(" ")}
              >
                Clear Wishlist
              </button>

              <a href="/cart"
                type="button"
                className={[
                  "py-3 rounded-xl px-5 text-sm font-black block text-center",
                  "bg-[rgb(var(--color-accent))] text-[rgb(var(--color-text))]",
                  "hover:opacity-90 transition",
                  "shadow-[0_12px_22px_rgba(0,0,0,0.10)]",
                ].join(" ")}
              >
                Add to Cart All
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- row (static UI) ---------- */

function WishlistRow({ img, title, price, qty }) {
  const total = Number(price || 0) * Number(qty || 1);

  return (
    <tr className="align-middle">
      {/* Product */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] overflow-hidden flex items-center justify-center">
            <img src={img} alt={title} className="h-full w-full object-cover" loading="lazy" />
          </div>

          <div className="min-w-0">
            <p className="truncate font-bold text-[rgb(var(--color-text))]">{title}</p>
            <p className="mt-1 text-xs text-[rgb(var(--color-text-muted))]">
              In wishlist
            </p>
          </div>
        </div>
      </td>

      {/* Price */}
      <td className="px-4 py-4">
        <span className="font-bold text-[rgb(var(--color-text))]">${price}</span>
      </td>

      {/* Quantity */}
      <td className="px-4 py-4">
        <div className="inline-flex items-center rounded-xl border border-[rgb(var(--color-border))] bg-white overflow-hidden">
          <button
            type="button"
            className="h-9 w-9 grid place-items-center text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-background-soft))] transition"
            aria-label="Decrease quantity"
          >
            –
          </button>
          <span className="h-9 w-10 grid place-items-center text-sm font-black text-[rgb(var(--color-text))]">
            {qty}
          </span>
          <button
            type="button"
            className="h-9 w-9 grid place-items-center text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-background-soft))] transition"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </td>

      {/* Total */}
      <td className="px-4 py-4">
        <span className="font-bold text-[rgb(var(--color-text))]">${total}</span>
      </td>

      {/* Remove */}
      <td className="px-4 py-4 text-right">
        <button
          type="button"
          className={[
            "inline-flex items-center justify-center",
            "h-9 w-9 rounded-xl",
            "border border-[rgb(var(--color-border))] bg-white",
            "text-[rgb(var(--color-text-muted))]",
            "hover:text-[rgb(var(--color-danger))] hover:border-[rgb(var(--color-danger))]/40 transition",
          ].join(" ")}
          aria-label="Remove item"
          title="Remove"
        >
          ×
        </button>
      </td>
    </tr>
  );
}