import React from 'react';
import { ShieldAlert, Sparkles, Award, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Images Grid (Left Column on Desktop) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Primary Image: Modern Minimalist Treatment Room */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-4/3 sm:aspect-16/10 lg:aspect-4/5 border border-slate-100 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
                  alt="BrightSmile Clinic clean and comfortable state-of-the-art operatory"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Secondary Image: Advanced sterile tools */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 w-2/3 sm:w-1/2 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 bg-slate-100 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&w=600&q=80"
                  alt="Strictly sterilized dental instruments according to European standards"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Subtle Grid Dot Pattern behind images */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-radial-gradient from-slate-200 to-transparent pointer-events-none -z-10 opacity-60"></div>
            </div>
          </div>

          {/* Copywriting Content (Right Column on Desktop) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-xs font-mono text-slate-600 font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-teal" />
              <span>WHO WE ARE</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              A Higher Standard of Dental Care in Mumbai
            </h2>

            <p className="mt-6 text-base text-slate-600 leading-relaxed">
              At BrightSmile, we set out with a simple vision: to make high-quality dentistry completely stress-free, painless, and transparent. We believe a dental visit shouldn’t be characterized by anxiety, but by comfort, clinical precision, and warm personal care.
            </p>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Unlike generic clinics, we don’t rely on general practitioners for complex treatments. Every procedure—whether an implant, aligner tracking, or rotary root canal—is conducted by highly certified MDS specialists with years of clinical success in premier medical institutions.
            </p>

            {/* Core Values / Features Rows */}
            <div className="mt-8 space-y-6 w-full">
              {/* Item 1 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-base">
                    MDS Consultants Only
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Delicate surgeries and smile designs are strictly handled by veteran consultants, ensuring optimal precision and reliable, lifetime-backed outcomes.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-base">
                    Class-B European Sterilization
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Your health is sacred. We enforce rigid 6-stage clinical sterilization using certified autoclaves to ensure 100% pathogen-free, hygienic treatments.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-800 text-base">
                    Anxiety-Reducing Atmosphere
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    We curate your sensory experience with soothing music, ergonomic dental beds, and pain-free micro-needling so you feel entirely safe and relaxed.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
