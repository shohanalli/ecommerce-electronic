// src/App.jsx (বা layout/root)
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/cart/CartDrawer";

export default function App() {
  return (
    <CartProvider>
      {/* আপনার routes / pages */}
      {/* ... */}

      {/* ✅ Drawer একবারই রাখবেন */}
      <CartDrawer
        freeShippingThreshold={35.5}
        checkoutHref="/checkout"
        viewCartHref="/cart"
      />
    </CartProvider>
  );
}