import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, HardHat } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white shadow-lg py-2" : "bg-transparent py-4"
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-brand-blue p-2 rounded-lg">
            <HardHat className="text-brand-gold w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-extrabold text-lg leading-tight",
              scrolled ? "text-brand-blue" : "text-white"
            )}>
              ALNELLY
            </span>
            <span className={cn(
              "text-[10px] font-bold tracking-widest",
              scrolled ? "text-slate-500" : "text-slate-200"
            )}>
              CONSTRUCTION
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "font-medium transition-colors hover:text-brand-gold",
                location.pathname === link.path 
                  ? "text-brand-gold" 
                  : scrolled ? "text-slate-700" : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className={cn(
              "py-2 px-5 text-sm font-bold rounded-lg transition-all active:scale-95",
              scrolled 
                ? "bg-brand-blue text-white hover:bg-blue-900 shadow-md" 
                : "bg-brand-gold text-brand-dark hover:bg-amber-500 shadow-lg"
            )}
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={cn("md:hidden p-2", scrolled ? "text-brand-blue" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-slate-700 font-semibold py-2 border-b border-slate-100"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="btn-primary text-center"
              onClick={() => setIsOpen(false)}
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <HardHat className="text-brand-gold w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">ALNELLY</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Building excellence and delivering quality construction solutions across Ogun State and Nigeria. Trusted for reliability and professional finishing.
            </p>
            <div className="flex items-center gap-2 text-brand-gold font-bold">
              <span className="text-2xl">5.0</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-slate-500">(9 Google Reviews)</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-l-4 border-brand-gold pl-3">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Our Services</Link></li>
              <li><Link to="/projects" className="hover:text-brand-gold transition-colors">Projects Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-brand-gold transition-colors">Blog & News</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-l-4 border-brand-gold pl-3">Our Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li>Building Construction</li>
              <li>Renovations & Remodeling</li>
              <li>Project Supervision</li>
              <li>Civil Engineering Works</li>
              <li>Real Estate Development</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-l-4 border-brand-gold pl-3">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="w-5 h-5 text-brand-gold shrink-0" />
                <span>WhatsApp: {COMPANY_INFO.phone}</span>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 text-brand-gold shrink-0">📍</div>
                <span className="text-sm">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p>Identified as a Women-Owned Business</p>
        </div>
      </div>
    </footer>
  );
};

export const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      <a 
        href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a 
        href={`tel:${COMPANY_INFO.phoneRaw}`}
        className="bg-brand-blue text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        title="Call Us Now"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};
