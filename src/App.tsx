
"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductMenu from "./components/ProductMenu";
import BrandStory from "./components/BrandStory";
import HorizontalShowcase from "./components/HorizontalShowcase";
import Footer from "./components/Footer";

import { useSmoothScroll } from "./hooks/useSmoothScroll";

const App = () => {
  useSmoothScroll();

  return (
    <div className="relative bg-chocolate text-cream">
      <Navbar />

      <main>
        <Hero />

        <ProductMenu />

        <BrandStory />

        <HorizontalShowcase />
      </main>

      <Footer />
    </div>
  );
};

export default App;
