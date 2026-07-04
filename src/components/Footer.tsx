import React from 'react';
import { Heart, Phone, Mail, MapPin, Globe, Shield, Clock } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data';

export default function Footer() {
  const handleFooterLinkClick = (id: string) => {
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
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      
      {/* Upper Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10">
        
        {/* Column 1: Brand & Bio */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-brand-blue/15 flex items-center justify-center text-brand-blue">
              <Heart className="w-4 h-4 fill-brand-blue/30" />
            </div>
            <div>
              <span className="font-display font-extrabold text-white text-base leading-none block">
                BrightSmile
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-brand-teal font-medium block mt-0.5">
                Dental Care
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            ISO 9001:2015 certified multi-specialty clinical practice delivering premium, anxiety-free digital dentistry in Santacruz West, Mumbai. Engineered for families who value hygiene, transparency, and clinical excellence.
          </p>
          
          {/* Fictional Social Media placeholders with custom styled shapes */}
          <div className="flex items-center gap-2 pt-2">
            {['WhatsApp', 'Instagram', 'Facebook', 'Google Maps'].map((soc, i) => (
              <a
                key={i}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleFooterLinkClick('contact');
                }}
                className="bg-slate-800 hover:bg-brand-blue/20 hover:text-white px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition-colors"
              >
                {soc}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Navigation Links */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest">
            Specialties
          </h4>
          <ul className="space-y-2 text-xs">
            {SERVICES.slice(0, 5).map((srv) => (
              <li key={srv.id}>
                <button
                  onClick={() => handleFooterLinkClick('services')}
                  className="hover:text-white hover:underline transition-all text-left"
                >
                  {srv.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Timings Block */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-brand-teal" />
            <span>Clinic Timings</span>
          </h4>
          <div className="text-xs space-y-2 leading-relaxed">
            <div>
              <span className="text-slate-200 font-semibold block">Monday – Saturday:</span>
              <span className="font-mono text-[11px]">10:00 AM – 1:30 PM</span> <br />
              <span className="font-mono text-[11px]">4:30 PM – 8:30 PM</span>
            </div>
            <div>
              <span className="text-slate-200 font-semibold block">Sunday:</span>
              <span className="font-mono text-[11px] text-brand-teal">10:00 AM – 1:00 PM (By Appt)</span>
            </div>
          </div>
        </div>

        {/* Column 4: Contact and Address Summary */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest">
            Contact
          </h4>
          <div className="text-xs space-y-2.5 leading-relaxed">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
              <span>Ground Floor, Shanti Enclave, Santacruz West, Mumbai - 400054</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-teal flex-shrink-0" />
              <a href={`tel:${CLINIC_INFO.phone}`} className="font-mono hover:text-white">
                {CLINIC_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white font-mono text-[11px]">
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Lower Copyright & Legal strip */}
      <div className="border-t border-slate-800 bg-slate-950 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-2xs text-slate-500">
          
          {/* Left copyright and legal compliance notices */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left leading-normal">
            <span>
              &copy; 2026 BrightSmile Dental Care. All Rights Reserved.
            </span>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-slate-600" />
              <span>Dental Council of India Registration No: D-40054</span>
            </span>
          </div>

          {/* Right developer / platform tag */}
          <div className="flex items-center gap-3 font-mono">
            <span>Designed for Premium Local Presence</span>
            <span>v1.2.0</span>
          </div>

        </div>
      </div>

    </footer>
  );
}
