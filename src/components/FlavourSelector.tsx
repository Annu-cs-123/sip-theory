
import { ChevronLeft, ChevronRight } from "lucide-react";
import { flavors } from "../data/flavors";

interface FlavorSelectorProps {
  activeIndex: number;
  isAnimating: boolean;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const FlavorSelector = ({
  activeIndex,
  isAnimating,
  onSelect,
  onNext,
  onPrevious,
}: FlavorSelectorProps) => {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4">
      <button
        type="button"
        aria-label="Previous flavour"
        disabled={isAnimating}
        onClick={onPrevious}
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/20 disabled:opacity-50"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex max-w-[calc(100vw-8rem)] items-center gap-2 overflow-x-auto px-1 py-1 md:max-w-none md:gap-4 md:overflow-visible">
        {flavors.map((flavor, index) => (
        <button
          type="button"
          key={flavor.id}
          aria-label={`${flavor.name} ${flavor.subtitle}`}
          aria-pressed={activeIndex === index}
          disabled={isAnimating}
          onClick={() => onSelect(index)}
          style={{
            backgroundColor: flavor.theme.glow,
          }}
          className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border-2 transition-[transform,opacity,border-color] duration-300 md:size-12 ${
            activeIndex === index
              ? "scale-110 border-white ring-4 ring-white/20"
              : "border-white/20 opacity-70 hover:opacity-100"
          }`}
        >
          <img
            src={flavor.image}
            alt=""
            className="h-[85%] w-[85%] object-contain"
          />
        </button>
      ))}
      </div>

      <button
        type="button"
        aria-label="Next flavour"
        disabled={isAnimating}
        onClick={onNext}
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white/20 disabled:opacity-50"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default FlavorSelector;
