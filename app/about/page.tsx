import Link from "next/link";
import { Sparkles, Award, ShieldCheck, Heart, ArrowRight, UserCheck, CheckCircle } from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      name: "Dr. Albert Rivera",
      role: "Clinical Lead & Founder",
      bio: "Double-board certified medical specialist with over 15 years of surgical-grade experience. Dr. Rivera oversees all clinical safety protocols, facial anatomy mapping, and metabolic weight loss regimens.",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Lisa Vance, BSN, RN",
      role: "Lead Aesthetic Nurse Injector",
      bio: "Specialist in the art of dynamic preservation. Lisa possesses over 8 years of cosmetic injectables experience, recognized in South Jersey for her extremely soft lip sculpting and cheek lifts.",
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Chloe Bennett, LMA",
      role: "Licensed Medical Aesthetician",
      bio: "Master of laser skin therapies. Chloe is certified in advanced Morpheus8 RF Microneedling, Deluxe Hydrafacial treatments, and customized medical VI chemical peels.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[45vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-20 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            A Higher Standard of Care
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            About Vive & Our Team
          </h1>
          <p className="text-sm md:text-lg text-white/80 font-sans font-light max-w-2xl leading-relaxed">
            South Jersey's premier medical spa combining surgical-grade clinical excellence and absolute safety with an elegant, five-star luxury wellness atmosphere.
          </p>
        </div>
      </section>

      {/* 2. CLINICAL PHILOSOPHY (Split Layout) */}
      <section className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-6 relative aspect-square rounded-3xl overflow-hidden border border-beige/35 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop"
              alt="Clinical consultations at Vive"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Surgical-Grade Safety</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
              Empowering Natural, Symmetric Rejuvenation
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              We founded **Vive Aesthetics & Wellness** with a single mission: to escape the generic, over-filled cosmetic templates seen throughout the industry. We believe the highest art in aesthetics is a result that remains soft and integrated, keeping others guessing why you look so refreshed.
            </p>
            
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              We leverage double-board-certified medical supervision to govern every treatment. By combining advanced anatomical mapping with modern, FDA-cleared aesthetic hardware (such as Morpheus8, Emsculpt Neo, and VI Peels), we ensure absolute clinical safety and structural balance.
            </p>

            <div className="flex flex-col space-y-3 pt-4 text-xs font-semibold text-charcoal">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <span>Medically-backed diagnostics & customized facial mapping</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <span>Strict HIPAA-compliant sterility & clinical safety</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <span>Five-star luxury spa atmosphere prioritizing patient comfort</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. MEET THE TEAM SECTION */}
      <section className="bg-white py-24 md:py-32 border-y border-beige/20">
        <div className="luxury-container">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Medical Specialists</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">Meet the Team</h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-taupe font-sans font-light max-w-xl leading-relaxed">
              Every injector, specialist, and medical aesthetician at our Marlton clinic undergoes rigorous clinical validation and holds masterclass training credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-ivory border border-beige/20 rounded-[2rem] overflow-hidden shadow-sm flex flex-col h-full luxury-card group">
                {/* Photo */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-10 glass-panel px-3 py-1 text-[9px] font-bold text-gold uppercase rounded-full">
                    {member.role.split(" & ")[0]}
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-gold transition-colors">{member.name}</h3>
                    <span className="text-[10px] font-sans font-semibold uppercase text-taupe block tracking-wider">{member.role}</span>
                  </div>
                  <p className="text-xs text-taupe font-sans font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FINAL CTA BANNER */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop')" }}></div>
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Consult With Our Experts</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Begin Your Aesthetics Map Today
            </h2>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-white/70 font-sans font-light leading-relaxed max-w-lg">
              Book your complimentary diagnostic consultation with Dr. Rivera or our advanced aesthetic nurse injectors in Marlton, NJ.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md">
              <Link
                href="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-hover text-charcoal font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 shadow-lg text-center"
              >
                Book Consultation
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold rounded-full uppercase text-xs tracking-widest transition-all duration-300 text-center"
              >
                Contact Clinic Line
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
