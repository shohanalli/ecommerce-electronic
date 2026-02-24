// src/context/CartContext.jsx
import React, { createContext, useContext, useMemo, useReducer, useState } from "react";

const CartCtx = createContext(null);

function money(n) {
  const v = Number(n || 0);
  return `$${v.toFixed(2)}`;
}

function calcSubtotal(items) {
  return items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.qty || 1), 0);
}

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const item = action.payload;
      const id = item.id ?? item.sku ?? item.title;
      const existing = state.items.find((x) => x.id === id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((x) =>
            x.id === id ? { ...x, qty: Math.min(99, (x.qty || 1) + (item.qty || 1)) } : x
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id,
            title: item.title ?? "Product",
            variant: item.variant ?? "",
            image: item.image ?? "",
            price: Number(item.price ?? 0),
            qty: Math.max(1, Math.min(99, Number(item.qty ?? 1))),
          },
        ],
      };
    }

    case "INC":
      return {
        ...state,
        items: state.items.map((x) =>
          x.id === action.id ? { ...x, qty: Math.min(99, (x.qty || 1) + 1) } : x
        ),
      };

    case "DEC":
      return {
        ...state,
        items: state.items.map((x) =>
          x.id === action.id ? { ...x, qty: Math.max(1, (x.qty || 1) - 1) } : x
        ),
      };

    case "REMOVE":
      return { ...state, items: state.items.filter((x) => x.id !== action.id) };

    case "CLEAR":
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [state, dispatch] = useReducer(reducer, {
    items: [],
  });

  const subtotal = useMemo(() => calcSubtotal(state.items), [state.items]);

  const api = useMemo(
    () => ({
      // drawer controls
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      toggleDrawer: () => setDrawerOpen((v) => !v),

      // cart actions
      items: state.items,
      subtotal,
      subtotalText: money(subtotal),

      addItem: (item) => {
        dispatch({ type: "ADD", payload: item });
        setDrawerOpen(true); // ✅ add করলে auto open
      },
      inc: (id) => dispatch({ type: "INC", id }),
      dec: (id) => dispatch({ type: "DEC", id }),
      remove: (id) => dispatch({ type: "REMOVE", id }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [drawerOpen, state.items, subtotal]
  );

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const v = useContext(CartCtx);
  if (!v) throw new Error("useCart() must be used inside <CartProvider />");
  return v;
}