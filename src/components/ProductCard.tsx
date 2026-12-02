
import { ArrowUpRight } from "lucide-react";
import type { Flavor } from "../types/flavour";

interface ProductCardProps {
  flavor: Flavor;
}

const ProductCard = ({ flavor }: ProductCardProps) => {
  return (
    <article className="menu-card group relative">

      {/* Product Image Container */}
      <div
        style={{
          backgroundColor: flavor.theme.background,
        }}
        className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-[28px]"
      >
        {/* Background Glow */}
        <div
          style={{
            backgroundColor: flavor.theme.glow,
          }}
          className="absolute h-52 w-52 rounded-full opacity-60 blur-[70px]"
        />

        {/* Background Typography */}
        <span className="absolute select-none text-[65px] font-black tracking-tighter text-white/10">
          {flavor.backgroundText}
        </span>

        {/* Product Number */}
        <span className="absolute top-5 left-5 text-xs tracking-widest text-white/70">
          {String(flavor.id).padStart(2, "0")}
        </span>

        {/* Product Image */}
        <img
          src={flavor.image}
          alt={`${flavor.name} ${flavor.subtitle}`}
          loading="lazy"
          className="relative z-10 h-[80%] w-[65%] object-contain drop-shadow-2xl transition-transform duration-700 ease-out group-hover:-rotate-6"
        />

        {/* Floating Ingredients */}
        {flavor.ingredients.map((image, index) => (
          <img
            key={index}
            src={image}
            alt=""
            loading="lazy"
            className={`absolute z-20 w-16 object-contain transition-transform duration-700 group-hover:rotate-12 ${
              index % 2 === 0
                ? "top-12 right-5"
                : "bottom-10 left-5"
            }`}
          />
        ))}
      </div>

      {/* Product Details */}
      <div className="flex items-center justify-between pt-5">
        <div>
          <h3 className="text-xl font-bold text-chocolate">
            {flavor.name} {flavor.subtitle}
          </h3>

          <p className="mt-2 text-sm text-mocha">
            {flavor.servingSize ?? "350 ML"} · Signature Collection
          </p>
        </div>

        <span className="text-xl font-bold text-chocolate">
          ₹{flavor.price}
        </span>
      </div>

      {/* Explore Button */}
      <a
        href="#home"
        className="mt-5 flex w-full items-center justify-between rounded-full border border-chocolate/20 px-5 py-3 text-sm font-medium text-chocolate transition-colors hover:bg-chocolate hover:text-cream"
      >
        {flavor.category === "food" ? "Explore Treat" : "Explore Drink"}
        <ArrowUpRight size={18} />
      </a>
    </article>
  );
};

export default ProductCard;
