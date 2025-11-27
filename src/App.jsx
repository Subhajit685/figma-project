import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-red-500">
      <Hero />
      <About />
      <WhyChooseUs />
      <Products />
      <Gallery />
      <Footer />
    </main>
  );
}

export default App;
