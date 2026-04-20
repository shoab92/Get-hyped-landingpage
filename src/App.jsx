import React from 'react';
import Nav from './Components/Nav';
import Hero from './Components/Hero';
import HeroCards from './Components/HeroCards';
import Featured from './Components/Featured';
import FeaturedCards from './FeaturedCards';
import PrefixCards from './Components/PrefixCards';
import Footer from './Components/Footer';

const App = () => {
  return (
    <>
    <Nav></Nav>
    <Hero></Hero>
    <HeroCards></HeroCards>
    <Featured></Featured>
    <FeaturedCards></FeaturedCards>
    <PrefixCards></PrefixCards>
    <Footer></Footer>
    </>

  );
};

export default App;