
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Tournaments from '../components/Tournaments';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <>
      <Header />
      <main role="main">
        <Hero />
        <Features />
        <Tournaments />
        <HowItWorks />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

export default LandingPage;
