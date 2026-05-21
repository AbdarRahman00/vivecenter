"use client";


import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Sparkles, Phone, Calendar } from "lucide-react";
import { services } from "@/data/services";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Check if current page features a dark cinematic hero overlay at the top
  // If pathname is null (SSR or initial load), default to true to ensure logo/text are visible on the home page hero
  const hasDarkHero = !pathname || 
    pathname === "/" || 
    pathname === "/about" || 
    pathname === "/financing" || 
    pathname === "/gallery" || 
    pathname.startsWith("/blog") || 
    pathname.startsWith("/services");

  // If we haven't scrolled yet AND the page has a dark hero, we should render light text/elements for optimal contrast
  const isNavbarLight = !scrolled && hasDarkHero;

  const linkColorClass = isNavbarLight
    ? "text-white/90 hover:text-gold"
    : "text-charcoal/80 hover:text-gold";

  const phoneColorClass = isNavbarLight
    ? "text-white/80 hover:text-gold"
    : "text-taupe hover:text-gold";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Group services by category for an elegant multi-column mega dropdown
  const categories = {
    "Injectables": services.filter((s) => s.category === "Injectables"),
    "Skin Rejuvenation": services.filter((s) => s.category === "Skin Rejuvenation"),
    "Body Contouring": services.filter((s) => s.category === "Body Contouring"),
    "Wellness & Therapy": services.filter((s) => s.category === "Wellness & Therapy"),
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Financing", href: "/financing" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/80 backdrop-blur-md border-b border-beige/20 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="luxury-container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center space-x-2">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-gold/30 bg-white/50 transition-all duration-500 group-hover:border-gold">
            <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-xl md:text-2xl font-bold tracking-widest uppercase leading-none transition-colors duration-300 ${isNavbarLight ? "text-white" : "text-charcoal"}`}>
              V I V E
            </span>
            <span className={`text-[9px] tracking-[0.25em] font-sans uppercase font-semibold leading-none mt-1 transition-colors duration-300 ${isNavbarLight ? "text-beige/80" : "text-taupe"}`}>
              Aesthetics & Wellness
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 font-sans text-sm font-medium">
          <Link
            href="/"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/" ? "text-gold font-semibold" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/about" ? "text-gold font-semibold" : ""
            }`}
          >
            About
          </Link>

          {/* Services Megamenu Trigger */}
          <div
            className="relative group"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={`flex items-center space-x-1 cursor-pointer transition-colors duration-300 ${linkColorClass} ${
                pathname?.startsWith("/services") ? "text-gold font-semibold" : ""
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Mega Dropdown Menu */}
            <div
              className={`absolute top-full -left-1/2 md:-left-96 w-[780px] bg-white border border-beige/20 shadow-2xl rounded-2xl p-6 transition-all duration-300 origin-top mt-2 ${
                dropdownOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="grid grid-cols-4 gap-6">
                {Object.entries(categories).map(([catName, items]) => (
                  <div key={catName} className="flex flex-col space-y-3">
                    <h4 className="font-serif text-[13px] font-bold text-gold tracking-widest uppercase border-b border-beige/10 pb-2">
                      {catName}
                    </h4>
                    <ul className="flex flex-col space-y-2 text-[13px] text-charcoal/70">
                      {items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/services/${item.slug}`}
                            className={`block hover:text-gold hover:translate-x-1 transition-all duration-300 ${
                              pathname === `/services/${item.slug}` ? "text-gold font-semibold" : ""
                            }`}
                          >
                            {item.title.replace(" Cosmetic", "").replace(" Injections", "").replace(" Elite", "").replace(" RF Microneedling", "").replace(" Therapy", "")}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-beige/10 flex items-center justify-between text-xs text-taupe">
                <span>Looking for bespoke recommendations?</span>
                <Link
                  href="/booking"
                  className="font-bold text-gold hover:text-gold-hover flex items-center space-x-1"
                >
                  <span>Take Our Assessment</span>
                  <Sparkles className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/gallery"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/gallery" ? "text-gold font-semibold" : ""
            }`}
          >
            Gallery
          </Link>
          <Link
            href="/blog"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/blog" ? "text-gold font-semibold" : ""
            }`}
          >
            Blog
          </Link>
          <Link
            href="/financing"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/financing" ? "text-gold font-semibold" : ""
            }`}
          >
            Financing
          </Link>
          <Link
            href="/contact"
            className={`transition-colors duration-300 ${linkColorClass} ${
              pathname === "/contact" ? "text-gold font-semibold" : ""
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:8569888483"
            className={`flex items-center space-x-2 text-sm transition-colors duration-300 font-medium ${phoneColorClass}`}
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>(856) 988-8483</span>
          </a>
          <Link
            href="/booking"
            className={`relative px-6 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-500 shadow-md flex items-center space-x-2 group overflow-hidden ${
              isNavbarLight
                ? "bg-white text-charcoal hover:bg-gold hover:text-charcoal border border-white/10"
                : "bg-charcoal text-white hover:bg-gold hover:text-charcoal border border-charcoal/10"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="relative z-10">Book Appointment</span>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          className={`lg:hidden p-2 transition-colors duration-300 ${isNavbarLight ? "text-white" : "text-charcoal"} hover:text-gold`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Panel */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] z-40 w-full bg-ivory backdrop-blur-lg border-t border-beige/10 transition-all duration-500 transform ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="luxury-container py-8 flex flex-col h-[calc(100vh-72px)] overflow-y-auto justify-between pb-16">
          <nav className="flex flex-col space-y-6 text-lg font-medium text-charcoal/90 font-serif">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`border-b border-beige/10 pb-2 hover:text-gold ${
                  pathname === link.href ? "text-gold font-semibold" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Services Collapse */}
            <div className="flex flex-col">
              <span className="font-serif text-lg border-b border-beige/10 pb-2 text-taupe uppercase tracking-widest text-[13px] font-bold">
                Our Services
              </span>
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 pt-4 text-sm font-sans font-medium text-charcoal/80">
                {services.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={() => setIsOpen(false)}
                    className={`hover:text-gold ${
                      pathname === `/services/${item.slug}` ? "text-gold font-semibold" : ""
                    }`}
                  >
                    {item.title.replace(" Cosmetic", "").replace(" Injections", "").replace(" Elite", "").replace(" RF Microneedling", "").replace(" Therapy", "")}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="flex flex-col space-y-4 pt-6 border-t border-beige/25">
            <a
              href="tel:8569888483"
              className="flex items-center justify-center space-x-2 py-3 rounded-full border border-beige/50 text-sm font-semibold text-charcoal hover:bg-white transition-all"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>(856) 988-8483</span>
            </a>
            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 py-3.5 rounded-full bg-charcoal text-white hover:bg-gold text-sm font-semibold uppercase tracking-widest transition-all shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
