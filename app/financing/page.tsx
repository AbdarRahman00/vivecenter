"use client";

import { useState } from "react";
import { Sparkles, ShieldCheck, CreditCard, ChevronRight, Check, Heart, ArrowRight, DollarSign } from "lucide-react";
import Link from "next/link";

export default function FinancingPage() {
  const [estimatedCost, setEstimatedCost] = useState("1000");
  const [termMonths, setTermMonths] = useState("12");
  const [monthlyPayment, setMonthlyPayment] = useState<number>(83.33);

  const calculatePayment = (cost: string, months: string) => {
    const c = parseFloat(cost) || 0;
    const m = parseInt(months) || 12;
    if (c <= 0 || m <= 0) return;
    
    // Simple 0% interest calculation (typical for promo Cherry/CareCredit terms)
    const payment = c / m;
    setMonthlyPayment(parseFloat(payment.toFixed(2)));
  };

  const handleCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEstimatedCost(e.target.value);
    calculatePayment(e.target.value, termMonths);
  };

  const handleTermChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTermMonths(e.target.value);
    calculatePayment(estimatedCost, e.target.value);
  };

  const memberships = [
    {
      name: "Silver Tier",
      price: "$149",
      period: "per month",
      desc: "Perfect for maintaining skin health and seasonal glows.",
      benefits: [
        "1 Signature Facial or Dermaplaning monthly",
        "10% off Juvéderm & Restylane Dermal Fillers",
        "$12 per unit Botox (normally $15)",
        "10% off medical-grade skincare products"
      ],
      cta: "Join Silver VIP"
    },
    {
      name: "Gold Tier",
      price: "$249",
      period: "per month",
      desc: "Our most popular tier. Focuses on active skin remodeling & age prevention.",
      benefits: [
        "1 Deluxe Hydrafacial MD monthly",
        "15% off Juvéderm & Restylane Dermal Fillers",
        "$11 per unit Botox (normally $15)",
        "15% off all skin laser & RF treatments",
        "15% off medical-grade skincare products"
      ],
      cta: "Join Gold VIP"
    },
    {
      name: "Platinum Tier",
      price: "$349",
      period: "per month",
      desc: "The ultimate transformation package combining facial sculpting & full wellness.",
      benefits: [
        "1 Hydrafacial MD + Dermaplaning monthly",
        "20% off Juvéderm & Restylane Dermal Fillers",
        "$10 per unit Botox (normally $15)",
        "20% off all skin laser & RF treatments (including Morpheus8)",
        "1 complimentary PRP Hair session annually",
        "20% off medical-grade skincare products"
      ],
      cta: "Join Platinum VIP"
    }
  ];

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-20 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            Financial Flexibility & Rewards
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Financing & VIP Memberships
          </h1>
          <p className="text-sm md:text-lg text-white/80 font-sans font-light max-w-2xl leading-relaxed">
            Beautiful skin and dynamic confidence should be stress-free. Discover our flexible financing partnerships and rewards-heavy monthly memberships designed for your lifestyle.
          </p>
        </div>
      </section>

      {/* 2. CHERRY & CARECREDIT OVERVIEW */}
      <section className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">0% Promo Financing</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
              Cherry & CareCredit
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              We partner with **Cherry** and **CareCredit** to offer patient-first aesthetic financing. These platforms let you divide your treatment balance into comfortable monthly payments that fit your budget.
            </p>
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              Applying takes less than 60 seconds and will not impact your credit score. If pre-approved, you can immediately utilize your credit to book premium services like Morpheus8, Botox packages, or Semaglutide weight loss plans.
            </p>

            <div className="flex flex-col space-y-4 pt-4 text-xs font-semibold text-charcoal">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-gold shrink-0" />
                <span>Plans ranging from 3 to 24 months available</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-gold shrink-0" />
                <span>0% Interest promotional plans available for qualified applicants</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-gold shrink-0" />
                <span>No hard credit pull to see your approved amount</span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-4">
              <a
                href="https://withcherry.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-charcoal text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold transition-colors shadow-md flex items-center space-x-1.5"
              >
                <span>Apply with Cherry</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </a>
              <a
                href="https://www.carecredit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-beige hover:border-gold rounded-full text-xs font-bold uppercase tracking-widest text-charcoal hover:bg-white transition-all"
              >
                Apply with CareCredit
              </a>
            </div>
          </div>

          {/* Quick Payment Estimator Box */}
          <div className="bg-white border border-beige/25 rounded-[2rem] p-8 shadow-sm flex flex-col space-y-6">
            <div className="flex items-center space-x-2 text-gold">
              <CreditCard className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal font-sans">Payment Estimator</span>
            </div>
            
            <h3 className="font-serif text-xl font-bold text-charcoal">Calculate Your Monthly Budget</h3>
            <p className="text-[11px] text-taupe font-sans font-light leading-relaxed">
              Estimate your monthly investment assuming a 0% interest promotional term. Actual terms vary based on pre-approval profile.
            </p>

            <div className="flex flex-col space-y-4 pt-4 font-sans text-xs">
              <div className="flex flex-col space-y-1.5">
                <label className="font-semibold text-charcoal">Estimated Treatment Balance ($)</label>
                <input
                  type="number"
                  value={estimatedCost}
                  onChange={handleCostChange}
                  min="100"
                  max="15000"
                  className="bg-white border border-beige/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-sans shadow-inner"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="font-semibold text-charcoal">Payment Term Duration</label>
                <select
                  value={termMonths}
                  onChange={handleTermChange}
                  className="bg-white border border-beige/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  <option value="3">3 Months</option>
                  <option value="6">6 Months</option>
                  <option value="12">12 Months (Recommended)</option>
                  <option value="18">18 Months</option>
                  <option value="24">24 Months</option>
                </select>
              </div>
            </div>

            <div className="bg-ivory/60 border border-beige/10 p-6 rounded-2xl text-center flex flex-col items-center justify-center space-y-2 mt-4">
              <span className="text-[10px] font-sans font-bold tracking-widest text-taupe uppercase">Estimated Monthly Payment</span>
              <span className="font-serif text-3xl md:text-4xl font-bold text-gold">${monthlyPayment.toLocaleString()}</span>
              <span className="text-[9px] text-taupe font-sans font-light">Assuming 0% interest promo rate</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. VIP MEMBERSHIP CLUBS */}
      <section className="luxury-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Exclusive VIP Benefits</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">Vive VIP Memberships</h2>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
            Maximize your aesthetic consistency and receive rewards on Juvéderm, Restylane, Botox, and skin lasers by joining our luxury VIP membership club.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {memberships.map((m, idx) => (
            <div key={idx} className="bg-white border border-beige/20 rounded-[2rem] p-8 shadow-sm flex flex-col justify-between h-full luxury-card group">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-gold transition-colors">{m.name}</h3>
                  <p className="text-[11px] text-taupe font-sans font-light leading-relaxed">{m.desc}</p>
                </div>
                
                <div className="py-6 border-y border-beige/10 flex items-baseline justify-center space-x-2">
                  <span className="font-serif text-4xl md:text-5xl font-bold text-gold">{m.price}</span>
                  <span className="text-xs text-taupe font-sans font-semibold uppercase">{m.period}</span>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-sans font-bold tracking-widest text-charcoal uppercase block">What's Included:</span>
                  <ul className="flex flex-col space-y-2.5 text-xs text-taupe">
                    {m.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span className="font-sans font-light leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/booking"
                  className="w-full bg-charcoal text-white text-xs font-semibold uppercase tracking-widest py-3.5 rounded-full hover:bg-gold transition-colors block text-center shadow-md"
                >
                  {m.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1200&auto=format&fit=crop')" }}></div>
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Flexible Solutions</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              Ready to Formulate Your Plan?
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed max-w-md mx-auto">
              Our clinical coordinator is ready to help you pre-qualify and configure a customized financing pathway for any aesthetic procedure.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
              <Link
                href="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 shadow-lg text-center"
              >
                Join VIP Membership
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 text-center"
              >
                Inquire Billing Questions
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
