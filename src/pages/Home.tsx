import React from 'react';
import { Hero } from '../components/layout/Hero';

export const Home = () => {
  return (
    <div>
      <Hero onSearchStart={() => window.location.href = '/search'} />
    </div>
  );
};
