"use client";

import { useState } from "react";
import { Sparkles, Calendar, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "injectables" | "skin" | "body">("all");

  const results = [
    {
      title: "Botox - Forehead Smoothing",
      category: "injectables",
      before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
      caption: "Remarkable smoothing of dynanic forehead lines 14 days after custom Botox Cosmetic injections. Individual muscle dynamics were preserved for a natural, expressive look."
    },
    {
      title: "Morpheus8 - Jawline Contouring",
      category: "skin",
      before: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1000&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop",
      caption: "Jawline skin tightening and texture refinement after 3 fractional radiofrequency microneedling sessions. Collagen synthesis remodeling jowling fat."
    },
    {
      title: "Lip Fillers - Proportions",
      category: "injectables",
      before: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1000&auto=format&fit=crop",
      caption: "Soft volume and proportion enhancement of lips using hyaluronic acid filler. Focused on correcting dynamic asymmetry and creating pillowy contours."
    },
    {
      title: "Emsculpt Neo - Core Contouring",
      category: "body",
      before: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop",
      caption: "Abdominal fat reduction and core muscle strengthening after a standard protocol of 4 Emsculpt Neo sessions (HIFEM+ and RF energies)."
    }
  ];

  const filteredResults = filter === "all" ? results : results.filter((r) => r.category === filter);

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-20 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            Real Transformations
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Before & After Results
          </h1>
          <p className="text-sm md:text-lg text-white/80 font-sans font-light max-w-2xl leading-relaxed">
            Proof is in our results. Inspect our catalog of real patients using custom aesthetic mappings. Drag the slider handles left and right to compare dynamic shifts.
          </p>
        </div>
      </section>

      {/* 2. GALLERY SHOWCASE WITH FILTERS */}
      <section className="luxury-container space-y-16">
        
        {/* Filters control bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-beige/30 pb-6 max-w-2xl mx-auto font-sans text-xs font-semibold uppercase tracking-wider">
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
              filter === "all" ? "bg-charcoal text-white shadow-sm" : "border border-beige text-taupe hover:text-charcoal"
            }`}
          >
            All Results
          </button>
          <button
            onClick={() => setFilter("injectables")}
            className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
              filter === "injectables" ? "bg-charcoal text-white shadow-sm" : "border border-beige text-taupe hover:text-charcoal"
            }`}
          >
            Injectables
          </button>
          <button
            onClick={() => setFilter("skin")}
            className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
              filter === "skin" ? "bg-charcoal text-white shadow-sm" : "border border-beige text-taupe hover:text-charcoal"
            }`}
          >
            Skin Rejuvenation
          </button>
          <button
            onClick={() => setFilter("body")}
            className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
              filter === "body" ? "bg-charcoal text-white shadow-sm" : "border border-beige text-taupe hover:text-charcoal"
            }`}
          >
            Body Contouring
          </button>
        </div>

        {/* Gallery grid of sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {filteredResults.map((item, idx) => (
            <div key={idx} className="flex flex-col space-y-6 bg-white border border-beige/25 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-beige/10 pb-3">
                <h3 className="font-serif text-lg font-bold text-charcoal">{item.title}</h3>
                <span className="glass-panel px-3 py-1 text-[9px] font-bold text-gold uppercase rounded-full">
                  {item.category}
                </span>
              </div>
              
              <BeforeAfterSlider
                beforeImage={item.before}
                afterImage={item.after}
                caption={item.caption}
              />
            </div>
          ))}
        </div>

      </section>

      {/* 3. TRUST WARRANTY */}
      <section className="luxury-container">
        <div className="bg-white border border-beige/35 rounded-3xl p-8 md:p-12 shadow-sm text-center max-w-3xl mx-auto flex flex-col items-center space-y-6">
          <ShieldCheck className="w-12 h-12 text-gold" />
          <h3 className="font-serif text-2xl font-bold text-charcoal">Medical Integrity & Privacy</h3>
          <p className="text-xs text-taupe font-sans font-light leading-relaxed max-w-xl">
            At Vive, we hold our patients' digital and medical privacy under strict clinical standards. Every photo displayed is with explicit, written HIPAA-compliant patient consent. We do not digitally alter, edit, blur, or exaggerate dynamic facial changes.
          </p>
        </div>
      </section>

      {/* 4. FINAL CTA BANNER */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop')" }}></div>
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Your Turn to Glow</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Begin Your Rejuvenation
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed max-w-lg">
              Unlock your natural symmetry and smooth dynamics today. Schedule your complimentary consultation.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
              <Link
                href="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 shadow-lg text-center"
              >
                Book Appointment
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 text-center"
              >
                Visit Clinic
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
