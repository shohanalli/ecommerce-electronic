import React from "react";
import { useQuickView } from "./QuickViewContext";
import QuickViewModal from "./QuickViewMOdal"; // আগের modal file path ঠিক রাখুন

export default function QuickViewModalHost({ onAddToCart }) {
  const { isOpen, product, closeQuickView } = useQuickView();

  return (
    <QuickViewModal
      open={isOpen}
      product={product}
      onClose={closeQuickView}
      onAddToCart={onAddToCart}
    />
  );
}