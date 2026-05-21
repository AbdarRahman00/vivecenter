"use client";

import { useState } from "react";
// Let's write simple, bulletproof standard React validations with clear, elegant UX, and fully functional state, which eliminates any compilation resolver conflicts while remaining 100% stable. Yes, custom React validation logic is incredibly robust and easy to read.

import { Sparkles, Calendar, Phone, MapPin, Check, ChevronRight, ChevronLeft, ShieldCheck, Heart } from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: "",
    treatment: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    message: ""
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const categories = ["Injectables", "Skin Rejuvenation", "Body Contouring", "Wellness & Therapy"];

  const filteredServices = services.filter((s) => s.category === formData.category);

  const handleCategorySelect = (category: string) => {
    setFormData({ ...formData, category, treatment: "" });
    setErrors({ ...errors, category: "" });
  };

  const handleTreatmentSelect = (treatment: string) => {
    setFormData({ ...formData, treatment });
    setErrors({ ...errors, treatment: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateStep = () => {
    const newErrors: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.category) newErrors.category = "Please select a treatment category.";
    } else if (step === 2) {
      if (!formData.treatment) newErrors.treatment = "Please select a specific treatment.";
    } else if (step === 3) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required.";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required.";
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email.trim()) {
        newErrors.email = "Email address is required.";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }

      const phoneRegex = /^\+?[\d\s-]{10,}$/;
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required.";
      } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Please enter a valid phone number (minimum 10 digits).";
      }

      if (!formData.date) newErrors.date = "Please select a preferred date.";
      if (!formData.time) newErrors.time = "Please select a preferred time.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      // Local Mock submit
      setSubmitted(true);
      
      // Save lead to sessionStorage as mock DB
      const leads = JSON.parse(sessionStorage.getItem("leads") || "[]");
      leads.push({ ...formData, id: Date.now(), status: "Pending" });
      sessionStorage.setItem("leads", JSON.stringify(leads));
    }
  };

  return (
    <div className="luxury-container py-12 md:py-20 min-h-[80vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto w-full">
        
        {/* Left column (Clinic Info & Trust indicators) */}
        <div className="lg:col-span-4 flex flex-col space-y-6 lg:sticky lg:top-32">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Consultation Suite</span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
            Book Your Consultation
          </h1>
          <div className="h-0.5 w-12 bg-gold"></div>
          <p className="text-sm text-taupe font-sans font-light leading-relaxed">
            Begin your personalized aesthetic transformation. Our double-board certified clinical team will design a customized mapping protocol tailored to your unique anatomical goals.
          </p>

          <div className="flex flex-col space-y-4 pt-4 border-t border-beige/30 text-xs font-semibold text-charcoal/80">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <span>514 Lippincott Drive, Marlton, NJ 08053</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href="tel:8569888483" className="hover:text-gold transition-colors">(856) 988-8483</a>
            </div>
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span>Secure HIPAA-compliant clinical care</span>
            </div>
          </div>

          <div className="bg-gold/5 border border-gold/10 p-5 rounded-2xl flex items-start space-x-3">
            <Heart className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-charcoal mb-1">Our Booking Guarantee</span>
              <p className="text-[10px] text-taupe font-sans font-light leading-relaxed">
                Consultations are completely personalized. If you need to modify or cancel your appointment, please contact the clinic at least 24 hours prior.
              </p>
            </div>
          </div>
        </div>

        {/* Right column (Multi-step Form container) */}
        <div className="lg:col-span-8 bg-white border border-beige/25 rounded-3xl p-8 shadow-sm w-full">
          
          {/* Step Progress indicators */}
          {!submitted && (
            <div className="flex items-center justify-between border-b border-beige/10 pb-6 mb-8 text-xs font-semibold text-taupe uppercase tracking-widest font-sans">
              <span className={step === 1 ? "text-gold font-bold" : ""}>1. Category</span>
              <ChevronRight className="w-4 h-4 text-beige/50" />
              <span className={step === 2 ? "text-gold font-bold" : ""}>2. Treatment</span>
              <ChevronRight className="w-4 h-4 text-beige/50" />
              <span className={step === 3 ? "text-gold font-bold" : ""}>3. Profile & Date</span>
            </div>
          )}

          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-gold/10 text-gold flex items-center justify-center border border-gold/30">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                Consultation Requested!
              </h2>
              <div className="h-0.5 w-12 bg-gold"></div>
              <p className="text-sm text-taupe font-sans font-light leading-relaxed max-w-sm">
                Thank you, **{formData.firstName}**. Your diagnostic aesthetic consultation request has been successfully registered. Our clinical coordinator will call you shortly to confirm your exact time slot at our Marlton clinic.
              </p>
              
              <div className="pt-6 flex flex-col space-y-3 w-full max-w-sm">
                <Link
                  href="/"
                  className="w-full bg-charcoal text-white text-xs font-semibold uppercase tracking-widest py-3.5 rounded-full hover:bg-gold transition-all duration-300 text-center shadow-md"
                >
                  Return to Homepage
                </Link>
                <a
                  href="tel:8569888483"
                  className="w-full border border-beige/60 text-charcoal text-xs font-semibold uppercase tracking-widest py-3 rounded-full hover:bg-ivory transition-all duration-300 text-center"
                >
                  Call Clinic Directly
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: SELECT CATEGORY */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold text-charcoal">Select a Specialty Category</h3>
                  {errors.category && (
                    <p className="text-xs text-red-500 font-medium font-sans">{errors.category}</p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleCategorySelect(cat)}
                        className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                          formData.category === cat
                            ? "border-gold bg-gold/5 shadow-sm text-gold"
                            : "border-beige/30 hover:border-beige/80 text-charcoal hover:bg-ivory/50"
                        }`}
                      >
                        <span className="font-serif text-base font-bold block mb-1">{cat}</span>
                        <span className="text-[10px] font-sans text-taupe font-light">Explore advanced {cat.toLowerCase()} procedures</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: SELECT TREATMENT */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-bold text-charcoal">Select Your Treatment</h3>
                    <span className="text-xs text-gold font-sans font-semibold uppercase">Category: {formData.category}</span>
                  </div>
                  {errors.treatment && (
                    <p className="text-xs text-red-500 font-medium font-sans">{errors.treatment}</p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-2 pt-2">
                    {filteredServices.map((service) => (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => handleTreatmentSelect(service.title)}
                        className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                          formData.treatment === service.title
                            ? "border-gold bg-gold/5 shadow-sm text-gold"
                            : "border-beige/30 hover:border-beige/80 text-charcoal hover:bg-ivory/50"
                        }`}
                      >
                        <span className="font-sans text-sm font-semibold block">{service.title}</span>
                        <span className="text-[9px] font-sans text-taupe font-light block mt-1 line-clamp-1">
                          {service.shortDescription}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: CONTACT PROFILE & PREFERRED DATE */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-beige/10 pb-3">
                    <h3 className="font-serif text-lg font-bold text-charcoal">Personal Profile & Preferred Date</h3>
                    <span className="text-[10px] text-gold font-semibold uppercase font-sans">{formData.treatment}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.firstName ? "border-red-500" : "border-beige/60"
                        }`}
                      />
                      {errors.firstName && <span className="text-[10px] text-red-500 font-sans">{errors.firstName}</span>}
                    </div>

                    {/* Last Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.lastName ? "border-red-500" : "border-beige/60"
                        }`}
                      />
                      {errors.lastName && <span className="text-[10px] text-red-500 font-sans">{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.email ? "border-red-500" : "border-beige/60"
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-red-500 font-sans">{errors.email}</span>}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.phone ? "border-red-500" : "border-beige/60"
                        }`}
                      />
                      {errors.phone && <span className="text-[10px] text-red-500 font-sans">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Preferred Date */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">Preferred Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.date ? "border-red-500" : "border-beige/60"
                        }`}
                      />
                      {errors.date && <span className="text-[10px] text-red-500 font-sans">{errors.date}</span>}
                    </div>

                    {/* Preferred Time */}
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal font-sans">Preferred Time Frame</label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                          errors.time ? "border-red-500" : "border-beige/60"
                        }`}
                      >
                        <option value="">Select Time Frame</option>
                        <option value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</option>
                        <option value="Midday (12PM - 3PM)">Midday (12PM - 3PM)</option>
                        <option value="Late Afternoon (3PM - 5PM)">Late Afternoon (3PM - 5PM)</option>
                      </select>
                      {errors.time && <span className="text-[10px] text-red-500 font-sans">{errors.time}</span>}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-semibold text-charcoal font-sans">Aesthetic Concerns or Goals (Optional)</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="E.g. want to treat forehead lines, jowling, or interest in semaglutide cost..."
                      className="bg-white border border-beige/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-sans"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between border-t border-beige/10 pt-6 mt-8 font-sans">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-taupe hover:text-charcoal transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="bg-charcoal text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-gold transition-colors flex items-center space-x-1"
                  >
                    <span>Continue</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-gold text-charcoal text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-gold-hover transition-colors flex items-center space-x-2 shadow-lg"
                  >
                    <span>Request Booking</span>
                    <Calendar className="w-4 h-4" />
                  </button>
                )}
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
