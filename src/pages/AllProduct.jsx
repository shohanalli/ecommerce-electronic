import React from 'react';
import AllProductsPage from '../components/sections/allProductCard/AllProductsPage';
import productsData from '../data/all-product.json';
import BrandMarquee from '../components/common/brand/Brand';
import { defaultBrands } from '../data/brand';

const AllProduct = () => {
  return (
    <div>
      <AllProductsPage data={productsData} />
      <BrandMarquee brands={defaultBrands} />
    </div>
  );
};

export default AllProduct;