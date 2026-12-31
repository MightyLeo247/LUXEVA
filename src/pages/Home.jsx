import React from 'react';
import HomeHero from '../sections/HomeHero';
import FeaturedProducts from '../sections/FeaturedProducts';
import BrandStatement from '../sections/BrandStatement';
import WhyLuxeva from '../sections/WhyLuxeva';
import FinalCTA from '../sections/FinalCTA';
import { useTitle } from '../hooks/useTitle';

const Home = () => {
   useTitle('');
return (
<>
<HomeHero />
<FeaturedProducts />
<BrandStatement />
<WhyLuxeva />
<FinalCTA />
</>
);


};



export default Home;
