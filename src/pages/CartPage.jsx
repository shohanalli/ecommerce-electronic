import React from 'react';
import CartComponent from '../components/sections/cart/CartComponent';
import YouAlsoLike from '../components/sections/youAlsoLike/YouAlsoLike';
import data from '../data/newProduct.json';
import Features from '../components/sections/features/Features';
const CartPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <CartComponent />
      <YouAlsoLike data={data}/>
      <Features />
    </div>
  );
};

export default CartPage;