
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Flavours", href: "#flavours" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav className="flex items-center justify-between px-6 py-6 md:px-16">

        {/* Brand Logo */}
        <a
          href="#home"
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
          className="text-cream md:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="mx-4 flex flex-col gap-6 rounded-2xl border border-cream/10 bg-chocolate p-8 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg text-cream hover:text-caramel"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
