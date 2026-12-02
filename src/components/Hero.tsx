import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { flavors } from "../data/flavors";
import FlavorSelector from "./FlavourSelector";
import { useMouseParallax } from "../hooks/useMouseParallax";

gsap.registerPlugin(useGSAP);

const ingredientPositions = [
  "top-[10%] left-[5%] w-16 md:w-24",
  "top-[8%] right-[4%] w-20 md:w-28",
  "bottom-[12%] left-[3%] w-20 md:w-28",
  "bottom-[10%] right-[5%] w-14 md:w-20",
];

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const animationLock = useRef(false);
  const directionRef = useRef(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  useMouseParallax(containerRef, activeIndex);
  const flavor = flavors[activeIndex];

  // Product entrance and floating animations
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (context.conditions?.reduced) {
            animationLock.current = false;
            setIsAnimating(false);
            return;
          }

          const direction = directionRef.current;

          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            onComplete: () => {
              animationLock.current = false;
              setIsAnimating(false);
            },
          });

          // Background text
          tl.fromTo(
            ".background-text",
            {
              x: 100 * direction,
              opacity: 0,
              scale: 1.15,
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
            },
            0,
          );

          // Product information
          tl.fromTo(
            ".hero-content",
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
            },
            0.1,
          );

          // Product entrance
          tl.fromTo(
            ".product-image",
            {
              x: 250 * direction,
              rotation: 25 * direction,
              scale: 0.7,
              opacity: 0,
            },
            {
              x: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1.1,
            },
            0,
          );

          // Floating ingredients entrance
          tl.fromTo(
            ".ingredient",
            {
              scale: 0,
              opacity: 0,
              rotation: -60,
            },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.8,
              stagger: 0.1,
            },
            0.3,
          );

          // Continuous product floating
          gsap.to(".product-float", {
            y: -18,
            rotation: 3,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          // Continuous ingredients floating
          gsap.to(".ingredient-float", {
            y: -25,
            rotation: 20,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            stagger: 0.3,
            ease: "sine.inOut",
          });
        },
      );

      return () => media.revert();
    },
    {
      scope: containerRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    },
  );

  // Exit animation
  const { contextSafe } = useGSAP({
    scope: containerRef,
  });

  const changeFlavor = contextSafe((index: number, direction = 1) => {
    if (animationLock.current || index === activeIndex) {
      return;
    }

    animationLock.current = true;
    setIsAnimating(true);
    directionRef.current = direction;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(index);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIndex(index);
      },
    });

    tl.to(".product-image", {
      x: -250 * direction,
      rotation: -25 * direction,
      scale: 0.7,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
    });

    tl.to(
      ".hero-content",
      {
        y: -25,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
      },
      0,
    );

    tl.to(
      ".background-text",
      {
        x: -100 * direction,
        opacity: 0,
        duration: 0.4,
      },
      0,
    );

    tl.to(
      ".ingredient",
      {
        scale: 0,
        opacity: 0,
        duration: 0.3,
      },
      0,
    );
  });

  const nextFlavor = () => {
    changeFlavor((activeIndex + 1) % flavors.length, 1);
  };

  const previousFlavor = () => {
    changeFlavor((activeIndex - 1 + flavors.length) % flavors.length, -1);
  };

  // Swipe handling
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    swipeStart.current = event.clientX;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;

    const distance = swipeStart.current - event.clientX;

    swipeStart.current = null;

    if (distance > 50) {
      nextFlavor();
    } else if (distance < -50) {
      previousFlavor();
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Product flavour carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          nextFlavor();
        }

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          previousFlavor();
        }
      }}
      style={{
        backgroundColor: flavor.theme.background,
        color: flavor.theme.text,
      }}
      className="relative flex min-h-svh flex-col overflow-hidden px-6 pt-32 pb-28 transition-colors duration-700 md:flex-row md:items-center md:px-16"
    >
      {/* Dynamic background glow */}
      <div
        style={{
          backgroundColor: flavor.theme.glow,
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[65vw] w-[65vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px] transition-colors duration-700"
      />

      {/* Background typography */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <h2
          aria-hidden="true"
          className="background-text select-none whitespace-nowrap text-[23vw] leading-none font-black tracking-[-0.08em] text-white/10"
        >
          {flavor.backgroundText}
        </h2>
      </div>

      {/* Product information */}
      <div
        key={`content-${flavor.id}`}
        aria-live="polite"
        className="relative z-30 w-full md:w-[32%]"
      >
        <p
          style={{ color: flavor.theme.accent }}
          className="hero-content mb-6 text-xs"
        >
          The signature collection
        </p>

        <h1 className="hero-content text-5xl leading-none font-black tracking-tight lg:text-7xl">
          {flavor.name}
          <br />
          <span
            style={{ color: flavor.theme.accent }}
            className="font-serif font-normal italic"
          >
            {flavor.subtitle}
          </span>
        </h1>

        <p className="hero-content mt-6 max-w-xs text-sm leading-7 opacity-80">
          {flavor.description}
        </p>

        <div className="hero-content mt-6 flex items-center gap-4">
          <span className="text-3xl font-bold">₹{flavor.price}</span>

          <span className="text-xs tracking-widest opacity-60">
            {activeFlavor.servingSize ?? "350 ML"}
          </span>
        </div>

        <a
          href="#flavours"
          className="hero-content mt-8 inline-flex items-center gap-5 rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-900 transition-colors hover:bg-white/90 active:scale-95"
        >
          Explore Flavours
          <ArrowUpRight size={19} />
        </a>
      </div>

      {/* Product and swipe area */}
      <div
        ref={productRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onLostPointerCapture={() => {
          swipeStart.current = null;
        }}
        className="relative z-20 mt-8 flex h-[380px] w-full touch-pan-y cursor-grab items-center justify-center select-none active:cursor-grabbing md:mt-0 md:h-[70vh] md:w-[48%]"
      >
        {/* <div
          key={`product-${flavor.id}`}
          className="product-image relative z-20 flex h-full w-full items-center justify-center"
        >
          <img
            src={flavor.image}
            alt={`${flavor.name} ${flavor.subtitle}`}
            draggable={false}
            className="product-float pointer-events-none max-h-full w-[75%] object-contain drop-shadow-2xl"
          />
        </div> */}
        <div
          data-parallax="1"
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={flavor.image}
            alt={`${flavor.name} ${flavor.subtitle}`}
            draggable={false}
            className="product-float pointer-events-none max-h-full w-[75%] object-contain drop-shadow-2xl"
          />
        </div>
        {ingredientPositions.map((position, index) => (
          <div
            key={`${flavor.id}-${index}`}
            className={`ingredient pointer-events-none absolute z-30 ${position}`}
          >
            <div data-parallax={index % 2 === 0 ? 2 : -1.5}>
              <img
                src={flavor.ingredients[index % flavor.ingredients.length]}
                alt=""
                draggable={false}
                className="ingredient-float w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Right side counter */}
      <div className="relative z-30 hidden w-[20%] flex-col items-end gap-6 text-right lg:flex">
        <span className="text-xs tracking-[0.3em]">FLAVOUR</span>

        <span className="h-20 w-px bg-white/30" />

        <span className="text-5xl font-light">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="text-lg opacity-50">
            {" / "}
            {String(flavors.length).padStart(2, "0")}
          </span>
        </span>

        <p className="max-w-[150px] text-xs leading-6 opacity-60">
          {activeFlavor.category === "food"
            ? "A little indulgence in every single bite."
            : "A little indulgence in every single sip."}
        </p>
      </div>

      {/* Bottom flavour selector */}
      <div className="absolute right-0 bottom-6 left-0 z-40 flex flex-col items-center gap-5">
        <FlavorSelector
          activeIndex={activeIndex}
          isAnimating={isAnimating}
          onSelect={(index) =>
            changeFlavor(index, index > activeIndex ? 1 : -1)
          }
          onNext={nextFlavor}
          onPrevious={previousFlavor}
        />

        <p className="text-[10px] opacity-70">
          Swipe to unlock a new flavour
        </p>
      </div>
    </section>
  );
};

export default Hero;
