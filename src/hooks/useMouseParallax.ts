
import type { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export const useMouseParallax = (
  containerRef: RefObject<HTMLElement | null>,
  dependency: number
) => {
  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const media = gsap.matchMedia();

      media.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const elements =
            container.querySelectorAll<HTMLElement>(
              "[data-parallax]"
            );

          const layers = Array.from(elements).map(
            (element) => ({
              depth: Number(
                element.dataset.parallax || 1
              ),

              moveX: gsap.quickTo(element, "x", {
                duration: 0.8,
                ease: "power3.out",
              }),

              moveY: gsap.quickTo(element, "y", {
                duration: 0.8,
                ease: "power3.out",
              }),
            })
          );

          const handleMouseMove = (
            event: MouseEvent
          ) => {
            const rect =
              container.getBoundingClientRect();

            const x =
              (event.clientX - rect.left) /
                rect.width -
              0.5;

            const y =
              (event.clientY - rect.top) /
                rect.height -
              0.5;

            layers.forEach((layer) => {
              layer.moveX(x * 60 * layer.depth);
              layer.moveY(y * 60 * layer.depth);
            });
          };

          const handleMouseLeave = () => {
            layers.forEach((layer) => {
              layer.moveX(0);
              layer.moveY(0);
            });
          };

          container.addEventListener(
            "mousemove",
            handleMouseMove
          );

          container.addEventListener(
            "mouseleave",
            handleMouseLeave
          );

          return () => {
            container.removeEventListener(
              "mousemove",
              handleMouseMove
            );

            container.removeEventListener(
              "mouseleave",
              handleMouseLeave
            );
          };
        }
      );

      return () => media.revert();
    },
    {
      scope: containerRef,
      dependencies: [dependency],
      revertOnUpdate: true,
    }
  );
};
