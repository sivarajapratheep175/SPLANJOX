import React from "react";
import { Globe, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import {
  getLinkedinUrl,
  getWhatsappUrl,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_NUMBER,
  OFFICIAL_WEBSITE,
} from "../config/contactLinks";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#what-we-do" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Footer: React.FC = () => {
  const whatsappUrl = getWhatsappUrl();
  const linkedinUrl = getLinkedinUrl();
  const isHomePage = window.location.pathname === "/";

  return (
    <footer
      id="contact"
      className="bg-[#080F1C] text-slate-300 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/Name.png"
                alt="SPLANJOX"
                className="h-8 w-auto max-w-[180px] object-contain"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Beyond Innovation. Building the Future. We create practical
              software and digital solutions for startups and businesses from
              Sri Lanka.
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
                    href={isHomePage ? link.href : `/${link.href}`}
                    onClick={(e) => {
                      const el = document.getElementById(link.href.slice(1));
                      if (el) {
                        e.preventDefault();
                        el.scrollIntoView({ behavior: "smooth" });
                      }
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
              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`tel:+${OFFICIAL_PHONE_NUMBER}`}
                  className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>{OFFICIAL_PHONE_DISPLAY}</span>
                </a>
              </li>
              {linkedinUrl && (
                <li>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <Linkedin className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={OFFICIAL_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Globe className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>splanjox.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} SPLANJOX</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/privacy-policy"
              className="py-1 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="py-1 hover:text-white rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Terms &amp; Conditions
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
