"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, Calendar, Clock, ArrowLeft, User, ChevronRight, CalendarCheck } from "lucide-react";
import { blogPosts } from "@/data/blog";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleBlogPost({ params }: BlogPageProps) {
  const { slug } = use(params);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get other blog posts to show as related articles
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 md:pb-32 bg-ivory">
      
      {/* 1. LUXURY HERO */}
      <section className="relative min-h-[45vh] flex items-center justify-center bg-charcoal text-white overflow-hidden py-20 -mt-[72px] lg:-mt-[88px] border-b border-beige/10">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url('${post.image}')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent"></div>

        <div className="relative z-10 luxury-container w-full max-w-4xl text-center flex flex-col items-center">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-gold hover:text-white transition-colors mb-6 font-sans self-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Blog</span>
          </Link>

          <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase mb-3">
            {post.category}
          </span>
          
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight max-w-3xl">
            {post.title}
          </h1>

          <div className="flex items-center space-x-6 text-xs text-white/80 font-sans font-semibold uppercase">
            <span className="flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-gold" />
              <span>{post.publishedAt}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-gold" />
              <span>{post.readTime}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <User className="w-4 h-4 text-gold" />
              <span>{post.author}</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. ARTICLE BODY CONTENT */}
      <section className="luxury-container max-w-3xl">
        <article className="prose prose-lg prose-stone max-w-none font-sans font-light text-charcoal/80 leading-relaxed text-sm md:text-base space-y-6">
          {/* Format the centralized rich-text markdown into clean structured tags */}
          {post.content.split("\n\n").map((paragraph, idx) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith("# ")) {
              return null; // Skip redundant H1 since it is already rendered in the Hero
            }
            if (trimmed.startsWith("## ")) {
              return (
                <h2 key={idx} className="font-serif text-xl md:text-2xl font-bold text-charcoal pt-6 pb-2 border-b border-beige/20">
                  {trimmed.replace("## ", "")}
                </h2>
              );
            }
            if (trimmed.startsWith("### ")) {
              return (
                <h3 key={idx} className="font-serif text-lg font-bold text-charcoal pt-4">
                  {trimmed.replace("### ", "")}
                </h3>
              );
            }
            if (trimmed.startsWith("* ")) {
              const items = trimmed.split("\n* ");
              return (
                <ul key={idx} className="list-disc pl-6 space-y-2 pt-2">
                  {items.map((item, itemIdx) => (
                    <li key={itemIdx} className="font-sans font-light text-taupe leading-relaxed">
                      {item.replace("* ", "")}
                    </li>
                  ))}
                </ul>
              );
            }
            if (trimmed.startsWith("---")) {
              return <hr key={idx} className="border-beige/20 my-8" />;
            }
            
            // Format embedded Links correctly
            if (trimmed.includes("[") && trimmed.includes("]")) {
              // Custom extraction if it's the final CTA link
              if (trimmed.includes("booking")) {
                return (
                  <div key={idx} className="bg-gold/5 border border-gold/15 p-6 rounded-2xl flex flex-col items-center space-y-4 text-center mt-8">
                    <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                    <h4 className="font-serif text-lg font-bold text-charcoal">Schedule a Custom Mapping Assessment</h4>
                    <p className="text-xs text-taupe max-w-sm font-sans font-light leading-relaxed">
                      Are you looking to smooth dynamic lines, contour your profile, or explore medical weight loss options under expert guidance?
                    </p>
                    <Link
                      href="/booking"
                      className="px-6 py-2.5 bg-charcoal text-white rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-gold transition-colors flex items-center space-x-1.5 shadow-md"
                    >
                      <CalendarCheck className="w-4 h-4 text-gold" />
                      <span>Book Online Now</span>
                    </Link>
                  </div>
                );
              }
            }

            return (
              <p key={idx} className="leading-relaxed">
                {trimmed}
              </p>
            );
          })}
        </article>
      </section>

      {/* 3. RELATED ARTICLES */}
      {relatedPosts.length > 0 && (
        <section className="bg-white py-24 border-y border-beige/20">
          <div className="luxury-container">
            <div className="flex flex-col items-center text-center space-y-4 mb-16">
              <span className="text-[11px] font-sans font-bold tracking-[0.3em] text-gold uppercase">Further Reading</span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">Recommended Articles</h3>
              <div className="h-0.5 w-12 bg-gold"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((rPost) => (
                <div key={rPost.slug} className="bg-ivory/50 border border-beige/25 rounded-3xl overflow-hidden shadow-sm flex flex-col h-full luxury-card group">
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <img
                      src={rPost.image}
                      alt={rPost.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold text-gold uppercase tracking-widest block">{rPost.category}</span>
                      <h4 className="font-serif text-base font-bold text-charcoal leading-tight group-hover:text-gold transition-colors">
                        {rPost.title}
                      </h4>
                    </div>
                    <Link
                      href={`/blog/${rPost.slug}`}
                      className="text-xs font-semibold text-gold hover:text-gold-hover flex items-center space-x-1 transition-colors self-start"
                    >
                      <span>Read Article</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
