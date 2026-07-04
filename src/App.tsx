import React, { useState, useEffect } from 'react';
import { ArrowUp, Phone, Calendar, Heart } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Dentists from './components/Dentists';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationQuiz from './components/ConsultationQuiz';
import { CLINIC_INFO } from './data';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScrollVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div id="main-app-container" className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-brand-blue/20 selection:text-slate-900 font-sans">
      
      {/* Sticky Mobile Emergency Quick Action Strip */}
      <div className="md:hidden bg-slate-900 text-white py-2 px-4 text-center border-b border-slate-800 text-[11px] font-mono flex items-center justify-between sticky top-0 z-50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal inline-block animate-ping"></span>
          <span>Mumbai Dentist Care Open</span>
        </span>
        <a href={`tel:${CLINIC_INFO.phone}`} className="text-brand-teal font-extrabold flex items-center gap-1">
          <Phone className="w-3 h-3 text-brand-teal animate-pulse" />
          <span>Call Desk: +91 98200 12345</span>
        </a>
      </div>

      {/* Main Sticky Navbar Header */}
      <Navbar onOpenQuiz={() => setIsQuizOpen(true)} />

      {/* App Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuiz={() => setIsQuizOpen(true)} />

        {/* About Clinic Section */}
        <About />

        {/* Services Department Section */}
        <Services />

        {/* Meet Our Specialists/Dentists Section */}
        <Dentists />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Testimonials Review Board */}
        <Testimonials />

        {/* Transparent Service Charges/Pricing */}
        <Pricing />

        {/* Sanitized Gallery Section */}
        <Gallery />

        {/* FAQs Accordion */}
        <FAQ />

        {/* Contact Form, Landmark & Mock Map Section */}
        <Contact 
          selectedTreatment={selectedTreatment} 
          setSelectedTreatment={setSelectedTreatment} 
        />
      </main>

      {/* Clean Footer and copyright compliance */}
      <Footer />

      {/* Interactive Assessment Consultation Tool */}
      <ConsultationQuiz 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onSelectTreatment={(treatmentName) => setSelectedTreatment(treatmentName)}
      />

      {/* Persistent Floating Quick Widgets (Pristine UX experience) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        {/* Floating Quick Smile Quiz shortcut (pulsating helper) */}
        <button
          onClick={() => setIsQuizOpen(true)}
          className="bg-brand-teal text-white w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center group focus:outline-none"
          title="Take Smile Quiz"
          aria-label="Take Smile Quiz"
          style={{ minHeight: '44px' }}
        >
          <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </button>

        {/* Back to top button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="bg-white text-slate-800 border border-slate-200/80 w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center group focus:outline-none"
            title="Scroll to Top"
            aria-label="Scroll to Top"
            style={{ minHeight: '44px' }}
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        )}
      </div>

    </div>
  );
}
