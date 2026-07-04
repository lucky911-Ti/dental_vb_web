import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Calendar, 
  ChevronRight, 
  Copy, 
  Check, 
  Star,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface ContactProps {
  selectedTreatment: string;
  setSelectedTreatment: (treatmentName: string) => void;
}

export default function Contact({ selectedTreatment, setSelectedTreatment }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    treatment: 'General Dentistry Consultation',
    timeSlot: 'Evening Slot (4:30 PM – 8:30 PM)',
    note: ''
  });

  // Sync selected treatment from Smile Quiz
  useEffect(() => {
    if (selectedTreatment) {
      setFormData(prev => ({
        ...prev,
        treatment: selectedTreatment
      }));
    }
  }, [selectedTreatment]);

  const copyAddress = () => {
    navigator.clipboard.writeText(CLINIC_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert('Please provide your name and phone number so our reception desk can call you.');
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Clinic Information & Timings Column (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 px-3 py-1 rounded-full text-xs font-mono text-brand-blue font-bold mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>FIND US</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Get in Touch with BrightSmile
              </h2>
              <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
                Our clinic is conveniently situated on the Ground Floor in Santacruz West, off Linking Road. We are fully wheelchair accessible and offer secure parking.
              </p>
            </div>

            {/* Direct Channels Cards */}
            <div className="space-y-4">
              
              {/* Phone Channel */}
              <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-start gap-4 shadow-3xs">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Book Over Call</span>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="font-mono font-bold text-slate-800 text-sm md:text-base hover:underline block mt-0.5">
                    {CLINIC_INFO.phone}
                  </a>
                  <p className="text-[11px] text-slate-400 mt-0.5">Assistance available in Hindi, Marathi & English</p>
                </div>
              </div>

              {/* Address Channel */}
              <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-start gap-4 shadow-3xs">
                <div className="w-10 h-10 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Clinic Address</span>
                  <p className="font-display font-semibold text-slate-800 text-xs md:text-sm leading-relaxed mt-0.5">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-[11px] text-brand-teal font-medium mt-1">
                    📍 Landmark: {CLINIC_INFO.landmark}
                  </p>
                  
                  {/* Action buttons inside address */}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={copyAddress}
                      className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-2xs font-semibold px-3 py-2 rounded-lg border border-slate-200/60 transition-all select-none"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>Copied Address!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-2xs font-semibold px-3 py-2 rounded-lg border border-slate-200/60 transition-all"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Timings Table Card */}
              <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-start gap-4 shadow-3xs">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Practice Timings</span>
                  
                  <div className="mt-2 space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between border-b border-slate-50 pb-1">
                      <span className="font-semibold text-slate-800">Monday – Saturday</span>
                      <span className="font-mono text-right">
                        10:00 AM – 1:30 PM <br />
                        4:30 PM – 8:30 PM
                      </span>
                    </div>
                    <div className="flex justify-between pt-0.5">
                      <span className="font-semibold text-slate-800">Sunday</span>
                      <span className="font-mono text-brand-teal text-right font-medium">10 AM – 1 PM (Appt Only)</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Custom Interactive CSS Vector Map Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-3xs relative overflow-hidden h-[180px]">
              {/* Simulated Map grids using CSS */}
              <div className="absolute inset-0 bg-slate-50 grid grid-cols-6 grid-rows-4 pointer-events-none opacity-65">
                {[...Array(24)].map((_, i) => (
                  <div key={i} className="border-r border-b border-slate-200/50"></div>
                ))}
              </div>
              
              {/* Styled mock roads */}
              <div className="absolute top-1/2 left-0 right-0 h-8 bg-slate-200/80 -translate-y-1/2 pointer-events-none rotate-6"></div>
              <div className="absolute top-0 bottom-0 left-2/3 w-8 bg-slate-200/80 pointer-events-none -rotate-12"></div>

              {/* Landmark overlays */}
              <div className="absolute top-4 left-6 bg-white shadow-3xs border border-slate-100 rounded-lg px-2 py-1 text-[10px] font-semibold text-slate-500 pointer-events-none font-mono">
                Linking Road
              </div>
              <div className="absolute bottom-6 left-12 bg-white shadow-3xs border border-slate-100 rounded-lg px-2 py-1 text-[10px] font-semibold text-slate-500 pointer-events-none font-mono">
                National College
              </div>

              {/* Clinic Pin */}
              <div className="absolute top-[42%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 animate-bounce">
                <div className="w-8 h-8 rounded-full bg-brand-blue border-2 border-white flex items-center justify-center shadow-md text-white text-xs">
                  🦷
                </div>
                <div className="bg-slate-900 text-white font-display text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs mt-1 whitespace-nowrap">
                  BrightSmile Care
                </div>
              </div>

              {/* Direct Link to Google Maps overlay */}
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-slate-950/20 hover:bg-slate-950/5 transition-all flex items-end justify-center pb-3"
              >
                <span className="bg-white shadow-md border border-slate-100 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-slate-800 flex items-center gap-1.5 transition-transform hover:scale-105">
                  <span>Open Interactive Map</span>
                  <ExternalLink className="w-3.5 h-3.5 text-brand-blue" />
                </span>
              </a>
            </div>

          </div>

          {/* Form Column (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
              
              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-2">
                    <h3 className="font-display font-extrabold text-slate-900 text-xl">
                      Request a Painless Appointment Slot
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Submit this quick request. Our senior receptionist will call you within 15 minutes to confirm a suitable slot and handle your queries.
                    </p>
                  </div>

                  {/* Pre-fill highlight badge if Smile Quiz completed */}
                  {selectedTreatment && (
                    <div className="bg-brand-teal/5 border border-brand-teal/15 rounded-xl p-3 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-teal inline-block"></span>
                        <p className="text-xs text-slate-700">
                          Pre-filled based on your **Smile Quiz**: <span className="font-bold text-slate-900">{selectedTreatment}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedTreatment('')}
                        className="text-[10px] text-slate-400 hover:text-slate-700 underline font-semibold focus:outline-none"
                      >
                        Clear Selection
                      </button>
                    </div>
                  )}

                  {/* Name Input */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Patient Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Aarav Mehta"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 transition-all outline-none"
                      style={{ minHeight: '44px' }}
                    />
                  </div>

                  {/* Two columns: Phone and Email */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Phone Input */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        WhatsApp / Contact Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          pattern="[6-9][0-9]{9}"
                          maxLength={10}
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="98200 12345"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl pl-12 pr-4 py-3 text-sm text-slate-800 transition-all outline-none font-mono"
                          style={{ minHeight: '44px' }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-1">10-digit Indian mobile number</span>
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        Email Address <span className="text-slate-400">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="aarav@gmail.com"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 transition-all outline-none"
                        style={{ minHeight: '44px' }}
                      />
                    </div>
                  </div>

                  {/* Two columns: Treatment selection and Time Slot */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Treatment dropdown */}
                    <div>
                      <label htmlFor="treatment" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        Required Treatment Specialist
                      </label>
                      <select
                        id="treatment"
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl px-3.5 py-3 text-sm text-slate-700 transition-all outline-none"
                        style={{ minHeight: '44px' }}
                      >
                        <option>General Dentistry Consultation</option>
                        <option>Advanced Scaling & Polishing</option>
                        <option>Painless Root Canal Treatment</option>
                        <option>Premium Dental Implants</option>
                        <option>Braces & Clear Aligners</option>
                        <option>Tevth Whitening / Veneers</option>
                        <option>Children's Pediatric Dentistry</option>
                      </select>
                    </div>

                    {/* Time Slot dropdown */}
                    <div>
                      <label htmlFor="timeSlot" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        Preferred Timings
                      </label>
                      <select
                        id="timeSlot"
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl px-3.5 py-3 text-sm text-slate-700 transition-all outline-none"
                        style={{ minHeight: '44px' }}
                      >
                        <option>Morning Slot (10:00 AM – 1:30 PM)</option>
                        <option>Evening Slot (4:30 PM – 8:30 PM)</option>
                        <option>Sunday Morning (By Appt Only)</option>
                      </select>
                    </div>
                  </div>

                  {/* Note text area */}
                  <div>
                    <label htmlFor="note" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Brief description of your dental issue <span className="text-slate-400">(Optional)</span>
                    </label>
                    <textarea
                      id="note"
                      name="note"
                      rows={3}
                      value={formData.note}
                      onChange={handleInputChange}
                      placeholder="e.g. Need regular scale cleaning, suffering from sensitivity in lower molars..."
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-blue focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 transition-all outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-teal hover:bg-brand-teal/95 text-white font-display text-base font-bold py-3.5 rounded-xl shadow-md transition-all duration-300"
                    style={{ minHeight: '48px' }}
                  >
                    Send Request Ticket
                  </button>
                </form>
              ) : (
                /* Success receipt screen - extremely professional client-side outcome! */
                <div className="text-center py-6 animate-scale-up">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-5 border-2 border-emerald-100">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  
                  <h3 className="font-display font-extrabold text-slate-900 text-2xl leading-tight">
                    Request Received, {formData.fullName.split(' ')[0]}!
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you. Your clinical inquiry ticket has been generated. Our desk is reviewing slot availabilities right now.
                  </p>

                  {/* Simulated Receipt ticket */}
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 my-6 text-left max-w-sm mx-auto font-mono text-xs text-slate-600 space-y-2">
                    <div className="text-center font-bold text-[10px] text-slate-400 uppercase tracking-widest border-b border-dashed border-slate-200 pb-2 mb-2">
                      BRIGHTSMILE CLINIC TICKET
                    </div>
                    <div className="flex justify-between">
                      <span>PATIENT:</span>
                      <span className="font-bold text-slate-800">{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PHONE:</span>
                      <span className="font-bold text-slate-800">+91 {formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TREATMENT:</span>
                      <span className="font-bold text-slate-800 text-right max-w-[200px] truncate">{formData.treatment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TIME SLOT:</span>
                      <span className="font-bold text-slate-800 text-right">{formData.timeSlot.split(' ')[0]}</span>
                    </div>
                    <div className="border-t border-dashed border-slate-200 pt-2 mt-2 flex justify-between items-center text-[10px] text-slate-400">
                      <span>DATE: 2026-06-28</span>
                      <span className="bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded">PENDING CONFIRM</span>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-slate-700 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 max-w-md mx-auto">
                    📞 Reception desk (<span className="underline">{CLINIC_INFO.phone}</span>) will call you within 15 minutes to lock in your specific appointment slot.
                  </p>

                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        treatment: 'General Dentistry Consultation',
                        timeSlot: 'Evening Slot (4:30 PM – 8:30 PM)',
                        note: ''
                      });
                      setSelectedTreatment('');
                    }}
                    className="mt-6 text-xs font-bold text-brand-blue hover:underline focus:outline-none"
                  >
                    ← Submit Another Query
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
