"use client";

import { useState, useEffect } from "react";
import { X, Sparkles, Gift } from "lucide-react";
import Link from "next/link";

export default function ExitIntentPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed/seen it in this session
    const dismissed = sessionStorage.getItem("exit_popup_dismissed");
    if (dismissed === "true") {
      setHasShown(true);
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShown) return;

      // Check if mouse left the top of the screen (typically indicating closing tab/address bar navigation)
      if (e.clientY < 20) {
        setShowPopup(true);
        setHasShown(true);
        sessionStorage.setItem("exit_popup_dismissed", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  const handleClose = () => {
    setShowPopup(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailSubmitted(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden bg-ivory rounded-3xl border border-beige/40 shadow-2xl p-8 md:p-10 text-center flex flex-col items-center">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-taupe hover:text-charcoal transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 border border-gold/20 animate-pulse">
          <Gift className="w-8 h-8" />
        </div>

        {/* Content */}
        <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-2">
          Exclusive Invitation
        </span>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-3">
          Join the Vive VIP Circle
        </h3>
        <p className="text-sm text-taupe font-sans font-light leading-relaxed max-w-sm mb-6">
          Before you go, unlock a **complimentary Visia Skin Analysis ($100 Value)** and **$50 off your first treatment** at our Marlton, NJ clinic.
        </p>

        {/* Signup Form */}
        {!emailSubmitted ? (
          <form onSubmit={handleSubmit} className="w-full space-y-3">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full bg-white border border-beige/60 rounded-full px-5 py-3 text-sm text-charcoal placeholder-taupe/50 focus:outline-none focus:border-gold transition-colors text-center font-sans shadow-inner"
            />
            <button
              type="submit"
              className="w-full bg-charcoal text-white font-semibold uppercase text-xs tracking-widest py-3.5 rounded-full hover:bg-gold transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
            >
              <span>Unlock My Offer</span>
              <Sparkles className="w-4 h-4 text-gold" />
            </button>
            <p className="text-[10px] text-taupe/60 font-sans">
              By subscribing, you agree to receive premium wellness alerts. Unsubscribe at any time.
            </p>
          </form>
        ) : (
          <div className="py-6 flex flex-col items-center space-y-2">
            <Sparkles className="w-8 h-8 text-gold animate-spin" />
            <h4 className="font-serif text-lg font-semibold text-charcoal">Invitation Unlocked!</h4>
            <p className="text-xs text-taupe font-sans">Check your inbox. We look forward to meeting you at Vive!</p>
          </div>
        )}

        {/* Micro-close Link */}
        {!emailSubmitted && (
          <button
            onClick={handleClose}
            className="mt-4 text-xs text-taupe/60 hover:text-charcoal underline transition-colors"
          >
            No thanks, I prefer to pay full price
          </button>
        )}

      </div>
    </div>
  );
}
