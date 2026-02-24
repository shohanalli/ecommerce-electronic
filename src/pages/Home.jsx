import React from 'react';
import Hero from '../components/sections/hero/Hero';
import CategorySection from '../components/sections/categorySection/CategorySection';
import NewArrivalsSection from '../components/sections/productCard/NewArrivalsSection';
import data from '../data/newProduct.json';
import PopularSalesSection from '../components/sections/popularSales/PopularSales';
import OfferBanner from '../components/sections/offerBanner/OfferBanner';
import NewsletterCouponSection from '../components/sections/newslater/Newslater';
import FeatureDesign from '../components/sections/featureDesign/FeatureDesign';
import Features from '../components/sections/features/Features';


const Home = () => {
  return (
<>
<Hero />
<CategorySection />
<NewArrivalsSection data={data} />
<PopularSalesSection />
<OfferBanner />
<FeatureDesign />
<Features />
<NewsletterCouponSection />
</>
  );
};

export default Home;