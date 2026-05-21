"use client";

import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowRight, User } from "lucide-react";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-20 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            Aesthetic Knowledge
          </span>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            The Wellness & Aesthetics Blog
          </h1>
          <p className="text-sm md:text-lg text-white/80 font-sans font-light max-w-2xl leading-relaxed">
            Stay informed with the latest scientific updates, expert injection advice, skin rejuvenation tips, and local medical weight loss guides in Marlton, NJ.
          </p>
        </div>
      </section>

      {/* 2. BLOG CARD GRID */}
      <section className="luxury-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.slug} className="bg-white border border-beige/25 rounded-3xl overflow-hidden shadow-sm flex flex-col h-full luxury-card group">
              
              {/* Cover Photo */}
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-10 glass-panel px-3 py-1 text-[9px] font-bold text-gold uppercase rounded-full">
                  {post.category}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-4">
                  {/* Meta items */}
                  <div className="flex items-center space-x-4 text-[10px] text-taupe font-sans font-semibold uppercase">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      <span>{post.publishedAt}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-charcoal leading-tight group-hover:text-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-xs text-taupe font-sans font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read more footer */}
                <div className="pt-4 border-t border-beige/10 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-taupe font-sans flex items-center space-x-1">
                    <User className="w-3.5 h-3.5 text-gold" />
                    <span>{post.author}</span>
                  </span>
                  
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-gold hover:text-gold-hover flex items-center space-x-1.5 transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 3. NEWSLETTER CTA BANNER */}
      <section className="luxury-container">
        <div className="bg-charcoal text-white rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl p-12 md:p-16 text-center flex flex-col items-center max-w-4xl mx-auto">
          <div className="relative z-10 flex flex-col items-center max-w-xl space-y-6">
            <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Stay Informed</span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold">Subscribe to the Vive VIP newsletter</h3>
            <p className="text-xs text-white/70 font-sans font-light leading-relaxed">
              Unlock exclusive updates, professional skincare advice, and early pre-sales on seasonal aesthetic packages in Marlton.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 w-full" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="bg-white/5 border border-white/10 rounded-full px-5 py-3 text-xs w-full text-white placeholder-white/30 focus:outline-none focus:border-gold transition-colors text-center sm:text-left"
              />
              <button
                type="submit"
                className="bg-gold text-charcoal text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-gold-hover transition-colors whitespace-nowrap"
              >
                Join VIP Circle
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
