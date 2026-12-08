import { useEffect, useState } from 'react';
import {
  ChevronRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/links';

export function Navbar({ onEnrolClick, onShareSite }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const quickWhatsappUrl = buildWhatsAppUrl(
    'Hello Pravi E-Seva Center, I would like to enquire about your E-Sevai courses.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/92 shadow-sm backdrop-blur-xl'
          : 'border-b border-transparent bg-white/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-2xl focus:outline-none"
          aria-label="Pravi E-Seva Center Home"
        >
          <span className="animate-gradient-flow flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-lg font-extrabold text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105">
            P
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              {BUSINESS_INFO.name}
            </span>
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-[11px] font-bold tracking-wider text-transparent uppercase">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-indigo-700 shadow-xs ring-1 ring-indigo-200/70'
                    : 'text-slate-700 hover:bg-slate-100/80 hover:text-indigo-700'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA & Share */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onShareSite}
            title="Share This Website"
            aria-label="Share This Website"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>

          <a
            href="#enquiry"
            onClick={() => onEnrolClick?.()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-purple-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/35"
          >
            <Sparkles className="h-4 w-4" />
            <span>Enrol Now</span>
          </a>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onShareSite}
            aria-label="Share website"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <a
            href="#enquiry"
            onClick={() => onEnrolClick?.()}
            className="rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm sm:text-sm"
          >
            Enrol Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Polished Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-100%)] overflow-y-auto border-t border-slate-200/80 bg-white/98 px-4 pb-8 pt-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 px-4 py-2.5 text-xs font-semibold text-slate-700">
            <MapPin className="h-4 w-4 shrink-0 text-indigo-600" />
            <span>Sivagiri, Tamil Nadu • Online & Offline Training</span>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                </a>
              );
            })}
          </nav>

          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
            <a
              href="#enquiry"
              onClick={() => {
                handleLinkClick();
                onEnrolClick?.();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg"
            >
              <Sparkles className="h-4 w-4" />
              <span>Enrol Now — Starting ₹2,500</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
