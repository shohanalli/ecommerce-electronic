import React from 'react';
import ProductDetails from '../components/sections/product-details/ProductDetails';
import RelatedProduct from '../components/sections/relatedProduct/RelatedProduct';
import data from '../data/newProduct.json';
import NewsletterCouponSection from '../components/sections/newslater/Newslater';
const ProductDetailsPage = () => {
  return (
    <div>
      <ProductDetails />
      <RelatedProduct data={data}/>
      <NewsletterCouponSection />
    </div>
  );
};

export default ProductDetailsPage;