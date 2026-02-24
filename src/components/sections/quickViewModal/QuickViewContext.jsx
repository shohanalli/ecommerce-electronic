import React, { createContext, useContext, useMemo, useState } from "react";

const QuickViewCtx = createContext(null);

export function QuickViewProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState(null);

  const api = useMemo(
    () => ({
      // state
      isOpen: open,
      product,

      // actions
      openQuickView: (p) => {
        setProduct(p ?? null);
        setOpen(true);
      },
      closeQuickView: () => {
        setOpen(false);
        // optional: close হলে product null করে দিন (আপনি চাইলে রাখতেও পারেন)
        // setProduct(null);
      },
      setQuickViewProduct: (p) => setProduct(p ?? null),
    }),
    [open, product]
  );

  return <QuickViewCtx.Provider value={api}>{children}</QuickViewCtx.Provider>;
}

export function useQuickView() {
  const v = useContext(QuickViewCtx);
  if (!v) throw new Error("useQuickView() must be used inside <QuickViewProvider />");
  return v;
}