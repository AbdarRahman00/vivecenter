"use client";

import { useState } from "react";
import { Sparkles, Phone, Mail, MapPin, Clock, Send, Facebook, Instagram, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Your name is required.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // Save contact request as mock DB entry
      const contactRequests = JSON.parse(sessionStorage.getItem("contact_requests") || "[]");
      contactRequests.push({ ...formData, id: Date.now(), status: "Received" });
      sessionStorage.setItem("contact_requests", JSON.stringify(contactRequests));
    }
  };

  return (
    <div className="luxury-container py-12 md:py-20 space-y-16">
      
      {/* Upper Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto w-full">
        
        {/* Left Column: Direct Info & Hours */}
        <div className="lg:col-span-5 flex flex-col space-y-8">
          <div className="space-y-4">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Get in Touch</span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-charcoal">
              Contact Vive
            </h1>
            <div className="h-0.5 w-12 bg-gold"></div>
            <p className="text-sm text-taupe font-sans font-light leading-relaxed">
              We look forward to welcoming you to our clinical wellness oasis. Reach out directly for scheduling support, pricing inquiries, or general questions.
            </p>
          </div>

          <ul className="flex flex-col space-y-6 text-[13px] text-charcoal font-sans font-medium">
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col mt-0.5">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider mb-1">Marlton Clinic Address</span>
                <a
                  href="https://maps.app.goo.gl/Tbwc8r1BMVwRco8w9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-taupe hover:text-gold transition-colors font-light leading-relaxed"
                >
                  514 Lippincott Drive<br />
                  Marlton, NJ 08053
                </a>
              </div>
            </li>
            
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col mt-0.5">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider mb-1">Direct Clinic Line</span>
                <a href="tel:8569888483" className="text-taupe hover:text-gold transition-colors font-light">
                  (856) 988-8483
                </a>
              </div>
            </li>

            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex flex-col mt-0.5">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider mb-1">Electronic Support</span>
                <a href="mailto:info@vivecenter.com" className="text-taupe hover:text-gold transition-colors font-light">
                  info@vivecenter.com
                </a>
              </div>
            </li>

            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex flex-col mt-0.5">
                <span className="text-xs font-bold text-charcoal uppercase tracking-wider mb-1">Clinical Hours</span>
                <span className="text-taupe font-light">Monday — Friday: 9:00 AM — 5:00 PM</span>
                <span className="text-taupe font-light mt-0.5">Saturday — Sunday: Closed</span>
              </div>
            </li>
          </ul>

          {/* Social connections */}
          <div className="pt-6 border-t border-beige/30 flex flex-col space-y-3">
            <span className="text-[10px] font-sans font-bold tracking-widest text-gold uppercase">Follow Our Community</span>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/ViveCenter"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-beige hover:border-gold flex items-center justify-center text-charcoal hover:text-gold transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/vivecenter"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-beige hover:border-gold flex items-center justify-center text-charcoal hover:text-gold transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Custom Inquiry Form */}
        <div className="lg:col-span-7 bg-white border border-beige/25 rounded-3xl p-8 md:p-10 shadow-sm w-full">
          {submitted ? (
            <div className="py-16 text-center flex flex-col items-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-gold/10 text-gold flex items-center justify-center border border-gold/30">
                <ShieldCheck className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-charcoal">Message Dispatched</h2>
              <div className="h-0.5 w-12 bg-gold"></div>
              <p className="text-sm text-taupe font-sans font-light leading-relaxed max-w-sm">
                Thank you for reaching out, **{formData.name}**. Your inquiry regarding **{formData.subject}** has been received. Our clinical coordinator will respond to your email or call within 24 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 bg-charcoal text-white text-xs font-semibold uppercase tracking-widest rounded-full hover:bg-gold transition-colors shadow-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-charcoal">Send Us an Inquiry</h3>
              
              {/* Name */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-semibold text-charcoal font-sans">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors ${
                    errors.name ? "border-red-500" : "border-beige/60"
                  }`}
                />
                {errors.name && <span className="text-[10px] text-red-500 font-sans">{errors.name}</span>}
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
                  <label className="text-xs font-semibold text-charcoal font-sans">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-white border border-beige/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-semibold text-charcoal font-sans">Inquiry Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="bg-white border border-beige/60 rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-sans"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Treatment Questions">Treatment Questions</option>
                  <option value="Cherry/Financing Support">Cherry/Financing Support</option>
                  <option value="Vive VIP Membership">Vive VIP Membership</option>
                  <option value="Careers / Partnership">Careers / Partnership</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-semibold text-charcoal font-sans">Your Message</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`bg-white border rounded-xl px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-gold transition-colors font-sans ${
                    errors.message ? "border-red-500" : "border-beige/60"
                  }`}
                  placeholder="How can our South Jersey medical specialists assist you?"
                />
                {errors.message && <span className="text-[10px] text-red-500 font-sans">{errors.message}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-charcoal text-white font-semibold uppercase text-xs tracking-widest py-3.5 rounded-full hover:bg-gold transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
              >
                <span>Dispatch Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* 2. Google Maps Location Embed */}
      <div className="max-w-5xl mx-auto w-full space-y-4">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-gold" />
          <span className="text-xs font-bold uppercase tracking-wider text-charcoal font-sans">Find us on Google Maps</span>
        </div>
        <div className="w-full h-[400px] overflow-hidden rounded-[2rem] border border-beige/30 shadow-lg relative bg-white">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.4587640488665!2d-74.9218671!3d39.891157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c1334c979dcf79%3A0xc48deee3bc76b1bc!2s514%20Lippincott%20Dr%2C%20Marlton%2C%20NJ%2008053!5e0!3m2!1sen!2sus!4v1716301234567!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location of Vive Aesthetics & Wellness in Marlton, NJ"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>

    </div>
  );
}
