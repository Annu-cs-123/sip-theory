
import { ArrowUpRight, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="overflow-hidden bg-chocolate px-6 pt-20 pb-8 text-cream md:px-16">
      <div className="grid gap-12 md:grid-cols-2">

        <div>
          <p className="mb-5 text-xs tracking-[0.3em] text-caramel uppercase">
            Your daily dose of happiness
          </p>

          <h2 className="text-5xl font-black tracking-tighter md:text-7xl">
            Life happens.
            <br />

            <span className="font-serif font-normal italic text-caramel">
              Sip happens.
            </span>
          </h2>

          <a
            href="#flavours"
            className="mt-8 inline-flex items-center gap-4 rounded-full bg-cream px-7 py-4 text-sm font-semibold text-chocolate"
          >
            Explore Menu
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <a href="#home">Home</a>
          <a href="#flavours">Flavours</a>
          <a href="#about">Our Story</a>

          <a
            href="#home"
            aria-label="Back to top"
            className="mt-5 flex size-12 items-center justify-center rounded-full border border-cream/30"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>

      <div className="mt-16 select-none whitespace-nowrap text-[16vw] leading-none font-black tracking-[-0.08em] text-cream/10">
        SIP THEORY.
      </div>

      <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/50">
        <span>
          © {new Date().getFullYear()} Sip Theory.
        </span>

        <span>
          Every sip tells a story.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
