"use client";

import Link from "next/link";
import { Sparkles, Phone, Mail, MapPin, Facebook, Instagram, Calendar, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Show a selection of popular services for quick navigation
  const popularServices = services.slice(0, 6);

  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 border-t border-beige/10">
      <div className="luxury-container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Brand Info & Newsletter */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="group flex items-center space-x-2">
              <div className="flex items-center justify-center w-9 h-9 rounded-full border border-gold/30 bg-white/5">
                <Sparkles className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-widest text-white uppercase leading-none">
                  V I V E
                </span>
                <span className="text-[8px] tracking-[0.25em] font-sans text-beige uppercase font-semibold leading-none mt-1">
                  Aesthetics & Wellness
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-white/60 leading-relaxed font-sans font-light">
              South Jersey's premier luxury medical spa combining surgical-grade clinical safety with five-star luxury wellness. Empowering your natural confidence.
            </p>

            <div className="flex flex-col space-y-3">
              <h5 className="text-xs font-semibold uppercase tracking-widest text-gold font-sans">
                JOIN THE VIVE VIP CIRCLE
              </h5>
              <p className="text-xs text-white/50">Subscribe to receive exclusive monthly offers and aesthetic updates.</p>
              <form className="flex space-x-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs w-full text-white placeholder-white/30 focus:outline-none focus:border-gold transition-colors font-sans"
                />
                <button
                  type="submit"
                  className="bg-gold text-charcoal text-xs font-bold uppercase px-4 py-2 rounded-full hover:bg-gold-hover transition-colors whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-5 md:pl-8">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold uppercase pb-2 border-b border-white/5">
              Explore
            </h4>
            <ul className="flex flex-col space-y-2.5 text-[13px] text-white/70 font-sans font-light">
              <li>
                <Link href="/" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Meet the Team
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Before & Afters
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Wellness Blog
                </Link>
              </li>
              <li>
                <Link href="/financing" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Financing & Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold hover:translate-x-1 transition-all duration-300 block">
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments Selection */}
          <div className="flex flex-col space-y-5">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold uppercase pb-2 border-b border-white/5">
              Treatments
            </h4>
            <ul className="flex flex-col space-y-2.5 text-[13px] text-white/70 font-sans font-light">
              {popularServices.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="hover:text-gold hover:translate-x-1 transition-all duration-300 flex items-center space-x-1"
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-30" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col space-y-5">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold uppercase pb-2 border-b border-white/5">
              Marlton Clinic
            </h4>
            <ul className="flex flex-col space-y-4 text-[13px] text-white/70 font-sans font-light">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/Tbwc8r1BMVwRco8w9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors leading-relaxed"
                >
                  514 Lippincott Drive<br />
                  Marlton, NJ 08053
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:8569888483" className="hover:text-gold transition-colors">
                  (856) 988-8483
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:info@vivecenter.com" className="hover:text-gold transition-colors">
                  info@vivecenter.com
                </a>
              </li>
              <li className="pt-2">
                <span className="block text-xs uppercase font-semibold text-gold tracking-widest mb-1.5 font-sans">
                  Connect With Us
                </span>
                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com/ViveCenter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full border border-white/10 hover:border-gold flex items-center justify-center hover:text-gold transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/vivecenter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full border border-white/10 hover:border-gold flex items-center justify-center hover:text-gold transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Lower Footer Details (Local SEO & Copyright) */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 space-y-4 md:space-y-0">
          <div className="flex flex-col space-y-1.5 text-center md:text-left">
            <span>&copy; {currentYear} Vive Aesthetics & Wellness. All rights reserved.</span>
            <span className="font-light text-[10px]">
              Serving Marlton, Cherry Hill, Mt. Laurel, Voorhees, Medford, Moorestown, and South Jersey.
            </span>
          </div>
          <div className="flex space-x-6">
            <Link href="/contact" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Accessibility Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
