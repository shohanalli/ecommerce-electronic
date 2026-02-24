import React, { useMemo, useState } from "react";
import AllProductCard from "./AllProductCard";
import FilterSidebar from "../filterSidebar/FilterSidebar";

export default function AllProductsPage({ data }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const products = data?.products ?? [];

  // simple search by title (আপনার field নাম ভিন্ন হলে এখানে change করবেন)
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => (p.title ?? "").toLowerCase().includes(q));
  }, [products, search]);

  // Card component আপনার data shape অনুযায়ী রাখছি
  const cardData = useMemo(
    () => ({
      sectionTitle: data?.sectionTitle ?? "All Products",
      products: filtered,
    }),
    [data, filtered]
  );

  return (
    <section className="w-full bg-[rgb(var(--color-background))]">
      {/* Top Bar (Search + Mobile Menu) */}
      <div className="sticky top-0 z-40 border-b border-[rgb(var(--color-border))] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))]"
            aria-label="Open filters"
          >
            ☰
          </button>

          {/* Page title (optional) */}
          <div className="hidden md:block text-sm font-semibold text-[rgb(var(--color-text))]">
            {data?.sectionTitle ?? "All Products"}
          </div>

          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full h-10 rounded-md border border-[rgb(var(--color-border))] bg-white px-3 pl-10 text-sm text-[rgb(var(--color-text))] outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary-light))]"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-muted))]">
                🔍
              </span>
            </div>
          </div>

          {/* Desktop filters label */}
          <div className="hidden md:block text-xs text-[rgb(var(--color-text-muted))]">
            {filtered.length} items
          </div>

          {/* Mobile filter button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="md:hidden inline-flex items-center gap-2 h-10 rounded-md bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] px-3 text-sm font-semibold text-white transition"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Layout */}
      <div className="mx-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_1fr]">
          {/* Sidebar desktop */}
          <aside className="hidden md:block">
            <FilterSidebar />
          </aside>

          {/* Products */}
          <main className="min-w-0">
            <AllProductCard data={cardData} />
          </main>
        </div>
      </div>

      {/* Mobile drawer sidebar */}
      <MobileSidebarDrawer open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
        <FilterSidebar />
      </MobileSidebarDrawer>
    </section>
  );
}

/* ------------------ Mobile Drawer ------------------ */

function MobileSidebarDrawer({ open, onClose, children }) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={[
          "fixed inset-0 z-50 bg-black/40 transition-opacity",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      {/* Panel */}
      <div
        className={[
          "fixed left-0 top-0 z-[60] h-full w-[86%] max-w-[340px] bg-white",
          "border-r border-[rgb(var(--color-border))] shadow-xl",
          "transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[rgb(var(--color-border))]">
          <div className="text-sm font-semibold text-[rgb(var(--color-text))]">
            Filters
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 grid place-items-center rounded-md border border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-background-soft))] transition"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="h-[calc(100%-56px)] overflow-y-auto p-4">
          {children}

          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full rounded-md bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] text-white text-sm font-semibold py-3 transition"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}