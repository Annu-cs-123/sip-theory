
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import mocha from "../assets/images/mocha.png";
import chocolate from "../assets/images/chocolate.png";
import coffeeBean from "../assets/images/coffee-bean.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BrandStory = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".story-text", {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out",

            scrollTrigger: {
              trigger: ".story-content",
              start: "top 80%",
            },
          });

          gsap.fromTo(
            ".story-product",
            {
              y: 100,
              rotation: -25,
              scale: 0.8,
            },
            {
              y: -60,
              rotation: 12,
              scale: 1.1,
              ease: "none",

              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          gsap.to(".story-ingredient", {
            y: -120,
            rotation: 90,
            ease: "none",
            stagger: 0.1,

            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          });
        }
      );

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative grid min-h-screen items-center overflow-hidden bg-chocolate px-6 py-24 text-cream md:grid-cols-2 md:px-16"
    >
      {/* Background Typography */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[24vw] font-black tracking-tighter text-cream/5"
      >
        INDULGE
      </span>

      {/* Product Visual */}
      <div className="relative flex h-[450px] items-center justify-center md:h-[650px]">
        <div className="absolute size-72 rounded-full bg-caramel/30 blur-[100px]" />

        <img
          src={mocha.src}
          alt="Sip Theory Chocolate Mocha"
          className="story-product relative z-20 h-[80%] w-[65%] object-contain drop-shadow-2xl"
        />

        <img
          src={chocolate.src}
          alt=""
          className="story-ingredient absolute top-[15%] right-[5%] z-30 w-24"
        />

        <img
          src={coffeeBean.src}
          alt=""
          className="story-ingredient absolute bottom-[15%] left-[10%] z-30 w-16"
        />
      </div>

      {/* Brand Content */}
      <div className="story-content relative z-30 max-w-xl">
        <p className="story-text mb-6 text-xs tracking-[0.35em] text-caramel uppercase">
          More than just a drink
        </p>

        <h2 className="story-text text-5xl leading-none font-black tracking-tighter md:text-7xl">
          Life tastes
          <br />

          <span className="font-serif font-normal italic text-caramel">
            better
          </span>

          <br />
          with a sip.
        </h2>

        <p className="story-text mt-8 max-w-md text-sm leading-8 text-cream/70">
          At Sip Theory, every drink is an experience.
          From the first taste to the very last drop,
          we bring together rich flavours, quality
          ingredients and a little everyday happiness.
        </p>

        <div className="story-text mt-10 grid grid-cols-2 gap-8 border-t border-cream/20 pt-8">
          <div>
            <h3 className="text-4xl font-bold">
              100%
            </h3>

            <p className="mt-2 text-xs text-caramel">
              Freshly crafted
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">
              06
            </h3>

            <p className="mt-2 text-xs text-caramel">
              Signature flavours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
