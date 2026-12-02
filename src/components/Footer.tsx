import React from 'react';
import { Linkedin, Mail, MessageCircle } from 'lucide-react';
import {
  getLinkedinUrl,
  getWhatsappUrl,
  OFFICIAL_EMAIL,
  OFFICIAL_WEBSITE,
} from '../config/contactLinks';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

const FOOTER_LINKS = [
  { label: 'Services', href: '#what-we-do' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const whatsappUrl = getWhatsappUrl();
  const linkedinUrl = getLinkedinUrl();

  const handleScroll = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#080F1C] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/SVG-preview_7aa9f648.png"
                alt="SPLANJOX official S-symbol logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="font-bold text-white tracking-wider text-base">
                SPLANJOX
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Beyond Innovation. Building the Future. Originating from Sri
              Lanka, building practical software and digital solutions for
              startups and businesses.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="inline-block py-0.5 text-sm text-slate-400 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Connect
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-white rounded transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
              </li>
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll('#contact');
                    }}
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp (via Contact)</span>
                  </a>
                )}
              </li>
              <li>
                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <Linkedin className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll('#contact');
                    }}
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <Linkedin className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>LinkedIn (via Contact)</span>
                  </a>
                )}
              </li>
              <li className="pt-1 text-xs text-slate-500">
                <a
                  href={OFFICIAL_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-300 transition-colors"
                >
                  splanjox.vercel.app
                </a>{' '}
                · Sri Lanka
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} SPLANJOX.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="py-1 hover:text-white rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="py-1 hover:text-white rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
