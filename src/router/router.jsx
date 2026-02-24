import { createBrowserRouter } from "react-router";
import Mainlayout from "../layout/Mainlayout";
import Home from "../pages/Home";
import AllProduct from "../pages/AllProduct";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import WishlistPage from "../pages/WishlistPage";
import ProfileDashboard from "../pages/ProfileDashboard";
import ContractPage from "../pages/ContractPage";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children:[
      {
        index: true,
        element: <Home />
      },
      {
        path: '/all-product',
        element: <AllProduct />
      },
      {
        path: '/product-details',
        element: <ProductDetailsPage />
      },
      {
        path: '/cart',
        element: <CartPage />
      },
      {
        path: '/checkout',
        element: <CheckoutPage />
      },
      {
        path: '/Wishlist',
        element: <WishlistPage />
      },
      {
        path: '/my-account',
        element: <ProfileDashboard />
      },
      {
        path: '/contract',
        element: <ContractPage />
      },
    ]
  },
]);