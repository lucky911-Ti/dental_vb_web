import React, { useState } from 'react';
import { X, Check, Heart, Shield, Clock, HelpCircle, ArrowRight, CornerDownRight } from 'lucide-react';
import { DENTISTS, SERVICES } from '../data';

interface ConsultationQuizProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTreatment: (treatmentName: string) => void;
}

export default function ConsultationQuiz({ isOpen, onClose, onSelectTreatment }: ConsultationQuizProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    concern: '',
    anxiety: '',
    lastVisit: ''
  });

  if (!isOpen) return null;

  const resetQuiz = () => {
    setStep(1);
    setAnswers({ concern: '', anxiety: '', lastVisit: '' });
  };

  const handleSelectConcern = (val: string) => {
    setAnswers(prev => ({ ...prev, concern: val }));
    setStep(2);
  };

  const handleSelectAnxiety = (val: string) => {
    setAnswers(prev => ({ ...prev, anxiety: val }));
    setStep(3);
  };

  const handleSelectLastVisit = (val: string) => {
    setAnswers(prev => ({ ...prev, lastVisit: val }));
    setStep(4); // Show results
  };

  // Compute recommendation based on selections
  const getRecommendation = () => {
    const { concern, anxiety } = answers;
    let title = 'General Oral Screening';
    let doctorName = 'Dr. Priya Patel';
    let priceRange = '₹500';
    let advice = 'A routine specialist exam with advanced digital mapping is highly recommended to inspect overall tooth health.';
    let features: string[] = ['Comprehensive 17-point screen', 'Low radiation digital X-ray', 'Direct MDS consultation'];

    if (concern === 'whitening') {
      title = 'Zoom Teeth Whitening';
      doctorName = 'Dr. Priya Patel';
      priceRange = '₹8,500 - ₹12,000';
      advice = 'Our clinically proven Zoom whitening system safely removes coffee/tea stains in 45 minutes with zero sensitivity.';
      features = ['Instant 8 shades lighter result', 'Enamel-safe Zoom laser system', 'Free take-home maintenance kit'];
    } else if (concern === 'braces') {
      title = 'Clear Aligners / Orthodontic Consultation';
      doctorName = 'Dr. Amit Sharma';
      priceRange = '₹45,000 onwards';
      advice = 'Dr. Amit Sharma will conduct a 3D digital dental scan to simulate your customized path to a perfectly straight smile.';
      features = ['3D virtual smile simulation', 'Painless digital scanning', 'Almost invisible aligners'];
    } else if (concern === 'rct') {
      title = 'Microscopic Root Canal Therapy';
      doctorName = 'Dr. Priya Patel';
      priceRange = '₹4,500 onwards';
      advice = 'Single-sitting microscopic RCT is recommended to address deep pulp infection immediately and restore full comfort.';
      features = ['Microscopic rotary precision', 'High-quality dental seal', 'Painless single-sitting comfort'];
    } else if (concern === 'implants') {
      title = 'Dental Implants & Restoration';
      doctorName = 'Dr. Rajesh Iyer';
      priceRange = '₹25,000 onwards';
      advice = 'Dr. Rajesh Iyer specializes in Swedish titanium implants that fuse with your bone to restore 100% biting capability.';
      features = ['Lifetime warranty on selected fixtures', 'Swiss-engineered biocompatible implants', 'Rebuilds natural biting strength'];
    } else if (concern === 'cleaning') {
      title = 'Advanced Scaling & Polishing';
      doctorName = 'Dr. Priya Patel';
      priceRange = '₹1,500 - ₹3,000';
      advice = 'Ultrasonic scaling is recommended to gently clear stubborn plaque and restore fresh breath and pink, healthy gums.';
      features = ['Gently dissolves coffee & tea stains', 'Saves tooth-supporting gum health', 'Zero discomfort ultrasonic cleaning'];
    }

    // Adjust advice for high anxiety
    let anxietyNote = '';
    if (anxiety === 'high') {
      anxietyNote = '💡 As you reported high anxiety, we will provide specialized noise-canceling headphones, warm blankets, and our ultra-fine micro-needles to ensure you feel 100% relaxed and hear no clinical sounds.';
    } else if (anxiety === 'moderate') {
      anxietyNote = '💡 For moderate anxiety, we utilize gentle vibration therapy and pacing so you always remain in full control of your treatment session.';
    }

    // Match doctor details
    const doctorObj = DENTISTS.find(d => d.name === doctorName) || DENTISTS[0];

    return { title, doctorName, priceRange, advice, features, anxietyNote, doctorObj };
  };

  const recommendation = step === 4 ? getRecommendation() : null;

  const handleSubmitResult = () => {
    if (recommendation) {
      onSelectTreatment(recommendation.title);
      onClose();
      // Scroll to Contact form
      const el = document.getElementById('contact');
      if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elRect = el.getBoundingClientRect().top;
        const elPos = elRect - bodyRect;
        const offsetPos = elPos - offset;
        window.scrollTo({ top: offsetPos, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      {/* Main Container */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto z-10 p-6 md:p-8 border border-slate-100 animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Close Quiz"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress header - hidden on results screen */}
        {step < 4 && (
          <div className="mb-6">
            <span className="text-[10px] font-mono text-brand-teal font-bold uppercase tracking-wider block mb-2">
              SMILE ASSESSMENT TOOL • STEP {step} OF 3
            </span>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-brand-blue h-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* STEP 1: Main Concern */}
        {step === 1 && (
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-lg md:text-xl leading-tight mb-2">
              What is your primary smile or dental concern today?
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Select the option that most closely aligns with what you would like to consult our specialists about.
            </p>
            <div className="space-y-3">
              {[
                { id: 'whitening', label: 'Stained or discolored teeth', desc: 'Looking for teeth whitening & stain removal' },
                { id: 'braces', label: 'Crooked, spaced, or crowded teeth', desc: 'Interested in invisible clear aligners or braces' },
                { id: 'rct', label: 'Deep tooth pain or root sensitivity', desc: 'Need evaluation for root canals or decay' },
                { id: 'implants', label: 'Missing teeth or difficulty chewing', desc: 'Looking for implants or durable crowns' },
                { id: 'cleaning', label: 'Routine teeth scaling & oral hygiene', desc: 'Plaque cleaning, fresh breath treatment' },
                { id: 'general', label: 'General checkup & diagnostic X-ray', desc: 'Comprehensive consultation & dentist screening' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectConcern(opt.id)}
                  className="w-full text-left p-4 rounded-2xl border border-slate-100 hover:border-brand-blue/30 hover:bg-slate-50/50 transition-all flex justify-between items-center group"
                  style={{ minHeight: '52px' }}
                >
                  <div>
                    <span className="font-display font-bold text-slate-800 text-sm block group-hover:text-slate-900">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Dental Anxiety */}
        {step === 2 && (
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-lg md:text-xl leading-tight mb-2">
              How would you rate your typical dental anxiety?
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              We personalize our clinical comfort techniques based on how comfortable you feel in the dentist’s chair.
            </p>
            <div className="space-y-3">
              {[
                { id: 'none', label: 'None — I am completely relaxed', desc: 'No anxiety. Routine procedures feel easy to me.' },
                { id: 'moderate', label: 'Moderate — I feel slightly nervous', desc: 'Would appreciate a gentle pace and music.' },
                { id: 'high', label: 'High — I have strong dental anxiety', desc: 'Need absolute extra care, headphones, & calming approaches.' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectAnxiety(opt.id)}
                  className="w-full text-left p-4 rounded-2xl border border-slate-100 hover:border-brand-blue/30 hover:bg-slate-50/50 transition-all flex justify-between items-center group"
                  style={{ minHeight: '52px' }}
                >
                  <div>
                    <span className="font-display font-bold text-slate-800 text-sm block">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="mt-6 text-xs text-slate-400 hover:text-slate-800 font-mono flex items-center gap-1 focus:outline-none"
            >
              ← BACK TO STEP 1
            </button>
          </div>
        )}

        {/* STEP 3: Last Dental Visit */}
        {step === 3 && (
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-lg md:text-xl leading-tight mb-2">
              When was your last comprehensive dental visit?
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              This helps us understand the urgency of teeth scanning and diagnostic imaging.
            </p>
            <div className="space-y-3">
              {[
                { id: 'recent', label: 'Within the last 6 months', desc: 'Just looking for specialized touch-ups or follow-up consults.' },
                { id: 'year', label: 'Between 6 to 12 months ago', desc: 'It’s about time for an advanced clinical screening.' },
                { id: 'long', label: 'Over a year ago / I can’t recall', desc: 'Highly recommend a complete 17-point oral exam & cleaning.' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectLastVisit(opt.id)}
                  className="w-full text-left p-4 rounded-2xl border border-slate-100 hover:border-brand-blue/30 hover:bg-slate-50/50 transition-all flex justify-between items-center group"
                  style={{ minHeight: '52px' }}
                >
                  <div>
                    <span className="font-display font-bold text-slate-800 text-sm block">
                      {opt.label}
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="mt-6 text-xs text-slate-400 hover:text-slate-800 font-mono flex items-center gap-1 focus:outline-none"
            >
              ← BACK TO STEP 2
            </button>
          </div>
        )}

        {/* STEP 4: Beautiful Customized Results */}
        {step === 4 && recommendation && (
          <div>
            {/* Success ribbon */}
            <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-4">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Assessment Completed Successfully</span>
            </div>

            <h3 className="font-display font-extrabold text-slate-950 text-xl md:text-2xl leading-tight mb-2">
              Your Custom Dental Plan
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Based on your unique profile, here is a recommended treatment pathway tailored for comfort:
            </p>

            {/* Recommended Treatment Card */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5 mb-6">
              <span className="text-[9px] font-mono text-brand-blue uppercase tracking-widest font-bold">RECOMMENDED SERVICE</span>
              <h4 className="font-display font-extrabold text-slate-800 text-base md:text-lg mt-0.5">
                {recommendation.title}
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {recommendation.advice}
              </p>

              {/* Recommended features */}
              <ul className="mt-4 space-y-2">
                {recommendation.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Price estimate for transparency */}
              <div className="mt-5 pt-4 border-t border-slate-200/50 flex justify-between items-center">
                <span className="text-[10px] font-mono text-slate-400">ESTIMATED PRICE RANGE</span>
                <span className="font-mono font-bold text-slate-800 text-sm md:text-base">{recommendation.priceRange}</span>
              </div>
            </div>

            {/* Anxiety support note */}
            {recommendation.anxietyNote && (
              <p className="text-xs font-medium text-brand-blue bg-brand-blue/5 border border-brand-blue/10 rounded-xl p-3.5 mb-6 leading-relaxed">
                {recommendation.anxietyNote}
              </p>
            )}

            {/* Recommended Dentist Profile */}
            <div className="border border-slate-100 rounded-2xl p-4 flex items-center gap-4 mb-6 bg-white shadow-2xs">
              <img
                src={recommendation.doctorObj.imageUrl}
                alt={recommendation.doctorName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0 bg-slate-50 border border-slate-100"
              />
              <div>
                <span className="text-[9px] font-mono text-slate-400 block">ASSIGNED SPECIALIST</span>
                <span className="font-display font-bold text-slate-800 text-sm block mt-0.5">
                  {recommendation.doctorName}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  {recommendation.doctorObj.role.split('&')[0]}
                </span>
              </div>
            </div>

            {/* Next Action */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleSubmitResult}
                className="w-full bg-brand-blue hover:bg-brand-blue/95 text-white font-display text-sm font-bold py-3.5 rounded-xl shadow-lg shadow-brand-blue/10 flex items-center justify-center gap-2"
                style={{ minHeight: '48px' }}
              >
                <span>Book Consult for {recommendation.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={resetQuiz}
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold py-2.5 rounded-xl transition-all"
                style={{ minHeight: '40px' }}
              >
                Retake Assessment Quiz
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
