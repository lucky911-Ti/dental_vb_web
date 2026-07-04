import React, { useState } from 'react';
import { 
  Stethoscope, 
  Sparkles, 
  Shield, 
  Smile, 
  Check, 
  Heart, 
  Zap, 
  Baby, 
  Clock, 
  Calendar, 
  ChevronRight, 
  Info,
  X 
} from 'lucide-react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Helper to map string to Lucide icon components
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Shield': return <Shield className="w-6 h-6" />;
      case 'Smile': return <Smile className="w-6 h-6" />;
      case 'Check': return <Check className="w-6 h-6" />;
      case 'Heart': return <Heart className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      default: return <Stethoscope className="w-6 h-6" />;
    }
  };

  const handleBookRedirect = () => {
    setSelectedService(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 px-3 py-1 rounded-full text-xs font-mono text-brand-blue font-bold mb-3">
            <Info className="w-3.5 h-3.5" />
            <span>OUR DEPARTMENTS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Care. Expert Hands.
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            Every clinical procedure is strictly assigned to certified specialists with advanced MDS degrees, ensuring you receive the highest standard of dental science.
          </p>
        </div>

        {/* Services Grid (Beautiful custom-styled bento layout) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => setSelectedService(service)}
              className="bg-white rounded-3xl p-6 border border-slate-100 hover:border-brand-blue/30 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group hover:-translate-y-1 relative"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-blue/10 group-hover:text-brand-blue mb-5">
                  {renderIcon(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-slate-800 text-lg leading-snug group-hover:text-slate-900">
                  {service.title}
                </h3>

                {/* Short description */}
                <p className="text-xs text-slate-500 mt-2.5 line-clamp-3 leading-relaxed">
                  {service.description}
                </p>

                {/* Mini Bullet benefits */}
                <ul className="mt-4 space-y-1.5 hidden md:block">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal flex-shrink-0" />
                      <span className="truncate">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer: pricing and arrow */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 block">EST. CHARGE</span>
                  <span className="text-xs font-mono font-bold text-slate-700">{service.priceEstimate?.split(' ')[0] || '₹'} onwards</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-brand-blue text-slate-400 group-hover:text-white flex items-center justify-center transition-all">
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal overlay */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            />

            {/* Modal Box */}
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto z-10 p-6 md:p-8 animate-scale-up border border-slate-100">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Service Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                  {renderIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-brand-teal uppercase tracking-widest font-semibold block">SPECIALIST TREATMENT</span>
                  <h3 className="font-display font-extrabold text-slate-900 text-xl md:text-2xl mt-0.5">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Main Description */}
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {selectedService.description}
              </p>

              {/* Key Benefits Column */}
              <div className="mt-6">
                <h4 className="font-display font-bold text-slate-800 text-sm uppercase tracking-wider mb-3">
                  Key Patient Benefits
                </h4>
                <ul className="space-y-2.5">
                  {selectedService.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-5 h-5 rounded-md bg-brand-teal/10 text-brand-teal flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Estimated Treatment Metrics */}
              <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Est. Cost Range</span>
                  <span className="font-mono font-bold text-slate-800 text-base md:text-lg block mt-0.5">
                    {selectedService.priceEstimate}
                  </span>
                  <span className="text-[9px] text-slate-400 block mt-0.5">(Exclusive of taxes)</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Standard Duration</span>
                  <span className="font-display font-semibold text-slate-800 text-base md:text-lg block mt-0.5 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-blue" />
                    {selectedService.id === 'rct' || selectedService.id === 'cleaning' || selectedService.id === 'whitening' ? '1 Visit (30-60 mins)' : '1 - 2 Visits'}
                  </span>
                  <span className="text-[9px] text-slate-400 block mt-0.5">(Subject to individual cases)</span>
                </div>
              </div>

              {/* Call to Actions inside modal */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleBookRedirect}
                  className="flex-1 bg-brand-blue hover:bg-brand-blue/95 text-white font-display text-sm font-bold py-3.5 rounded-xl shadow-md text-center focus:outline-none"
                  style={{ minHeight: '48px' }}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-display text-sm font-bold py-3.5 rounded-xl text-center focus:outline-none"
                  style={{ minHeight: '48px' }}
                >
                  Close Details
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
