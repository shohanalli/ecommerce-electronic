import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './router/router.jsx'
import CartDrawer from './components/common/cartDrawer/CartDrawer.jsx'
import { CartProvider } from './components/common/cartContext/CartContext.jsx'
import { QuickViewProvider } from './components/sections/quickViewModal/QuickViewContext.jsx'
import QuickViewModalHost from './components/sections/quickViewModal/QuickViewModalHost.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <QuickViewProvider>
    <RouterProvider router={router} />
          <CartDrawer
            freeShippingThreshold={35.5}
            checkoutHref="/checkout"
            viewCartHref="/cart"
          />
          <QuickViewModalHost />
          </QuickViewProvider>
    </CartProvider>
  </StrictMode>,
)
