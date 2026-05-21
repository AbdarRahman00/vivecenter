"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Award,
  ShieldCheck,
  TrendingUp,
  Heart,
  ChevronRight,
  Star,
  Zap,
  Lock,
  Layers,
  Smile,
  Compass,
  ArrowRight,
  Plus,
  Minus,
  Instagram,
  MapPin,
  Calendar
} from "lucide-react";
import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";
import { services } from "@/data/services";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"botox" | "morpheus8" | "lipfillers">("botox");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Animated counters state
  const [stats, setStats] = useState({
    years: 0,
    patients: 0,
    treatments: 0,
    rating: 0
  });

  useEffect(() => {
    // Smooth initial count animation
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(10, Math.floor((10 / steps) * step)),
        patients: Math.min(15000, Math.floor((15000 / steps) * step)),
        treatments: Math.min(45000, Math.floor((45000 / steps) * step)),
        rating: parseFloat(Math.min(4.9, (4.9 / steps) * step).toFixed(1))
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const featuredSlugs = ["botox", "morpheus8", "hydrafacial", "medical-weight-loss", "emsculpt-neo", "laser-hair-removal"];
  const featuredTreatments = services.filter((s) => featuredSlugs.includes(s.slug));

  const toggleFaq = (index: number) => {
    if (faqOpen === index) {
      setFaqOpen(null);
    } else {
      setFaqOpen(index);
    }
  };

  const localFAQs = [
    {
      q: "Where is Vive Aesthetics & Wellness located in Marlton, NJ?",
      a: "Our luxury clinic is located at 514 Lippincott Drive, Marlton, NJ 08053. We are situated in a highly accessible professional park with ample private parking, close to Route 73 and the Promenade at Sagemore."
    },
    {
      q: "Do you offer financing for treatments like Morpheus8 or Dermal Fillers?",
      a: "Yes! We partner with Cherry and CareCredit to offer flexible, budget-friendly payment plans, including 0% interest promotional options. We also offer Vive VIP Monthly Memberships to let you space out your costs and earn constant rewards."
    },
    {
      q: "How do I know which cosmetic treatment is right for my face?",
      a: "Every treatment at Vive begins with a comprehensive, professional diagnostic skin and structural consultation. Our double-board certified clinical specialists utilize modern mapping techniques to construct a custom treatment plan suited exactly to your unique goals and anatomy."
    },
    {
      q: "What is the difference between Botox and Dermal Fillers?",
      a: "Botox is a neuromodulator designed to relax dynamic facial muscles to smooth expression wrinkles (like frown lines and crow's feet). Dermal Fillers are gel formulations (typically hyaluronic acid) designed to restore volume, lift tissues, and contour hollow areas like the cheeks, temples, or lips."
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Marlton, NJ",
      treatment: "Botox & Cheek Fillers",
      rating: 5,
      text: "The absolute best injectors in South Jersey! I was so nervous about looking fake, but my results are incredibly natural. My skin has never looked smoother or more refreshed."
    },
    {
      name: "David K.",
      location: "Cherry Hill, NJ",
      treatment: "Medical Weight Loss",
      rating: 5,
      text: "Under Dr. Rivera's medical guidance on Semaglutide, I have lost 32 pounds in 4 months. The regular clinical check-ins, custom dietary guidelines, and safety support have changed my life."
    },
    {
      name: "Jessica L.",
      location: "Medford, NJ",
      treatment: "Morpheus8 RF Microneedling",
      rating: 5,
      text: "Morpheus8 is magic! The team made me feel completely comfortable with the custom heavy numbing cream. Three sessions in, and my jawline is contoured and my acne scars are 80% gone!"
    }
  ];

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 bg-ivory">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center bg-charcoal text-white overflow-hidden py-24 -mt-[72px] lg:-mt-[88px]">
        {/* Cinematic Backdrop Image Overlay */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2000&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container text-center flex flex-col items-center max-w-4xl">
          {/* Trust Floating Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 mb-6 animate-fade-in">
            <span className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span className="text-[11px] font-sans font-semibold tracking-wider uppercase text-beige">
              4.9★ Rated in Marlton, NJ
            </span>
          </div>

          {/* Elegant Headline */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] animate-fade-up">
            Confidence Begins With<br />
            <span className="gold-text-gradient italic">Expert Care</span>
          </h1>

          {/* Premium Subheadline */}
          <p className="text-base md:text-xl text-white/80 font-sans font-light max-w-2xl leading-relaxed mb-10 animate-fade-up [animation-delay:200ms]">
            South Jersey's premier luxury medical spa combining surgical-grade clinical excellence with five-star wellness to highlight your natural, radiant beauty.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md animate-fade-up [animation-delay:400ms]">
            <Link
              href="/booking"
              className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 shadow-lg text-center flex items-center justify-center space-x-2"
            >
              <span>Book Free Consultation</span>
              <Calendar className="w-4 h-4" />
            </Link>
            <Link
              href="#treatments"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 text-center flex items-center justify-center space-x-2"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>

        {/* Subtle Bottom Glow Grid */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-charcoal to-transparent"></div>
      </section>

      {/* 2. TRUSTED STATS SECTION */}
      <section className="luxury-container -mt-16 relative z-20">
        <div className="glass-panel border border-beige/40 rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-beige/30">
            <div className="flex flex-col justify-center py-4 lg:py-0">
              <span className="font-serif text-4xl md:text-5xl font-bold text-charcoal">{stats.years}+</span>
              <span className="text-[11px] font-sans font-semibold tracking-widest text-taupe uppercase mt-2">Years of Experience</span>
            </div>
            <div className="flex flex-col justify-center py-4 lg:py-0">
              <span className="font-serif text-4xl md:text-5xl font-bold text-charcoal">{stats.patients.toLocaleString()}+</span>
              <span className="text-[11px] font-sans font-semibold tracking-widest text-taupe uppercase mt-2">Happy Patients</span>
            </div>
            <div className="flex flex-col justify-center py-4 lg:py-0 border-t border-beige/30 lg:border-t-0">
              <span className="font-serif text-4xl md:text-5xl font-bold text-charcoal">{stats.treatments.toLocaleString()}+</span>
              <span className="text-[11px] font-sans font-semibold tracking-widest text-taupe uppercase mt-2">Treatments Performed</span>
            </div>
            <div className="flex flex-col justify-center py-4 lg:py-0 border-t border-beige/30 lg:border-t-0">
              <span className="font-serif text-4xl md:text-5xl font-bold text-charcoal">{stats.rating.toFixed(1)}★</span>
              <span className="text-[11px] font-sans font-semibold tracking-widest text-taupe uppercase mt-2">Google Patient Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED TREATMENTS */}
      <section id="treatments" className="luxury-container scroll-mt-24">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Clinical Specialties</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">Featured Treatments</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Experience our top-rated medical-grade aesthetic procedures designed to deliver visible, beautiful transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTreatments.map((item) => (
            <div key={item.slug} className="luxury-card bg-white border border-beige/20 rounded-3xl overflow-hidden shadow-sm flex flex-col h-full group">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-10 glass-panel px-3 py-1 text-[10px] font-semibold tracking-wider uppercase text-charcoal rounded-full">
                  {item.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs text-taupe font-sans font-light leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>
                <div className="pt-4 border-t border-beige/10 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-taupe font-sans">
                    Downtime: **{item.downtime}**
                  </span>
                  <Link
                    href={`/services/${item.slug}`}
                    className="text-xs font-semibold text-gold hover:text-gold-hover flex items-center space-x-1 transition-colors"
                  >
                    <span>View treatment</span>
                    <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ABOUT VIVE SECTION */}
      <section className="bg-charcoal text-white py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200&auto=format&fit=crop')" }}></div>
        <div className="luxury-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Split Cover */}
          <div className="lg:col-span-6 relative aspect-[4/5] md:aspect-[3/2] lg:aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop"
              alt="Vive Aesthetics Treatment Room"
              className="w-full h-full object-cover"
            />
            {/* Embedded Quote overlay */}
            <div className="absolute bottom-6 left-6 right-6 glass-panel-dark border border-white/5 rounded-2xl p-6">
              <p className="text-sm font-sans font-light italic text-white/90 leading-relaxed mb-3">
                "Our philosophy is simple: we provide surgical-grade medical precision inside a peaceful, elegant wellness ecosystem, ensuring outcomes that look soft, balanced, and beautifully you."
              </p>
              <span className="text-xs font-semibold uppercase tracking-wider text-gold font-sans block">
                — Dr. Albert Rivera, Clinical Lead
              </span>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6 lg:pl-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">
              The Premier Experience
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
              Surgical-Grade Precision Meets Five-Star Luxury
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed">
              At **Vive Aesthetics & Wellness**, we represent a new era of aesthetic medicine. Founded by medical innovators and double-board-certified specialists, we avoid generic injection maps and trend-based templates. We prioritize custom-tailored care designed directly for your unique facial anatomy.
            </p>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed">
              We leverage premium clinical equipment (including FDA-cleared Morpheus8 RF Microneedling, Emsculpt Neo, and VI Peels) to ensure every treatment is performed under strict medical-grade safety standards, delivering gorgeous, long-lasting rejuvenation.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 text-sm font-sans font-semibold">
              <div className="flex items-center space-x-3 text-white/90">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Award className="w-5 h-5" />
                </div>
                <span>Double-Board Certified</span>
              </div>
              <div className="flex items-center space-x-3 text-white/90">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span>Medical-Grade Trust</span>
              </div>
            </div>

            <div className="pt-8">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
              >
                <span>Read Our Full Story</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          
        </div>
      </section>

      {/* 5. WHY CHOOSE VIVE */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Our Philosophy</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">Why Choose Vive</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Every decision we make, technology we invest in, and technique we employ is focused on providing South Jersey's premium aesthetic experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Award className="w-6 h-6" />,
              title: "Expert Providers",
              desc: "Every procedure is executed by highly skilled clinical injectors and licensed medical aestheticians under rigorous supervision."
            },
            {
              icon: <Compass className="w-6 h-6" />,
              title: "Personalized Plans",
              desc: "No formulas or cookie-cutter templates. We analyze your skin, profile symmetry, and volume to draft a bespoke treatment map."
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Modern Technology",
              desc: "We invest heavily in the latest FDA-cleared aesthetic hardware like Morpheus8 and CoolSculpting Elite for superior outcomes."
            },
            {
              icon: <Smile className="w-6 h-6" />,
              title: "Natural Results",
              desc: "We specialize in the art of dynamic preservation. You will look completely natural, well-rested, and rejuvenated."
            },
            {
              icon: <Layers className="w-6 h-6" />,
              title: "Comfortable Environment",
              desc: "We combine high-end luxury interiors with relaxing wellness protocols to deliver an absolute five-star treatment experience."
            },
            {
              icon: <ShieldCheck className="w-6 h-6" />,
              title: "Trusted Reputation",
              desc: "Hundreds of five-star reviews, dynamic results, and deep patient relationships throughout Marlton and South Jersey."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-beige/25 rounded-3xl p-8 shadow-sm flex flex-col space-y-4 hover:border-gold/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">{item.title}</h3>
              <p className="text-xs text-taupe font-sans font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. BEFORE & AFTER GALLERY */}
      <section className="bg-white py-24 md:py-32 border-y border-beige/20">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Text details column */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Real Patient Results</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal leading-tight">
                Stunning Transformations
              </h2>
              <div className="h-0.5 w-12 bg-gold"></div>
              <p className="text-sm text-taupe font-sans font-light leading-relaxed">
                Browse our interactive showcase of actual Vive patients. Slide the interactive handle to view the precise change between the baseline dynamic state and the post-treatment result.
              </p>
              
              {/* Custom Tabs */}
              <div className="flex flex-col space-y-3 pt-6 font-sans text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("botox")}
                  className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                    activeTab === "botox"
                      ? "border-gold bg-gold/5 text-gold"
                      : "border-beige/30 hover:border-beige text-charcoal"
                  }`}
                >
                  <span>Botox - Forehead Smoothing</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab("morpheus8")}
                  className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                    activeTab === "morpheus8"
                      ? "border-gold bg-gold/5 text-gold"
                      : "border-beige/30 hover:border-beige text-charcoal"
                  }`}
                >
                  <span>Morpheus8 - Jawline Contouring</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab("lipfillers")}
                  className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                    activeTab === "lipfillers"
                      ? "border-gold bg-gold/5 text-gold"
                      : "border-beige/30 hover:border-beige text-charcoal"
                  }`}
                >
                  <span>Lip Fillers - Natural Definition</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-4">
                <Link
                  href="/gallery"
                  className="text-xs font-bold uppercase tracking-widest text-charcoal hover:text-gold flex items-center space-x-1.5 transition-colors"
                >
                  <span>View Full Results Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Slider Showcase column */}
            <div className="lg:col-span-7 flex justify-center">
              {activeTab === "botox" && (
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop"
                  afterImage="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop"
                  caption="Individual smoothing results 14 days after custom Botox Cosmetic injections. Individual results may vary."
                />
              )}
              {activeTab === "morpheus8" && (
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1000&auto=format&fit=crop"
                  afterImage="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop"
                  caption="Structural jawline tightening and scar reduction after 3 sessions of Morpheus8 RF Microneedling."
                />
              )}
              {activeTab === "lipfillers" && (
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop"
                  afterImage="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1000&auto=format&fit=crop"
                  caption="Subtle, soft volume augmentation of the lips using a premium hyaluronic acid filler."
                />
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Patient Feedback</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">Reviews From Our Community</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Read authentic clinical experiences shared directly by patients who have completed skin, facial, or body contouring treatments at Vive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white border border-beige/20 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-6 luxury-card">
              <div className="space-y-4">
                <div className="flex text-gold">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-taupe leading-relaxed font-sans font-light italic">
                  "{t.text}"
                </p>
              </div>
              <div className="pt-4 border-t border-beige/10 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-charcoal">{t.name}</span>
                  <span className="text-[10px] text-taupe font-sans">{t.location}</span>
                </div>
                <span className="glass-panel px-3 py-1 text-[9px] font-bold text-gold uppercase rounded-full">
                  {t.treatment}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FINANCING / MEMBERSHIP CTA */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop')" }}></div>
          
          <div className="relative z-10 flex flex-col space-y-4 lg:max-w-2xl">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">VIP Access & Financing</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              Flexible Payments for Your Dream Aesthetics
            </h2>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed">
              We believe financial options should never stand in the way of your confidence. We proudly partner with **Cherry** and **CareCredit** to offer customized payment plans with terms ranging from 3 to 24 months, including interest-free promotional terms.
            </p>
            <div className="flex flex-wrap gap-6 pt-4 text-xs font-semibold text-white/90">
              <span className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Instant Pre-approval (no hard credit inquiry)</span>
              </span>
              <span className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>Plans starting as low as $50/month</span>
              </span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col space-y-4 shrink-0 w-full lg:w-auto">
            <Link
              href="/financing"
              className="w-full lg:w-56 px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal text-center text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
            >
              <span>Explore Plans</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full lg:w-56 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white text-center text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300"
            >
              <span>Contact Billing</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM FEED SECTION */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Follow Our Journey</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal flex items-center space-x-2">
            <span>Instagram Showcase</span>
          </h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Follow our verified profile <a href="https://www.instagram.com/vivecenter" target="_blank" rel="noopener noreferrer" className="text-gold font-semibold underline">@vivecenter</a> for daily aesthetic updates, injector educational content, and exclusive seasonal promotions in Marlton, NJ.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
              desc: "Flawless Botox results smoothing forehead wrinkles. #botox #marltonmedspa"
            },
            {
              img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
              desc: "Injecting Lip Fillers utilizing advanced border definition. #restylanekysse"
            },
            {
              img: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=600&auto=format&fit=crop",
              desc: "A client glowing post-Signature Hydrafacial treatment. #redcarpetglow #hydrafacial"
            },
            {
              img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop",
              desc: "Deep skin remodeling using Morpheus8 RF microneedling. #morpheus8nj"
            }
          ].map((item, idx) => (
            <a
              key={idx}
              href="https://www.instagram.com/vivecenter"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden rounded-2xl group border border-beige/20 shadow-sm block"
            >
              <img
                src={item.img}
                alt="Instagram replica"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <div className="text-center flex flex-col items-center space-y-2 text-white">
                  <Instagram className="w-6 h-6 text-gold" />
                  <p className="text-[10px] font-sans font-light leading-relaxed max-w-[150px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="luxury-container scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Expert Answers</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">
              Frequently Asked Questions
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              Find answers to the most common questions regarding clinical protocols, payment structures, and our customized aesthetic solutions in South Jersey.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="text-xs font-bold uppercase tracking-widest text-charcoal hover:text-gold flex items-center space-x-1.5 transition-colors"
              >
                <span>Have a Specific Question? Contact Us</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Accordion column */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {localFAQs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-beige/25 rounded-2xl p-6 transition-all duration-300 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between text-left font-serif text-base font-bold text-charcoal"
                >
                  <span>{faq.q}</span>
                  {faqOpen === idx ? (
                    <Minus className="w-4 h-4 text-gold shrink-0 ml-4" />
                  ) : (
                    <Plus className="w-4 h-4 text-taupe shrink-0 ml-4" />
                  )}
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    faqOpen === idx ? "mt-4 max-h-48 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="text-xs text-taupe font-sans font-light leading-relaxed border-t border-beige/10 pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. FINAL CTA SECTION */}
      <section className="luxury-container pb-24 md:pb-32">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop')" }}></div>
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Begin Your Skin Journey</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Start Your Transformation Today
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed max-w-lg">
              Book a complimentary diagnostic mapping consultation at our luxury clinic in Marlton, NJ. Let us help you unveil your most radiant, confident self.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center pt-6 max-w-md">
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
            
            <span className="block text-[10px] text-white/40 font-sans pt-4">
              Need assistance? Call us directly: <a href="tel:8569888483" className="hover:text-gold transition-colors font-semibold">(856) 988-8483</a>
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
