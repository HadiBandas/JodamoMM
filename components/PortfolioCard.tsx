import React, { useEffect, useState, useRef } from 'react';
import { Mail, Linkedin, Phone, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';
import { HeroSection } from './HeroSection';
import { ProjectDetailModal } from './ProjectDetailModal';
import { JodamoCompany } from '../types';

/* ─── Scroll Fade-In Hook ─── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ─── Small Utility Components ─── */

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    className="relative text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors tracking-wide uppercase group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-px bg-slate-900 group-hover:w-full transition-all duration-300" />
  </a>
);

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mb-12">
    <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-[0.2em]">{children}</h2>
    <div className="mt-3 w-8 h-[2px] bg-slate-900" />
  </div>
);

/* ─── Company Card with Logo + Click to Open Modal ─── */

const CompanyCard: React.FC<{ company: JodamoCompany; onClick: () => void }> = ({ company, onClick }) => {
  const hasGallery = company.galleryImages && company.galleryImages.length > 0;

  return (
    <div
      className="group flex flex-col bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-100/80 transition-all duration-500 cursor-pointer"
      onClick={onClick}
    >
      {/* Gallery Preview */}
      {hasGallery && (
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={company.galleryImages![0]}
            alt={company.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {company.galleryImages!.length > 1 && (
            <div className="absolute bottom-3 right-3 text-[10px] font-semibold text-white bg-black/50 backdrop-blur-sm px-2.5 py-1">
              +{company.galleryImages!.length - 1} photos
            </div>
          )}
        </div>
      )}

      {/* Card Content */}
      <div className="p-5 sm:p-7 lg:p-8 flex flex-col flex-grow">
        {/* Logo + Category Row */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-5 min-w-0">
          {company.logo ? (
            <img
              src={company.logo}
              alt={company.name}
              className="h-6 sm:h-7 w-auto max-w-[60%] object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
            />
          ) : (
            <span className="text-base sm:text-lg font-bold text-slate-900 truncate max-w-[60%]">{company.name}</span>
          )}
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] shrink-0">
            {company.category}
          </span>
        </div>

        {/* Company Name */}
        <h3 className="text-base font-bold text-slate-900 mb-3">{company.name}</h3>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
          {company.description}
        </p>

        {/* Asset Pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {company.assets.map((asset, i) => (
            <span
              key={i}
              className="text-[11px] font-medium text-slate-600 bg-slate-50 px-3 py-1.5 border border-slate-100"
            >
              {asset}
            </span>
          ))}
        </div>

        {/* Partner Preview */}
        {company.partnerGroups && company.partnerGroups.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-2">
              {company.partnerGroups[0].title}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              {company.partnerGroups[0].items.slice(0, 4).join(' · ')}
              {company.partnerGroups[0].items.length > 4 && (
                <span className="text-slate-400 italic"> + {company.partnerGroups[0].items.length - 4} more</span>
              )}
            </p>
          </div>
        )}

        {/* View Details hint */}
        <p className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-900 mt-5 flex items-center gap-1.5 transition-colors duration-300">
          <ExternalLink size={12} /> View details
        </p>
      </div>

      {/* Bottom accent bar */}
      <div className="h-[2px] bg-transparent group-hover:bg-slate-900 transition-all duration-500" />
    </div>
  );
};

/* ─── Main Layout ─── */

export const PortfolioCard: React.FC = () => {
  const data = PORTFOLIO_DATA;
  const [selectedCompany, setSelectedCompany] = useState<JodamoCompany | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const openCompanyDetails = (company: JodamoCompany) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
  };

  const experienceRef = useFadeIn();
  const expertiseRef = useFadeIn();
  const contactRef = useFadeIn();

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-slate-900 font-sans selection:bg-slate-200 selection:text-slate-900">

      {/* Modal */}
      <ProjectDetailModal
        company={selectedCompany}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* ═══════════════════════════════════════
          1. NAVIGATION
      ═══════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-slate-200/60">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <span className="font-bold text-slate-900 tracking-tight text-lg shrink-0">MH.</span>
          <div className="hidden lg:flex items-center gap-8">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#experience">Group</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${data.contact.email}`}
              className="hidden sm:inline-flex text-xs font-bold px-5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 hover:shadow-md hover:shadow-slate-900/15 transition-all duration-300 tracking-wide"
            >
              Let's Talk
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAFAFA]/98 backdrop-blur-md border-t border-slate-200/60 animate-slideUp">
            <div className="max-w-5xl mx-auto px-5 py-5 flex flex-col gap-1">
              {[{ label: 'About', href: '#about' }, { label: 'Group', href: '#experience' }, { label: 'Contact', href: '#contact' }].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 py-3 px-2 border-b border-slate-100 last:border-b-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`mailto:${data.contact.email}`}
                className="sm:hidden mt-3 text-xs font-bold px-5 py-3 bg-slate-900 text-white text-center hover:bg-slate-800 transition-all duration-300 tracking-wide"
              >
                Let's Talk
              </a>
            </div>
          </div>
        )}
      </nav>

      <div className="relative z-10" id="about">

        {/* ═══════════════════════════════════════
            2. HERO
        ═══════════════════════════════════════ */}
        <HeroSection />

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6"><div className="border-t border-slate-200" /></div>

        {/* ═══════════════════════════════════════
            3. EXPERIENCE
        ═══════════════════════════════════════ */}
        <section id="experience" className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8 py-16 sm:py-20 lg:py-28">
          <div ref={experienceRef}>
            <SectionLabel>Jodamo Group</SectionLabel>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
              {data.jodamoGroup.map((company, idx) => (
                <CompanyCard
                  key={idx}
                  company={company}
                  onClick={() => openCompanyDetails(company)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6"><div className="border-t border-slate-200" /></div>

        {/* ═══════════════════════════════════════
            4. EXPERTISE & APPROACH (Merged)
        ═══════════════════════════════════════ */}
        <section id="expertise" className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8 py-16 sm:py-20 lg:py-28">
          <div ref={expertiseRef}>
            <SectionLabel>Core Expertise</SectionLabel>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">

              {/* LEFT: Expertise Tiles (2×3 grid) */}
              <div className="md:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.expertise.map((item, i) => (
                    <div
                      key={i}
                      className="group relative bg-white border border-slate-200 p-5 hover:border-slate-400 hover:shadow-md hover:shadow-slate-100/60 transition-all duration-400 cursor-default overflow-hidden"
                    >
                      {/* Accent line left */}
                      <div className="absolute left-0 top-0 w-[2px] h-0 bg-slate-900 group-hover:h-full transition-all duration-500" />
                      <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium leading-relaxed transition-colors duration-300 pl-2">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: How I Work (Dark accent block) */}
              <div className="md:col-span-5">
                <div className="bg-slate-900 text-white p-6 sm:p-8 lg:p-9 h-full flex flex-col justify-center">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-6">How I Work</h3>
                  <ul className="space-y-4">
                    {data.strategicSpecializations.map((spec, i) => (
                      <li key={i} className="flex items-start gap-3 group">
                        <span className="mt-1.5 w-4 h-[1.5px] bg-slate-600 group-hover:bg-white group-hover:w-6 transition-all duration-300 shrink-0" />
                        <span className="text-[13px] text-slate-300 group-hover:text-white leading-relaxed transition-colors duration-300">
                          {spec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6"><div className="border-t border-slate-200" /></div>

        {/* ═══════════════════════════════════════
            6. CONTACT
        ═══════════════════════════════════════ */}
        <section id="contact" className="max-w-5xl mx-auto px-5 sm:px-6 md:px-8 py-16 sm:py-20 lg:py-28 text-center">
          <div ref={contactRef}>
            <div className="w-8 h-[2px] bg-slate-900 mx-auto mb-8" />
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-3 tracking-tight">Let's talk.</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-8 sm:mb-12 leading-relaxed">
              Open for consulting, strategic partnerships, and leadership roles in retail & hospitality.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
              <a
                href={`mailto:${data.contact.email}`}
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-all duration-300"
              >
                <Mail size={16} className="group-hover:scale-110 transition-transform duration-300" />
                Email
              </a>
              <span className="hidden sm:block w-px h-4 bg-slate-200" />
              <a
                href={`https://wa.me/${data.contact.whatsapp.replace(/^0/, '62')}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-all duration-300"
              >
                <Phone size={16} className="group-hover:scale-110 transition-transform duration-300" />
                WhatsApp
              </a>
              <span className="hidden sm:block w-px h-4 bg-slate-200" />
              <a
                href={`https://${data.contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-all duration-300"
              >
                <Linkedin size={16} className="group-hover:scale-110 transition-transform duration-300" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            7. FOOTER
        ═══════════════════════════════════════ */}
        <footer className="border-t border-slate-200 py-8">
          <p className="text-center text-xs text-slate-400 tracking-wide">
            © 2026 Jodamo Group — Marketing Manager (Hadi)
          </p>
        </footer>

      </div>
    </div>
  );
};
