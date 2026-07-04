import React, { useState } from 'react';
import { CreditCard, ShieldCheck, CheckCircle, FileText, AlertCircle } from 'lucide-react';
import { PRICING, CLINIC_INFO } from '../data';

export default function Pricing() {
  const [activeCategory, setActiveCategory] = useState(PRICING[0].category);

  return (
    <section id="pricing" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-teal/10 px-3 py-1 rounded-full text-xs font-mono text-brand-teal font-bold mb-3">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>TRANSPARENT COSTS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Honest Tiers. No Surprises.
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            We believe you deserve full visibility. Before commencing any treatment plan, we provide a complete, written cost estimate itemized to your specific needs.
          </p>
        </div>

        {/* Categories Tab Selector (Mobile-friendly horizontal scroll) */}
        <div className="flex overflow-x-auto pb-3 mb-8 justify-start md:justify-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          <div className="flex gap-2">
            {PRICING.map((group) => (
              <button
                key={group.category}
                id={`pricing-tab-${group.category.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(group.category)}
                className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === group.category
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
                style={{ minHeight: '44px' }}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing List Content */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-slate-50 rounded-3xl border border-slate-100 p-6 md:p-8">
            
            <div className="space-y-4">
              {PRICING.find(group => group.category === activeCategory)?.treatments.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 md:p-5 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-brand-blue/20 transition-all shadow-2xs"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-slate-800 text-sm md:text-base">
                        {item.name}
                      </span>
                      {item.isPopular && (
                        <span className="bg-brand-blue/10 text-brand-blue text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Most Requested
                        </span>
                      )}
                    </div>
                    {item.note && (
                      <p className="text-xs text-slate-400 mt-1">
                        {item.note}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex sm:flex-col items-baseline sm:items-end justify-between border-t sm:border-t-0 pt-2.5 sm:pt-0 border-slate-100 mt-2 sm:mt-0">
                    <span className="text-[10px] font-mono text-slate-400 sm:hidden block">PRICE CHARGED</span>
                    <div className="text-right">
                      <span className="font-mono font-extrabold text-slate-900 text-lg md:text-xl">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reassurance text inside Box */}
            <div className="mt-8 pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <FileText className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <span>Includes clinical examination & post-operative checkups.</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-400 font-mono">ALL ESTIMATES DENOTED IN INDIAN RUPEES (INR)</span>
              </div>
            </div>

          </div>

          {/* EMI Financing Info Banner */}
          <div className="mt-6 bg-gradient-to-r from-brand-blue/5 to-brand-teal/5 border border-brand-blue/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-2xs flex-shrink-0 text-brand-blue mt-0.5">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-800 text-sm">
                  Flexible 0% Interest EMI Available
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Start your clear aligner or braces treatment today with pocket-friendly plans starting from ₹3,500/month. Tie-ups with major Indian medical financers.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all self-start md:self-auto whitespace-nowrap"
              style={{ minHeight: '40px' }}
            >
              Check EMI Eligibility
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
