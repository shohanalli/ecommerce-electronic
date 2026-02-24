import React, { useEffect, useMemo, useRef, useState } from "react";
import IconBtn from "./IconBtn";
import { categories as CATEGORIES } from "../../../data/category";
export default function EcommerceHeader() {
const categories = useMemo(() => CATEGORIES, []);
  // Desktop mega menu (green bar hover)
  const [catOpen, setCatOpen] = useState(false);
  const [hoverCat, setHoverCat] = useState(null);
  const catRef = useRef(null);

  // Mobile Drawer
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState("categories"); // "menu" | "categories"

  // Drawer category enhancements
  const [catQuery, setCatQuery] = useState("");
  const [catView, setCatView] = useState("list"); // "list" | "sub"
  const [selectedCatIndex, setSelectedCatIndex] = useState(null);

  // outside click / ESC
  useEffect(() => {
    const onDocClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) {
        setCatOpen(false);
        setHoverCat(null);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setCatOpen(false);
        setHoverCat(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  // body scroll lock (drawer)
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const active = hoverCat != null ? categories[hoverCat] : null;
  const activeChildren = active?.children || [];

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    if (!q) return categories;

    return categories
      .map((c, idx) => {
        const catMatch = c.name.toLowerCase().includes(q);
        const matchedChildren = c.children.filter((s) =>
          s.name.toLowerCase().includes(q)
        );
        if (catMatch) return { ...c, _idx: idx, _matchedChildren: c.children };
        if (matchedChildren.length)
          return { ...c, _idx: idx, _matchedChildren: matchedChildren };
        return null;
      })
      .filter(Boolean);
  }, [catQuery, categories]);

  const selectedCat =
    selectedCatIndex != null ? categories[selectedCatIndex] : null;

  const openDrawerTo = (tab) => {
    setMobileOpen(true);
    setMobileTab(tab);
    setCatView("list");
    setSelectedCatIndex(null);
    setCatQuery("");
  };

  return (
    <>
      {/* ✅ Top bar (desktop only, NOT sticky) */}
      <div className="hidden md:block border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs text-[rgb(var(--color-text-muted))]">
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hover:text-[rgb(var(--color-text))] text-black/80 font-medium cursor-pointer"
            >
              Account
            </a>
            <a
              href="#"
              className="hover:text-[rgb(var(--color-text))] text-black/80 font-medium cursor-pointer"
            >
              Track Order
            </a>
            <a
              href="#"
              className="hover:text-[rgb(var(--color-text))] text-black/80 font-medium cursor-pointer"
            >
              Support
            </a>
          </div>
          <button
            className="hover:text-[rgb(var(--color-text))] text-black/80 font-medium"
            type="button"
          >
            Bangla ▾
          </button>
        </div>
      </div>

      {/* ✅ MOBILE Premium Topbar (icons row) — NOT sticky */}
      <div className="md:hidden bg-[rgb(var(--color-background))] border-b border-[rgb(var(--color-border))]">
        <div className="mx-auto max-w-7xl px-4 h-14 flex items-center gap-3">
          <a href="./" className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-full border-2 border-[rgb(var(--color-primary))] flex items-center justify-center text-[rgb(var(--color-primary))] font-bold">
              ◎
            </span>
            <span className="text-base font-extrabold tracking-tight text-[rgb(var(--color-primary))]">
              Logo
            </span>
          </a>

          <div className="ml-auto flex items-center gap-2">
            <IconBtn badge={2} label="Compare" />
            <a href="/wishlist"><IconBtn badge={1} label="Wishlist" /></a>
            <a href="/cart"><IconBtn badge={15} label="Cart" /></a>
            <IconBtn label="Account" />
          </div>
        </div>
      </div>

      {/* ✅ Sticky wrapper: ONLY Mobile Search + Green bar (mobile), plus desktop header/nav */}
      <div className="sticky top-0 z-50 w-full">
        {/* ✅ MOBILE Search bar (sticky থাকবে) */}
        <div className="md:hidden bg-[rgb(var(--color-background))] border-b border-[rgb(var(--color-border))]">
          <div className="mx-auto max-w-7xl px-4 py-3">
            <div className="w-full flex rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] overflow-hidden">
              <input
                className="flex-1 px-4 py-3 text-sm outline-none text-[rgb(var(--color-text))] placeholder:text-[rgb(var(--color-text-muted))]"
                placeholder="Search Product..."
              />
              <button
                className="px-5 bg-[rgb(var(--color-accent))] text-white text-sm font-semibold hover:opacity-95"
                type="button"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* ✅ DESKTOP Main header row (sticky) */}
        <div className="hidden md:block bg-[rgb(var(--color-background))] border-b border-[rgb(var(--color-border))]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
            {/* Logo */}
            <a href="./" className="flex items-center gap-2 shrink-0">
              <span className="w-9 h-9 rounded-full border-2 border-[rgb(var(--color-primary))] flex items-center justify-center text-[rgb(var(--color-primary))] font-bold">
                ◎
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-[rgb(var(--color-primary))]">
                Logo
              </span>
            </a>

            {/* Search (Desktop) */}
            <div className="flex flex-1 items-center justify-center">
              <div className="w-full max-w-2xl flex rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] overflow-hidden">
                <input
                  className="flex-1 px-4 py-3 text-sm outline-none text-[rgb(var(--color-text))] placeholder:text-[rgb(var(--color-text-muted))]"
                  placeholder="Search Product..."
                />
                <button
                  className="px-4 cursor-pointer border-l border-[rgb(var(--color-border))] text-sm text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]"
                  type="button"
                >
                  All Categories ▾
                </button>
                <button
                  className="px-6 bg-[rgb(var(--color-accent))] text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
                  type="button"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Icons (Desktop) */}
            <div className="ml-auto flex items-center gap-3 [&_*]:cursor-pointer">
              <IconBtn badge={2} label="Compare" />
             <a href="/wishlist"> <IconBtn badge={1} label="Wishlist" /></a>
              <a href="/cart"><IconBtn badge={15} label="Cart" /></a>
              <a href="/my-account"><IconBtn label="Account" /></a>
            </div>
          </div>
        </div>

        {/* ✅ Green nav bar (mobile + desktop, sticky) */}
        <div className="bg-[rgb(var(--color-primary))] text-white relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex justify-between items-center gap-4">
            {/* ✅ Mobile */}
            <div className="md:hidden flex items-center justify-between w-full relative">
              <button
                type="button"
                onClick={() => openDrawerTo("categories")}
                className="h-11 px-6 mt-4 rounded-t-xl bg-white text-[rgb(var(--color-primary))] font-semibold flex items-center gap-2 "
              >
                <span className="text-lg leading-none">≡</span>
                <span className="text-sm">Menu</span>
              </button>

              <span className="text-xs font-semibold opacity-90">
                Fast Delivery • Secure Payment
              </span>
            </div>

            {/* ✅ Desktop mega menu */}
            <div
              ref={catRef}
              className="relative hidden md:block"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => {
                setCatOpen(false);
                setHoverCat(null);
              }}
            >
              <button
                className="h-11 cursor-pointer px-4 mt-3 rounded-t-xl bg-white text-[rgb(var(--color-primary))] font-semibold flex items-center gap-3 shadow-sm select-none "
                aria-haspopup="menu"
                aria-expanded={catOpen}
                type="button"
              >
                <span className="text-lg leading-none">≡</span>
                <span>All Categories</span>
                <span className="opacity-70">▾</span>
              </button>

              {catOpen && (
                <div className="absolute left-0 top-[calc(100%+1px)] z-50 rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] shadow-xl overflow-hidden">
                  <div className="flex">
                    <div className="w-[280px] max-h-[420px] overflow-auto no-scrollbar">
                      {categories.map((c, idx) => {
                        const isActive = hoverCat === idx;
                        return (
                          <div
                            key={c.name}
                            className={[
                              "px-4 py-3 text-sm cursor-pointer flex items-center justify-between",
                              isActive
                                ? "bg-[rgba(45,111,109,0.10)] text-[rgb(var(--color-primary))] font-semibold"
                                : "text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))]",
                            ].join(" ")}
                            onMouseEnter={() => setHoverCat(idx)}
                          >
                            <span className="flex items-center gap-2">
                              <span className="opacity-80">{c.icon}</span>
                              {c.name}
                            </span>
                            <span className="text-[rgb(var(--color-text-muted))]">
                              ›
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="w-[320px] border-l border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] max-h-[420px] overflow-auto no-scrollbar">
                      {hoverCat == null ? (
                        <div className="p-6">
                          <p className="text-sm font-semibold text-[rgb(var(--color-text))]">
                            Hover a category
                          </p>
                          <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">
                            Then you will see subcategories here.
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="px-5 py-4 border-b border-[rgb(var(--color-border))] sticky top-0 bg-[rgb(var(--color-background))]">
                            <p className="text-sm font-semibold text-[rgb(var(--color-text))]">
                              {active?.name}
                            </p>
                            <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">
                              Browse subcategories
                            </p>
                          </div>

                          <div className="p-3">
                            <div className="grid grid-cols-1 gap-1">
                              {activeChildren.map((sub) => (
                                <a
                                  key={sub.name}
                                  href="#"
                                  className="px-3 py-2 rounded-xl text-sm text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))] flex items-center justify-between"
                                >
                                  <span>{sub.name}</span>
                                  <span className="text-[10px] px-2 py-1 rounded-full bg-[rgb(var(--color-background-soft))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]">
                                    {sub.count}
                                  </span>
                                </a>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
              <a className="hover:opacity-90" href="/">
                Home
              </a>
              <a className="hover:opacity-90" href="/all-product">
                All products
              </a>
              <a className="hover:opacity-90" href="#">
                All Brands
              </a>
              <a className="hover:opacity-90" href="#">
                About
              </a>
              <a className="hover:opacity-90" href="#">
                Blog
              </a>
              <a className="hover:opacity-90" href="/contract">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* ✅ Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[86%] max-w-sm bg-[rgb(var(--color-background))] shadow-2xl flex flex-col">
            <div className="p-4 border-b border-[rgb(var(--color-border))] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full border-2 border-[rgb(var(--color-primary))] flex items-center justify-center text-[rgb(var(--color-primary))] font-bold">
                  ◎
                </span>
                <div className="leading-tight">
                  <p className="text-base font-extrabold text-[rgb(var(--color-primary))]">
                    ShopO
                  </p>
                  <p className="text-[11px] text-[rgb(var(--color-text-muted))]">
                    Browse & shop faster
                  </p>
                </div>
              </div>

              <button
                className="w-10 h-10 rounded-xl border border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-background-soft))]"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="p-4 border-b border-[rgb(var(--color-border))]">
              <div className="p-1 rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] flex">
                <button
                  type="button"
                  onClick={() => {
                    setMobileTab("menu");
                    setCatView("list");
                    setSelectedCatIndex(null);
                  }}
                  className={[
                    "flex-1 h-10 rounded-xl text-sm font-semibold transition-all",
                    mobileTab === "menu"
                      ? "bg-[rgb(var(--color-background))] text-[rgb(var(--color-primary))] shadow-sm border border-[rgb(var(--color-border))]"
                      : "text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]",
                  ].join(" ")}
                >
                  Menu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileTab("categories");
                    setCatView("list");
                    setSelectedCatIndex(null);
                  }}
                  className={[
                    "flex-1 h-10 rounded-xl text-sm font-semibold transition-all",
                    mobileTab === "categories"
                      ? "bg-[rgb(var(--color-background))] text-[rgb(var(--color-primary))] shadow-sm border border-[rgb(var(--color-border))]"
                      : "text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]",
                  ].join(" ")}
                >
                  Categories
                </button>
              </div>
            </div>

            <div className="p-4 flex-1 overflow-auto no-scrollbar">
              {mobileTab === "menu" ? (
                <div className="grid gap-2">
                  {["Homepage", "All products", "All brands", "About", "Blog", "Contact"].map(
                    (x) => (
                      <a
                        key={x}
                        href={x === "All products" ? "/all-product" : x === "Contact" ? "/contract" : "#"}
                        className="h-12 px-4 rounded-xl border border-[rgb(var(--color-border))] flex items-center justify-between text-sm font-semibold text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))]"
                      >
                        {x}
                        <span className="text-[rgb(var(--color-text-muted))]">
                          
                        </span>
                      </a>
                    )
                  )}
                </div>
              ) : (
                <>
                  <div className="mb-3">
                    <div className="flex items-center gap-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] px-3">
                      <span className="text-[rgb(var(--color-text-muted))]">
                        🔎
                      </span>
                      <input
                        value={catQuery}
                        onChange={(e) => {
                          setCatQuery(e.target.value);
                          setCatView("list");
                          setSelectedCatIndex(null);
                        }}
                        className="w-full py-3 text-sm outline-none bg-transparent text-[rgb(var(--color-text))] placeholder:text-[rgb(var(--color-text-muted))]"
                        placeholder="Search categories or subcategories..."
                      />
                      {catQuery ? (
                        <button
                          type="button"
                          onClick={() => {
                            setCatQuery("");
                            setCatView("list");
                            setSelectedCatIndex(null);
                          }}
                          className="text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]"
                          aria-label="Clear search"
                        >
                          ✕
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {catView === "sub" && selectedCat ? (
                    <div className="mb-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setCatView("list");
                          setSelectedCatIndex(null);
                        }}
                        className="h-10 px-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] hover:bg-[rgb(var(--color-background-soft))] text-sm font-semibold text-[rgb(var(--color-text))] flex items-center gap-2"
                      >
                        ← Back
                      </button>

                      <div className="text-xs text-[rgb(var(--color-text-muted))]">
                        <span className="font-semibold text-[rgb(var(--color-text))]">
                          Categories
                        </span>
                        <span className="mx-2 opacity-60">/</span>
                        <span className="text-[rgb(var(--color-text))] font-semibold">
                          {selectedCat.name}
                        </span>
                      </div>
                    </div>
                  ) : null}

                  {catView === "list" ? (
                    <div className="rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden">
                      {filteredCategories.map((c) => {
                        const originalIndex =
                          c._idx ?? categories.findIndex((x) => x.name === c.name);
                        const showChildrenCount =
                          (c._matchedChildren ?? c.children)?.length ?? 0;

                        return (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => {
                              setSelectedCatIndex(originalIndex);
                              setCatView("sub");
                            }}
                            className="w-full px-4 py-3 bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))] text-sm font-semibold flex items-center justify-between hover:bg-[rgb(var(--color-background-soft))] border-b border-[rgb(var(--color-border))] last:border-b-0"
                          >
                            <span className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-xl bg-[rgb(var(--color-background-soft))] border border-[rgb(var(--color-border))] flex items-center justify-center">
                                {c.icon}
                              </span>
                              {c.name}
                            </span>
                            <span className="flex items-center gap-2">
                              <span className="text-[10px] px-2 py-1 rounded-full bg-[rgb(var(--color-background-soft))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]">
                                {showChildrenCount}
                              </span>
                              <span className="text-[rgb(var(--color-text-muted))]">
                                ›
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden">
                      <div className="px-4 py-3 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))]">
                        <p className="text-sm font-extrabold text-[rgb(var(--color-text))] flex items-center gap-2">
                          <span className="opacity-90">{selectedCat.icon}</span>
                          {selectedCat.name}
                        </p>
                        <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">
                          Choose a subcategory
                        </p>
                      </div>

                      <div className="p-2 bg-[rgb(var(--color-background))]">
                        <div className="grid gap-1">
                          {(selectedCat.children || []).map((sub) => (
                            <a
                              key={sub.name}
                              href="#"
                              className="px-3 py-2 rounded-xl text-sm text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))] flex items-center justify-between"
                            >
                              <span>{sub.name}</span>
                              <span className="text-[10px] px-2 py-1 rounded-full bg-[rgb(var(--color-background-soft))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))]">
                                {sub.count}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="p-4 border-t border-[rgb(var(--color-border))] flex items-center justify-between text-xs text-[rgb(var(--color-text-muted))]">
              <span>© 2026 Webnion</span>
              <button
                type="button"
                className="px-2 py-1 rounded-lg bg-[rgb(var(--color-background-soft))] border border-[rgb(var(--color-border))]"
              >
                Bangla ▾
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}