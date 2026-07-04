import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, Calendar, Heart } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface NavbarProps {
  onOpenQuiz: () => void;
}

export default function Navbar({ onOpenQuiz }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section on scroll
      const sections = ['home', 'about', 'services', 'dentists', 'pricing', 'why-us', 'gallery', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Specialists', id: 'dentists' },
    { label: 'Charges', id: 'pricing' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'FAQs', id: 'faq' },
    { label: 'Reach Us', id: 'contact' }
  ];

  return (
    <>
      {/* Top Banner - hidden on mobile to prioritize vertical screen space */}
      <div className="hidden md:block bg-slate-900 text-white py-2 px-6 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-mono">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-brand-blue" />
              <span>Mon-Sat: 10 AM - 1:30 PM, 4:30 PM - 8:30 PM | Sun: Appt Only</span>
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-brand-teal animate-pulse" />
              <span>Emergency: <a href={`tel:${CLINIC_INFO.emergencyPhone}`} className="hover:underline text-brand-teal font-semibold">{CLINIC_INFO.emergencyPhone}</a></span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Mumbai Local Clinic</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping"></span>
            <span className="text-emerald-400 font-semibold text-[10px] tracking-wider uppercase">Open Today</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        id="navbar-header"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
            : 'bg-white py-4 md:py-5 border-b border-slate-50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            id="nav-logo"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2 md:gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-brand-blue/10 flex items-center justify-center transition-all group-hover:bg-brand-blue/20">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-brand-blue fill-brand-blue/20 transition-transform group-hover:scale-110" />
            </div>
            <div>
              <span className="font-display font-bold text-lg md:text-xl text-slate-800 tracking-tight leading-none block">
                BrightSmile
              </span>
              <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-brand-teal font-medium block mt-0.5">
                Dental Care
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-slate-50 text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Action & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenQuiz}
              className="hidden sm:inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-display text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              <span>Smile Quiz</span>
            </button>

            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="hidden lg:inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white font-display text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs hover:shadow-md transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>Call Doctor</span>
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 lg:hidden text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-[280px] bg-white shadow-2xl z-50 flex flex-col p-6 animate-slide-in-right">
            <div className="flex justify-between items-center mb-6">
              <span className="font-display font-bold text-slate-800">Navigation</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 overflow-y-auto flex-1 pr-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-slate-100 text-slate-900 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                  style={{ minHeight: '48px' }} // Comfortable touch target
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="pt-6 border-t border-slate-100 flex flex-col gap-3 mt-auto">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenQuiz();
                }}
                className="w-full flex items-center justify-center gap-2 bg-brand-teal text-white font-display font-semibold py-3 rounded-xl shadow-xs"
                style={{ minHeight: '48px' }}
              >
                <Calendar className="w-4 h-4" />
                <span>Smile Assessment</span>
              </button>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-blue text-white font-display font-semibold py-3 rounded-xl shadow-xs"
                style={{ minHeight: '48px' }}
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 98200 12345</span>
              </a>
              <div className="text-[10px] font-mono text-slate-400 text-center mt-2 uppercase tracking-widest">
                Mon-Sat: 10AM-1:30PM | 4:30PM-8:30PM
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
