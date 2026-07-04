import React from 'react';
import { 
  Users, 
  Cpu, 
  ShieldCheck, 
  Activity, 
  HeartHandshake, 
  Clock, 
  PhoneCall, 
  Smile, 
  Award 
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  // Helper to map indexes to distinct premium medical icons
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Users className="w-6 h-6 text-brand-blue" />;
      case 1: return <Cpu className="w-6 h-6 text-brand-teal" />;
      case 2: return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
      case 3: return <Award className="w-6 h-6 text-brand-blue" />;
      case 4: return <HeartHandshake className="w-6 h-6 text-rose-500" />;
      case 5: return <Clock className="w-6 h-6 text-slate-700" />;
      case 6: return <PhoneCall className="w-6 h-6 text-brand-teal animate-pulse" />;
      case 7: return <Smile className="w-6 h-6 text-amber-500" />;
      default: return <ShieldCheck className="w-6 h-6 text-brand-blue" />;
    }
  };

  return (
    <section id="why-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-xs font-mono text-slate-600 font-bold mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
            <span>CLINICAL EXCELLENCE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Hundreds of Families Trust BrightSmile
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            We hold ourselves to a strict ethical standard, combining certified dental specialists, state-of-the-art equipment, and patient comfort at every phase.
          </p>
        </div>

        {/* Bento Grid of 8 Core Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              id={`why-card-${idx}`}
              className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-50 hover:border-brand-blue/10 shadow-3xs hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon Circle Wrapper */}
              <div className="w-12 h-12 rounded-2xl bg-white shadow-3xs flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {getIcon(idx)}
              </div>

              {/* Highlight Title */}
              <h3 className="font-display font-bold text-slate-800 text-base leading-snug">
                {item.title}
              </h3>

              {/* Short explanation */}
              <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom micro CTA banner */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 font-mono uppercase tracking-widest">
            ISO 9001:2015 CERTIFIED CLINIC • MUMBAI HEALTHCARE BOARD APPROVED
          </p>
        </div>

      </div>
    </section>
  );
}
