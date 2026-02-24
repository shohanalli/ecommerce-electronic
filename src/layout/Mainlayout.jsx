import React from 'react';
import Header from '../components/common/header/Header';
import { Outlet } from 'react-router';
import Footer from '../components/common/footer/Footer';

const Mainlayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Mainlayout;