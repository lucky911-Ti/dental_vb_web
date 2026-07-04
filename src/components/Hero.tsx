import React from 'react';
import { ShieldCheck, PhoneCall, Star, ArrowRight, Award } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface HeroProps {
  onOpenQuiz: () => void;
}

export default function Hero({ onOpenQuiz }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPos = elRect - bodyRect;
      const offsetPos = elPos - offset;
      window.scrollTo({ top: offsetPos, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-b from-slate-50/50 via-white to-slate-50/40 pt-6 pb-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Decorative clean background patterns (subtle circles) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40">
        <div className="absolute top-12 left-10 w-72 h-72 rounded-full bg-brand-blue/5 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-brand-teal/5 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content Column (Mobile-first order, always top) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Indian Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-blue/10 border border-brand-blue/20 px-3.5 py-1.5 rounded-full mb-6 animate-fade-in">
              <Award className="w-4 h-4 text-brand-blue" />
              <span className="text-[11px] md:text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
                🇮🇳 Trusted Multi-Specialty Clinic • Santacruz, Mumbai
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight md:leading-none">
              Healthy Smiles <br />
              <span className="bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">
                Begin Here
              </span>
            </h1>

            {/* Human-crafted Warm Copywriting */}
            <p className="mt-6 text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
              Experience world-class, painless digital dentistry in Mumbai. At BrightSmile, we blend European sterilization hygiene standards with experienced MDS specialists to deliver confident smiles for your entire family.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue/95 text-white font-display text-base font-bold px-7 py-4 rounded-2xl shadow-lg shadow-brand-blue/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center"
                style={{ minHeight: '48px' }}
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenQuiz}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-display text-base font-bold px-7 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-center"
                style={{ minHeight: '48px' }}
              >
                <span>Take Smile Quiz</span>
              </button>
            </div>

            {/* Direct quick reassurance line */}
            <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Zero-Anxiety Painless RCTs</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>German & Swiss Implants</span>
              </span>
            </div>

            {/* Core Stats */}
            <div className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-3 gap-4 md:gap-8 w-full">
              <div>
                <div className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 leading-none">
                  15k+
                </div>
                <div className="text-xs text-slate-500 mt-1.5 font-mono uppercase tracking-wider">
                  Smiles Made
                </div>
              </div>
              <div>
                <div className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 leading-none flex items-center gap-1">
                  4.9
                  <span className="flex text-amber-400">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-1.5 font-mono uppercase tracking-wider">
                  Google Rating
                </div>
              </div>
              <div>
                <div className="font-display text-2xl md:text-3xl font-extrabold text-slate-900 leading-none">
                  12+ Yrs
                </div>
                <div className="text-xs text-slate-500 mt-1.5 font-mono uppercase tracking-wider">
                  Service Excellence
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Collage Column */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden aspect-4/3 md:aspect-square lg:aspect-4/5 shadow-2xl border-4 border-white bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80"
                  alt="Friendly Indian dentist consulting a patient with digital charts"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Visual gradient overlay to ground the card */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating Badge 1 - Patient feedback card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3.5 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                  ✓
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-mono">LATEST TESTIMONIAL</div>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5 line-clamp-1">
                    "RCT was completely pain-free!"
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">— Aarav M., Mumbai</p>
                </div>
              </div>

              {/* Floating Badge 2 - Emergency Help call */}
              <a
                href={`tel:${CLINIC_INFO.emergencyPhone}`}
                className="absolute -top-6 -right-6 bg-slate-900 text-white p-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                  <PhoneCall className="w-5 h-5 text-brand-blue animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono tracking-wider">EMERGENCY LINE</div>
                  <div className="text-xs font-bold text-brand-teal font-mono mt-0.5">{CLINIC_INFO.emergencyPhone}</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
