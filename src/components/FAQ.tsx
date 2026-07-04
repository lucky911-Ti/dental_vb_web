import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq1');

  const toggleFAQ = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-teal/10 px-3 py-1 rounded-full text-xs font-mono text-brand-teal font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>PATIENT HELP DESK</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Queries
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            Got questions about appointments, pain management, or pricing? Here are direct, transparent answers compiled by our senior medical consultants.
          </p>
        </div>

        {/* FAQs Accordion Block */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-blue/30 bg-slate-50/50 shadow-2xs'
                    : 'border-slate-100 hover:border-slate-200 bg-white'
                }`}
              >
                {/* Trigger Heading Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex justify-between items-center text-left p-5 focus:outline-none select-none group"
                  style={{ minHeight: '48px' }}
                >
                  <span className="font-display font-bold text-slate-800 text-sm md:text-base group-hover:text-slate-900">
                    {faq.question}
                  </span>
                  <span className="ml-4 flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 group-hover:bg-brand-blue/10 flex items-center justify-center text-slate-500 group-hover:text-brand-blue transition-all">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </span>
                </button>

                {/* Content Panel (Collapsible) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[300px] border-t border-slate-100/60' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 text-xs md:text-sm text-slate-600 leading-relaxed bg-white/40">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Contact CTA under FAQ */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 flex items-center justify-center gap-2 flex-wrap font-mono">
            <span>Still have questions or a specific orthodontic query?</span>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-brand-blue font-bold hover:underline inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Write directly to our desk →
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
