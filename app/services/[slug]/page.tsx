"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Sparkles,
  CheckCircle,
  HelpCircle,
  Clock,
  Activity,
  Calendar,
  Layers,
  Star,
  Users,
  Compass,
  ArrowLeft,
  ChevronRight,
  Plus,
  Minus
} from "lucide-react";
import { services } from "@/data/services";
import BeforeAfterSlider from "@/components/shared/BeforeAfterSlider";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ServicePage({ params }: PageProps) {
  const { slug } = use(params);
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (faqOpen === index) {
      setFaqOpen(null);
    } else {
      setFaqOpen(index);
    }
  };

  // Localized SEO H1 text
  const localizedTitle = `${service.title} in Marlton, NJ`;

  // Default reviews for services if they don't have custom ones
  const defaultReviews = [
    {
      name: "Elizabeth R.",
      location: "Marlton, NJ",
      text: `Absolute five-star treatment at Vive. The team is professional, the space is gorgeous, and my results are exactly what I wanted. I wouldn't trust anyone else in South Jersey!`
    },
    {
      name: "Marcus V.",
      location: "Cherry Hill, NJ",
      text: `Every treatment is perfectly calibrated. They mapped my facial structure beforehand to make sure everything stayed symmetric. Highly recommend!`
    }
  ];

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-24 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url('${service.heroImage}')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-gold hover:text-white transition-colors mb-6 font-sans self-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Treatments</span>
          </Link>

          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            {service.category}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            {localizedTitle}
          </h1>
          <p className="text-sm md:text-lg text-white/80 font-sans font-light max-w-2xl leading-relaxed">
            {service.fullDescription}
          </p>
        </div>
      </section>

      {/* FAST-FACTS INFO BAR */}
      <section className="luxury-container -mt-20 relative z-20">
        <div className="glass-panel border border-beige/40 rounded-3xl p-6 md:p-8 shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-beige/30">
            <div className="flex flex-col justify-center py-2 lg:py-0">
              <span className="text-[10px] font-sans font-bold tracking-wider text-taupe uppercase mb-1 flex items-center justify-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-gold" />
                <span>Session Duration</span>
              </span>
              <span className="font-serif text-base font-bold text-charcoal">{service.duration}</span>
            </div>
            <div className="flex flex-col justify-center py-2 lg:py-0">
              <span className="text-[10px] font-sans font-bold tracking-wider text-taupe uppercase mb-1 flex items-center justify-center space-x-1.5">
                <Activity className="w-3.5 h-3.5 text-gold" />
                <span>Expected Downtime</span>
              </span>
              <span className="font-serif text-base font-bold text-charcoal">{service.downtime}</span>
            </div>
            <div className="flex flex-col justify-center py-2 lg:py-0 border-t border-beige/30 lg:border-t-0">
              <span className="text-[10px] font-sans font-bold tracking-wider text-taupe uppercase mb-1 flex items-center justify-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>Results Last</span>
              </span>
              <span className="font-serif text-base font-bold text-charcoal">{service.resultsDuration}</span>
            </div>
            <div className="flex flex-col justify-center py-2 lg:py-0 border-t border-beige/30 lg:border-t-0">
              <span className="text-[10px] font-sans font-bold tracking-wider text-taupe uppercase mb-1 flex items-center justify-center space-x-1.5">
                <Layers className="w-3.5 h-3.5 text-gold" />
                <span>Pricing Estimate</span>
              </span>
              <span className="font-serif text-base font-bold text-charcoal">{service.costRange}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BENEFITS SECTION */}
      <section className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* visual side card */}
          <div className="lg:col-span-6 relative aspect-square md:aspect-[3/2] lg:aspect-square rounded-3xl overflow-hidden border border-beige/30 shadow-md">
            <img
              src={service.heroImage}
              alt="Treatment session details"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
          </div>

          {/* list of benefits */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">
              Clinical Advantages
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
              Key Benefits of {service.title}
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            
            <ul className="flex flex-col space-y-4 pt-4">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-taupe leading-relaxed">
                  <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="font-sans font-light">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* 3. WHO IT IS FOR & AREAS */}
      <section className="bg-white py-24 md:py-32 border-y border-beige/20">
        <div className="luxury-container grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Candidates Column */}
          <div className="flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Is This Right For You?</span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">Ideal Candidates</h3>
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              This treatment is highly effective when customized. You may be an excellent candidate if you meet these concerns:
            </p>
            <div className="grid grid-cols-1 gap-4 pt-4">
              {service.whoItIsFor.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 bg-ivory/60 border border-beige/10 p-4 rounded-xl">
                  <Users className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-xs font-semibold text-charcoal font-sans">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Treatment Areas Column */}
          <div className="flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Target Applications</span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">Common Treatment Areas</h3>
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              We apply clinical expertise to contour and smooth the following structural areas of the face and body:
            </p>
            <div className="grid grid-cols-2 gap-3 pt-4 text-xs font-semibold font-sans">
              {service.treatmentAreas.map((area, idx) => (
                <div key={idx} className="border border-beige/30 p-3 rounded-lg flex items-center space-x-2 text-charcoal">
                  <Compass className="w-4 h-4 text-gold" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. TREATMENT PROCESS */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">What To Expect</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">The Treatment Process</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Your safety and results are guided by a systematic clinical sequence. Here is how your appointment unfolds:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {service.processSteps.map((step, idx) => (
            <div key={idx} className="bg-white border border-beige/25 rounded-2xl p-6 shadow-sm flex flex-col space-y-4 relative">
              <span className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-gold text-charcoal font-serif font-bold text-base flex items-center justify-center border border-white shadow-md">
                {idx + 1}
              </span>
              <h4 className="font-serif text-base font-bold text-charcoal pt-2">Step {idx + 1}</h4>
              <p className="text-xs text-taupe font-sans font-light leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BEFORE & AFTER GALLERY SHOWCASE (IF APPLICABLE) */}
      {service.beforeAfterImages && service.beforeAfterImages.length > 0 && (
        <section className="bg-white py-24 md:py-32 border-y border-beige/20">
          <div className="luxury-container max-w-4xl flex flex-col items-center space-y-8">
            <div className="text-center space-y-4">
              <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Real Evidence</span>
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">Before & After Showcase</h3>
              <p className="text-xs text-taupe font-sans font-light max-w-md mx-auto leading-relaxed">
                Drag the interactive slider handle left and right to inspect the precise facial contouring results achieved at Vive.
              </p>
            </div>
            
            <div className="w-full max-w-2xl">
              {service.beforeAfterImages.map((img, idx) => (
                <BeforeAfterSlider
                  key={idx}
                  beforeImage={img.before}
                  afterImage={img.after}
                  caption={img.caption}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. FAQ SECTION */}
      {service.faq && service.faq.length > 0 && (
        <section className="luxury-container scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase font-semibold">Treatment Education</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal leading-tight">
                Frequently Asked Questions
              </h2>
              <div className="h-0.5 w-12 bg-gold"></div>
              <p className="text-sm text-taupe font-sans font-light leading-relaxed">
                We advocate for complete patient transparency. Explore detailed answers regarding clinical protocols, preparation guidelines, and recovery.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-4">
              {service.faq.map((item, idx) => (
                <div key={idx} className="bg-white border border-beige/25 rounded-2xl p-6 transition-all duration-300 shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left font-serif text-base font-bold text-charcoal"
                  >
                    <span>{item.question}</span>
                    {faqOpen === idx ? (
                      <Minus className="w-4 h-4 text-gold shrink-0 ml-4" />
                    ) : (
                      <Plus className="w-4 h-4 text-taupe shrink-0 ml-4" />
                    )}
                  </button>
                  <div className={`transition-all duration-500 ease-in-out ${faqOpen === idx ? "mt-4 max-h-48 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}>
                    <p className="text-xs text-taupe font-sans font-light leading-relaxed border-t border-beige/10 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 7. LOCALIZED REVIEWS */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Real Reviews</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">What Patients Say</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {defaultReviews.map((r, idx) => (
            <div key={idx} className="bg-white border border-beige/20 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-4">
              <p className="text-xs text-taupe leading-relaxed font-sans font-light italic">
                "{r.text}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-beige/10">
                <span className="text-sm font-semibold text-charcoal">{r.name}</span>
                <span className="text-[10px] text-taupe font-sans">{r.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('${service.heroImage}')` }}></div>
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Bespoke Aesthetic Plan</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Begin Your Rejuvenation
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed max-w-lg">
              Book your diagnostic clinical mapping assessment for **{service.title}** at our premium Marlton, NJ wellness suite.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center pt-6 max-w-md">
              <Link
                href="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 shadow-lg text-center"
              >
                Schedule Treatment
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 text-center"
              >
                Ask a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
