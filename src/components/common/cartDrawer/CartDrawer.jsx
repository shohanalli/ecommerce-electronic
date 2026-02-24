// src/components/cart/CartDrawer.jsx
import React from "react";
import { useCart } from "../../common/cartContext/CartContext";

function money(n) {
  const v = Number(n || 0);
  return `$${v.toFixed(2)}`;
}

export default function CartDrawer({
 
  checkoutHref = "#",
  viewCartHref = "#",
}) {
  const { drawerOpen, closeDrawer, items,  subtotalText, inc, dec, remove, clear } =
    useCart();

 

  const hasItems = items.length > 0;

  // prevent body scroll when open (optional)
  React.useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className={[
          "fixed inset-0 z-[60] bg-black/30 transition-opacity",
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      {/* Drawer */}
      <aside
        className={[
          "fixed right-0 top-0 z-[70] h-dvh w-[360px] max-w-[92vw]",
          "bg-white",
          "shadow-[0_25px_80px_rgba(0,0,0,0.20)]",
          "transition-transform duration-300",
          drawerOpen ? "translate-x-0" : "translate-x-full",
          "flex flex-col",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--color-border))]">
          <div className="text-sm font-semibold text-[rgb(var(--color-text))]">
            Shopping Cart
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="h-9 w-9 grid place-items-center rounded-full hover:bg-[rgb(var(--color-background-soft))] transition"
            aria-label="Close cart"
          >
            <span className="text-xl leading-none">×</span>
          </button>
        </div>

        {/* Clear cart */}
        <div className="px-5 pt-3">
          <button
            type="button"
            onClick={clear}
            className="text-xs font-semibold text-[rgb(var(--color-accent))] hover:opacity-80 transition"
          >
            Clear cart
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!hasItems ? (
            <div className="rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] p-4 text-sm text-[rgb(var(--color-text-muted))]">
              Your cart is empty.
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((it) => (
                <div key={it.id} className="flex gap-3">
                  <div className="h-16 w-16 rounded-lg border border-[rgb(var(--color-border))] bg-white overflow-hidden grid place-items-center">
                    {it.image ? (
                      <img
                        src={it.image}
                        alt={it.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="text-[10px] text-[rgb(var(--color-text-muted))]">IMG</div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[rgb(var(--color-text))] truncate">
                      {it.title}
                    </div>

                    {it.variant ? (
                      <div className="mt-0.5 text-[11px] text-[rgb(var(--color-text-muted))]">
                        {it.variant}
                      </div>
                    ) : null}

                    <div className="mt-1 text-[11px] text-[rgb(var(--color-text-muted))]">
                      {money(it.price)} <span className="opacity-60">x</span> {it.qty}
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      {/* Qty */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-lg border border-[rgb(var(--color-border))] bg-white">
                          <button
                            type="button"
                            onClick={() => dec(it.id)}
                            className="h-8 w-8 grid place-items-center hover:bg-[rgb(var(--color-background-soft))] transition"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <div className="w-8 text-center text-xs font-semibold text-[rgb(var(--color-text))]">
                            {it.qty}
                          </div>
                          <button
                            type="button"
                            onClick={() => inc(it.id)}
                            className="h-8 w-8 grid place-items-center hover:bg-[rgb(var(--color-background-soft))] transition"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => remove(it.id)}
                        className="text-[11px] font-semibold text-[rgb(var(--color-danger))] hover:opacity-80 transition cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / subtotal */}
        <div className="px-5 py-4 border-t border-[rgb(var(--color-border))]">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-[rgb(var(--color-text))]">Subtotal</div>
            <div className="text-sm font-semibold text-[rgb(var(--color-text))]">{subtotalText}</div>
          </div>

          <div className="mt-1 text-[11px] text-[rgb(var(--color-text-muted))]">
            Tax included shipping calculator at checkout.
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={checkoutHref}
              className="h-11 rounded-lg bg-[rgb(var(--color-text))] text-white grid place-items-center text-xs font-semibold hover:opacity-95 transition"
            >
              Check Out
            </a>

            <a
              href={viewCartHref}
              className="h-11 rounded-lg border border-[rgb(var(--color-border))] bg-white text-[rgb(var(--color-text))] grid place-items-center text-xs font-semibold hover:bg-[rgb(var(--color-background-soft))] transition"
            >
              View Cart
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}