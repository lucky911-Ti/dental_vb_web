import React from 'react';
import { Users, GraduationCap, Award, Stethoscope } from 'lucide-react';
import { DENTISTS } from '../data';

export default function Dentists() {
  return (
    <section id="dentists" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 px-3 py-1 rounded-full text-xs font-mono text-brand-blue font-bold mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>EXPERT SPECIALISTS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Senior Medical Consultants
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            At BrightSmile, we believe specialize dental health requires specialized experts. Our panel features dedicated MDS consultants with extensive training.
          </p>
        </div>

        {/* Dentists Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {DENTISTS.map((dentist) => (
            <div
              key={dentist.id}
              id={`dentist-profile-${dentist.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-blue/20 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Doctor Photo Container with subtle Zoom on hover */}
              <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                <img
                  src={dentist.imageUrl}
                  alt={dentist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Visual subtle badge overlaid over doctor image */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-white flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-brand-teal" />
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase">
                    {dentist.experience.split(' ')[0]} Clinical Exp
                  </span>
                </div>
              </div>

              {/* Card Body Details */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div>
                  {/* Role */}
                  <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest font-bold block mb-1">
                    {dentist.role}
                  </span>

                  {/* Name */}
                  <h3 className="font-display font-extrabold text-slate-800 text-xl leading-none">
                    {dentist.name}
                  </h3>

                  {/* Qualifications */}
                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-500 leading-normal">
                    <GraduationCap className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span>{dentist.qualifications}</span>
                  </div>

                  {/* Short Introduction Story */}
                  <p className="mt-4 text-slate-600 text-xs leading-relaxed">
                    {dentist.introduction}
                  </p>
                </div>

                {/* Specialties tags */}
                <div className="mt-6">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 block mb-2">CLINICAL FOCUS</span>
                  <div className="flex flex-wrap gap-1.5">
                    {dentist.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="bg-slate-50 text-slate-600 border border-slate-100 text-[10px] font-medium px-2.5 py-1 rounded-lg"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Personal Philosophy Quote box - very human touch */}
                <div className="mt-auto pt-6 border-t border-slate-50">
                  <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-2xl relative">
                    <span className="absolute top-1 left-2 text-slate-200 font-serif text-3xl select-none leading-none">“</span>
                    <p className="text-slate-500 italic text-[11px] leading-relaxed relative pl-2">
                      {dentist.quote}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
