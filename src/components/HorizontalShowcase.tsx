
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { flavors } from "../data/flavors";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HorizontalShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;

      if (!section || !track) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getDistance = () =>
            Math.max(
              0,
              track.scrollWidth -
                section.clientWidth
            );

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",

            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${getDistance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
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
      ref={sectionRef}
      className="overflow-hidden bg-cream py-16 text-chocolate md:flex md:min-h-screen md:flex-col md:justify-center"
    >
      {/* Heading */}
      <div className="mb-10 px-6 md:px-16">
        <p className="mb-4 text-xs tracking-[0.3em] text-mocha uppercase">
          The flavour experience
        </p>

        <h2 className="text-5xl font-black tracking-tighter md:text-7xl">
          Pick your
          <span className="font-serif font-normal italic text-mocha">
            {" "}mood.
          </span>
        </h2>
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="flex w-full flex-col gap-6 px-6 md:w-max md:flex-row md:px-16"
      >
        {flavors.map((flavor) => (
          <article
            key={flavor.id}
            style={{
              backgroundColor:
                flavor.theme.background,

              color: flavor.theme.text,
            }}
            className="relative flex h-[420px] w-full shrink-0 flex-col items-center justify-center overflow-hidden rounded-[32px] md:w-[380px]"
          >
            {/* Background Glow */}
            <div
              style={{
                backgroundColor:
                  flavor.theme.glow,
              }}
              className="absolute size-64 rounded-full opacity-50 blur-[80px]"
            />

            {/* Background Text */}
            <span className="absolute text-7xl font-black tracking-tighter opacity-10">
              {flavor.backgroundText}
            </span>

            {/* Product Number */}
            <span className="absolute top-6 left-6 text-sm tracking-widest opacity-60">
              {String(flavor.id).padStart(2, "0")}
            </span>

            {/* Product Image */}
            <img
              src={flavor.image}
              alt={`${flavor.name} ${flavor.subtitle}`}
              className="relative z-10 h-[70%] w-[65%] object-contain drop-shadow-2xl"
            />

            {/* Product Name */}
            <h3 className="relative z-20 mt-4 text-3xl font-bold">
              {flavor.name}
            </h3>

            <p className="relative z-20 font-serif text-2xl italic opacity-80">
              {flavor.subtitle}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-10 px-6 text-xs tracking-[0.2em] text-mocha uppercase md:px-16">
        Six flavours. Endless possibilities.
      </p>
    </section>
  );
};

export default HorizontalShowcase;
