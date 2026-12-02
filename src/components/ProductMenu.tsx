
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { flavors } from "../data/flavors";
import ProductCard from "./ProductCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ProductMenu = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Section heading animation
          gsap.from(".menu-heading", {
            y: 70,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",

            scrollTrigger: {
              trigger: ".menu-header",
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });

          // Individual product card animations
          const cards = gsap.utils.toArray<HTMLElement>(
            ".menu-card"
          );

          cards.forEach((card) => {
            gsap.from(card, {
              y: 100,
              opacity: 0,
              scale: 0.95,
              duration: 0.9,
              ease: "power3.out",

              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            });
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      id="flavours"
      ref={sectionRef}
      className="overflow-hidden bg-cream px-6 py-24 text-chocolate md:px-16 md:py-32"
    >
      {/* Section Header */}
      <div className="menu-header mb-16 text-center">

        <p className="menu-heading mb-5 text-xs font-semibold tracking-[0.35em] text-mocha uppercase">
          Find your favourite
        </p>

        <h2 className="menu-heading text-5xl leading-none font-black tracking-tighter md:text-8xl">
          Good Mood.
          <br />

          <span className="font-serif font-normal italic text-mocha">
            Great Flavours.
          </span>
        </h2>

        <p className="menu-heading mx-auto mt-6 max-w-md text-sm leading-7 text-mocha">
          Six signature drinks. Six different moods.
          Discover your perfect sip, crafted with love
          and the finest ingredients.
        </p>
      </div>

      {/* Product Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">

        {flavors.map((flavor) => (
          <ProductCard
            key={flavor.id}
            flavor={flavor}
          />
        ))}

      </div>

      {/* Bottom Caption */}
      <div className="mt-20 text-center">
        <p className="text-xs tracking-[0.3em] text-mocha uppercase">
          Made fresh. Made for you.
        </p>
      </div>
    </section>
  );
};

export default ProductMenu;
