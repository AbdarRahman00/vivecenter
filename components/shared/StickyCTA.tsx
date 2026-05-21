"use client";

import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-beige/20 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] lg:hidden transition-transform duration-300">
      <div className="grid grid-cols-2 gap-2 p-3 luxury-container">
        
        {/* Click to Call */}
        <a
          href="tel:8569888483"
          className="flex items-center justify-center space-x-2 py-3 rounded-full border border-beige bg-ivory text-xs font-semibold text-charcoal hover:bg-beige/10 uppercase tracking-widest transition-all"
        >
          <Phone className="w-3.5 h-3.5 text-gold animate-bounce" />
          <span>Call Clinic</span>
        </a>

        {/* Book Appointment */}
        <Link
          href="/booking"
          className="flex items-center justify-center space-x-2 py-3 rounded-full bg-charcoal text-white text-xs font-semibold hover:bg-gold uppercase tracking-widest transition-all shadow-[0_4px_12px_rgba(17,24,39,0.15)]"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Now</span>
        </Link>
        
      </div>
    </div>
  );
}
