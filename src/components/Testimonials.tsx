import React from 'react';
import { Star, MessageSquare, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 px-3 py-1 rounded-full text-xs font-mono text-brand-blue font-bold mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>PATIENT VERDICTS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Loved by Patients. Trusted by Families.
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            Read real, unfiltered success stories from individuals who conquered their dental anxiety and restored their smiles with our specialist team.
          </p>
        </div>

        {/* Testimonials Grid (2 columns on tablet/desktop, 1 on mobile) */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-50 hover:border-brand-blue/15 transition-all duration-300 relative group flex flex-col justify-between shadow-2xs hover:shadow-md"
            >
              {/* Giant elegant background Quote icon */}
              <div className="absolute top-6 right-6 text-slate-200 pointer-events-none group-hover:text-brand-blue/10 transition-colors">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              <div>
                {/* Stars and Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="text-xs font-semibold text-slate-700 ml-2">
                    5.0 Rating
                  </span>
                </div>

                {/* Main Review text */}
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{item.review}"
                </p>
              </div>

              {/* Patient Details Footer */}
              <div className="mt-6 pt-5 border-t border-slate-200/50 flex justify-between items-center">
                <div>
                  <span className="font-display font-extrabold text-slate-800 text-sm block">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    {item.location}
                  </span>
                </div>

                {/* Treatment category tag */}
                <div className="text-right">
                  <span className="bg-white border border-slate-100 text-[10px] font-mono font-bold text-brand-teal px-2.5 py-1 rounded-lg uppercase tracking-wider block">
                    {item.treatment}
                  </span>
                  <span className="text-[9px] text-slate-400 block mt-1 font-mono">
                    {item.date}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Extra Reassurance Trustpilot/Google summary row */}
        <div className="mt-12 text-center p-6 bg-slate-50/50 rounded-2xl max-w-xl mx-auto border border-slate-100">
          <p className="text-xs text-slate-500 leading-normal font-mono">
            ⭐ Verified Google Practice score of <span className="font-bold text-slate-800">4.9 out of 5 stars</span> based on <span className="underline font-bold text-slate-800">142 reviews</span>. We are fully committed to painless care.
          </p>
        </div>

      </div>
    </section>
  );
}
