import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

gsap.registerPlugin(useGSAP);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Flavours", href: "#flavours" },
    { label: "About", href: "#about" },
  ];

  useGSAP(
    () => {
      if (!isOpen || !mobileMenuRef.current) return;

      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );

      gsap.fromTo(
        ".mobile-nav-item",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.08,
          ease: "power3.out",
        }
      );
    },
    { dependencies: [isOpen], scope: mobileMenuRef }
  );

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 md:px-16">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-3xl font-black leading-[0.85] tracking-tighter text-cream"
        >
          SIP
          <br />
          THEORY.
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-cream transition-colors hover:text-caramel"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Order Button */}
        <a
          href="#flavours"
          className="hidden items-center gap-2 rounded-full border border-cream/40 px-6 py-3 text-sm text-cream transition-colors hover:bg-cream hover:text-chocolate md:flex"
        >
          Explore Menu
          <ArrowUpRight size={18} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:bg-cream/10 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Full-Height Navigation Overlay */}
      {isOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className="fixed inset-0 z-40 flex h-dvh flex-col justify-between bg-chocolate/95 px-6 pt-32 pb-12 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item group flex items-baseline justify-between border-b border-cream/10 pb-5 text-4xl font-bold tracking-tight text-cream transition-colors hover:text-caramel"
              >
                <span>{link.label}</span>
                <span className="text-sm font-normal text-caramel/70">
                  0{index + 1}
                </span>
              </a>
            ))}
          </div>

          <div className="mobile-nav-item flex flex-col gap-6">
            <a
              href="#flavours"
              onClick={() => setIsOpen(false)}
              className="inline-flex w-full items-center justify-between rounded-full bg-cream px-7 py-4 text-base font-semibold text-chocolate transition-colors hover:bg-caramel"
            >
              <span>Explore Menu</span>
              <ArrowUpRight size={20} />
            </a>
            <p className="text-xs text-cream/60">
              Crafted with care. Every sip tells a story.
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
